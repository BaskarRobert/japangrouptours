<?php
// The MCP server at https://japangrouptours.in/mcp. AI agents use it to look up tours and guides.
// It only reads files made by the site build (agent/catalog.json and the guides) and stores nothing.
// src/scripts/webmcp.js answers the same tools in the browser, so change both together.
declare(strict_types=1);
ini_set('display_errors', '0');

const MODERN = '2026-07-28';
const MAX_BODY = 65536;

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Authorization, MCP-Protocol-Version, Mcp-Method, Mcp-Name, Mcp-Session-Id');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

class ToolError extends Exception {}

function reply(int $status, ?array $body): never
{
    http_response_code($status);
    if ($body !== null) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    }
    exit;
}

function fail(int $status, int $code, string $message, mixed $id = null, ?array $data = null): never
{
    $error = ['code' => $code, 'message' => $message];
    if ($data !== null) $error['data'] = $data;
    reply($status, ['jsonrpc' => '2.0', 'id' => $id, 'error' => $error]);
}

function lower(string $s): string
{
    return function_exists('mb_strtolower') ? mb_strtolower($s, 'UTF-8') : strtolower($s);
}

function cut(string $s, int $max): string
{
    return function_exists('mb_substr') ? mb_substr($s, 0, $max, 'UTF-8') : substr($s, 0, $max);
}

function text_arg(array $args, string $key): string
{
    $v = $args[$key] ?? '';
    if (!is_string($v)) throw new ToolError("\"$key\" must be text.");
    return trim($v);
}

function whole_arg(array $args, string $key, ?int $default, int $min, int $max): ?int
{
    $v = $args[$key] ?? $default;
    if ($v === null) return null;
    if (is_float($v) && floor($v) === $v) $v = (int) $v;
    if (!is_int($v) || $v < $min || $v > $max) throw new ToolError("\"$key\" must be a whole number from $min to $max.");
    return $v;
}

function find_tour(object $catalog, string $slug): object
{
    foreach ($catalog->tours as $t) if ($t->slug === $slug) return $t;
    throw new ToolError("No tour has the slug \"$slug\". Use search_tours to find one.");
}

function run_tool(string $name, array $args, object $catalog): array
{
    switch ($name) {
        case 'search_tours':
            $city = text_arg($args, 'city');
            $max = whole_arg($args, 'max_price_inr', null, 0, PHP_INT_MAX);
            $words = preg_split('/\s+/', lower(cut(text_arg($args, 'query'), 100)), -1, PREG_SPLIT_NO_EMPTY) ?: [];
            $tours = [];
            foreach ($catalog->tours as $t) {
                if ($city !== '' && !in_array($city, $t->cities, true)) continue;
                if ($max !== null && $t->shared_adult_inr > $max) continue;
                foreach ($words as $w) if (!str_contains($t->search, $w)) continue 2;
                $row = [];
                foreach ($catalog->summary_fields as $f) $row[$f] = $t->$f;
                $tours[] = $row;
            }
            return ['count' => count($tours), 'tours' => $tours];

        case 'get_tour':
            $tour = get_object_vars(find_tour($catalog, text_arg($args, 'slug')));
            unset($tour['search']);
            return $tour;

        case 'get_travel_guide':
            $slug = text_arg($args, 'guide');
            foreach ($catalog->guides as $g) {
                if ($g->slug !== $slug) continue; // only slugs from the catalog ever reach the file system
                $markdown = @file_get_contents(__DIR__ . "/guides/{$g->slug}/index.md");
                if ($markdown === false) throw new ToolError('The guide could not be loaded.');
                return ['title' => $g->title, 'url' => $g->url, 'markdown' => $markdown];
            }
            throw new ToolError("No guide is called \"$slug\".");

        case 'create_enquiry_link':
            $slug = text_arg($args, 'tour');
            $tour = $slug === '' ? null : find_tour($catalog, $slug);
            $date = text_arg($args, 'date');
            if ($date !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/D', $date)) throw new ToolError('"date" must look like 2027-04-15.');
            $people = [];
            foreach ([['adults', 2, 1, 'adult', 'adults'], ['children', 0, 0, 'child (3 to 11)', 'children (3 to 11)'], ['infants', 0, 0, 'infant', 'infants']] as [$key, $default, $min, $one, $many]) {
                $n = whole_arg($args, $key, $default, $min, 45);
                if ($n > 0) $people[] = $n . ' ' . ($n === 1 ? $one : $many);
            }
            $note = cut(text_arg($args, 'note'), 500);
            $lines = ['Hi Baskar, I would like to ask about day tours in Japan.', ''];
            if ($tour) $lines[] = 'Tour: ' . $tour->name;
            $lines[] = 'Travel date: ' . ($date ?: 'Not decided yet');
            $lines[] = 'Guests: ' . implode(', ', $people);
            if ($note !== '') $lines[] = 'Note: ' . $note;
            $message = implode("\n", $lines);
            return [
                'message' => $message,
                'whatsapp_url' => "https://wa.me/{$catalog->contact->whatsapp}?text=" . rawurlencode($message),
                'email_url' => "mailto:{$catalog->contact->email}?subject=" . rawurlencode('Japan day tour enquiry') . '&body=' . rawurlencode(str_replace("\n", "\r\n", $message)),
            ];
    }
    throw new LogicException("Unknown tool: $name");
}

// Transport
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') reply(204, null);
if ($method !== 'POST') {
    header('Allow: POST, OPTIONS');
    fail(405, -32600, 'This is an MCP server. Send JSON-RPC with POST.');
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !preg_match('~^(https://[a-z0-9.-]+|http://(localhost|127\.0\.0\.1))(:\d+)?$~iD', $origin)) fail(403, -32600, 'Origin not allowed.');

$raw = (string) file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if (strlen($raw) > MAX_BODY) fail(413, -32600, 'Request too large.');
$msg = json_decode($raw, true, 32);
if ($msg === null && json_last_error() !== JSON_ERROR_NONE) fail(400, -32700, 'Parse error: the body is not valid JSON.');
if (!is_array($msg) || array_is_list($msg) || ($msg['jsonrpc'] ?? null) !== '2.0' || !is_string($msg['method'] ?? null)) fail(400, -32600, 'Send one JSON-RPC 2.0 request.');
if (!array_key_exists('id', $msg)) reply(202, null); // a notification
$id = $msg['id'];
if (!is_string($id) && !is_int($id)) fail(400, -32600, 'The request id must be text or a whole number.');
$rpc = $msg['method'];
$params = $msg['params'] ?? [];
if (!is_array($params)) fail(400, -32602, 'params must be an object.', $id);

$catalog = json_decode((string) @file_get_contents(__DIR__ . '/agent/catalog.json'));
if (!is_object($catalog)) fail(500, -32603, 'The tour list could not be loaded.', $id);
$server = $catalog->server;
$versions = $server->protocolVersions;

// Which protocol version is this request in? New clients say so in the body, old ones only in a header.
$meta = is_array($params['_meta'] ?? null) ? $params['_meta'] : [];
$asked = $meta['io.modelcontextprotocol/protocolVersion'] ?? null;
$header = $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? null;
$modern = $asked !== null || $header === MODERN || $rpc === 'server/discover';
$version = $asked ?? $header;
if ($rpc !== 'initialize' && $version !== null && !in_array($version, $versions, true)) {
    fail(400, -32022, 'Unsupported protocol version', $id, ['supported' => $versions, 'requested' => $version]);
}
if ($modern) {
    if ($asked === null || $header !== $asked) fail(400, -32020, 'Header mismatch: MCP-Protocol-Version must be sent and match the protocolVersion in _meta.', $id);
    if (($_SERVER['HTTP_MCP_METHOD'] ?? null) !== $rpc) fail(400, -32020, 'Header mismatch: Mcp-Method must be sent and match the method.', $id);
    if ($rpc === 'tools/call') {
        $named = $_SERVER['HTTP_MCP_NAME'] ?? null;
        if ($named !== null && preg_match('/^=\?base64\?(.*)\?=$/D', $named, $m)) $named = base64_decode($m[1], true);
        if ($named === null || $named !== ($params['name'] ?? null)) fail(400, -32020, 'Header mismatch: Mcp-Name must be sent and match the tool name.', $id);
    }
}

$info = ['name' => $server->name, 'title' => $server->title, 'version' => $server->version];
$done = function (array $result, bool $cache = false) use ($id, $modern, $info): never {
    if ($modern) {
        $result = ['resultType' => 'complete'] + $result + ['_meta' => ['io.modelcontextprotocol/serverInfo' => $info]];
        if ($cache) $result += ['ttlMs' => 3600000, 'cacheScope' => 'public'];
    }
    reply(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result === [] ? new stdClass() : $result]);
};
$capabilities = ['tools' => new stdClass()];

switch ($rpc) {
    case 'server/discover':
        $done(['supportedVersions' => $versions, 'capabilities' => $capabilities, 'instructions' => $server->instructions], true);

    case 'initialize':
        $old = array_values(array_filter($versions, fn ($v) => $v !== MODERN));
        $wanted = $params['protocolVersion'] ?? null;
        $done(['protocolVersion' => in_array($wanted, $old, true) ? $wanted : $old[0], 'capabilities' => $capabilities, 'serverInfo' => $info, 'instructions' => $server->instructions]);

    case 'ping':
        if (!$modern) $done([]);
        break;

    case 'tools/list':
        $tools = array_map(function (object $t): object {
            $t->annotations = ['readOnlyHint' => true, 'openWorldHint' => false];
            return $t;
        }, $catalog->tools);
        $done(['tools' => $tools], true);

    case 'tools/call':
        $name = $params['name'] ?? null;
        $args = $params['arguments'] ?? [];
        if (!in_array($name, array_column($catalog->tools, 'name'), true)) fail($modern ? 400 : 200, -32602, 'Unknown tool.', $id);
        if (!is_array($args)) fail($modern ? 400 : 200, -32602, 'arguments must be an object.', $id);
        try {
            $out = run_tool($name, $args, $catalog);
        } catch (ToolError $e) {
            $done(['content' => [['type' => 'text', 'text' => $e->getMessage()]], 'isError' => true]);
        }
        $done(['content' => [['type' => 'text', 'text' => json_encode($out, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]], 'structuredContent' => $out, 'isError' => false]);
}
fail($modern ? 404 : 200, -32601, 'Method not found', $id);
