// The detailed text for each stop in the day plans on the tour pages.
// Key: the stop's name as written in the tour's itinerary. When one tour needs its own text, use 'tour-slug/Stop name'.
// Value: what it is and why it matters, then what to look for, then one useful tip (both optional).
const STOPS = {
  // Mt Fuji and Hakone
  'Chureito Pagoda': {
    text: "This is the view you have seen on postcards: a red five-storey pagoda in front, the town of Fujiyoshida below, and Mt Fuji filling the sky behind. The pagoda stands in a hillside park above Arakura Fuji Sengen Shrine and was built in the early 1960s as a peace memorial. The photo spot is a deck just above and behind the pagoda.",
    see: ['The red shrine gate at the bottom, which frames Mt Fuji', 'The viewing deck behind the pagoda', 'Cherry trees around the pagoda in mid April and red leaves in November'],
    tip: 'There are 398 steps up to the viewing deck. A zigzag road also goes up as far as the pagoda, and from there one more flight of steps leads to the deck.',
  },
  'Oshino Hakkai': {
    text: "Oshino Hakkai means the eight ponds of Oshino. Snow and rain that fall on Mt Fuji sink into the old lava, travel underground for about 80 years and come up here as very clear, cold water. Pilgrims once washed in these ponds before climbing the mountain. The ponds are part of the Mt Fuji World Heritage site.",
    see: ['Deep blue ponds so clear that you can see the fish and the bottom', 'Thatched farmhouses and a wooden water wheel', 'Mt Fuji above the roofs on a clear day'],
    tip: 'Small shops sell grilled rice crackers and other snacks. Noodle soups usually contain fish stock, so ask your guide before you order.',
  },
  'Oishi Park': {
    text: "Oishi Park is a flower garden on the north shore of Lake Kawaguchiko. From here you look straight across the water to Mt Fuji, with nothing in between. The path is flat and runs along the lake, so it is easy for elders and pushchairs.",
    see: ['Lavender from late June to mid July', 'Round kochia bushes that turn red in October', "Mt Fuji's reflection in the lake when there is no wind"],
    tip: 'The shop beside the garden sells blueberry soft serve, a local favourite.',
  },
  'Lake Kawaguchiko': {
    text: "Kawaguchiko is one of the five lakes around the foot of Mt Fuji, and the easiest one to visit. The mountain is 3,776 metres high, the tallest in Japan, and from the north shore you see its full shape from top to bottom. It is usually clearest in the morning, before clouds build up.",
    see: ['Mt Fuji across the water', 'The mountain upside down in the lake when it is calm', 'Cherry blossom in mid April and red maples in November'],
    tip: 'It is cooler here than in Tokyo all year, so keep a light jacket with you.',
  },
  'Hakone Ropeway': {
    text: "The ropeway carries you over the mountains of Hakone in a small cabin with windows on all sides. As you come over the ridge, the green forest suddenly ends and you look down on the bare, steaming valley of Owakudani. On clear days Mt Fuji stands on the other side.",
    see: ['The steaming valley right below your cabin', 'Mt Fuji on clear days, best in winter', 'Lake Ashi far below on the way down'],
    tip: 'The ropeway can stop in strong wind or when volcanic gas is high. Then the group goes by road.',
  },
  'Owakudani': {
    text: "Owakudani means the great boiling valley. It was formed when part of the Hakone volcano broke away about 3,000 years ago, and steam and sulphur still come out of the ground today. The famous food here is the black egg. It is a normal egg boiled in the hot spring, where minerals turn the shell black. People say each one adds seven years to your life.",
    see: ['Yellow sulphur vents and white steam on the hillside', 'Black eggs (kuro-tamago), sold in bags', 'Mt Fuji from the viewing area on clear days'],
    tip: 'The air smells strongly of sulphur. Guests with asthma, heart trouble or who are pregnant should not stay in this area.',
  },
  'Lunch at Tōgendai': { text: "Tōgendai is the harbour at the north end of Lake Ashi, where the ropeway ends and the boats leave. The choice of food is small here, so tell us in advance if you eat vegetarian or Jain food and we plan it before the day." },
  'Lake Ashi cruise': {
    text: "Lake Ashi lies inside the old volcano of Hakone. It was made about 3,000 years ago when an eruption blocked the river. The sightseeing boat takes you from the north end of the lake to the south, with forest on both sides and very few buildings.",
    see: ['The red gate of Hakone Shrine standing in the water', 'Mt Fuji behind the hills when the sky is clear', 'Boats built to look like old sailing ships'],
    tip: 'The open deck has the best view, but it is windy. Bring a jacket even in spring.',
  },
  'Hakone Shrine': {
    text: "A priest founded this shrine in the year 757. Minamoto no Yoritomo, who later became shōgun, found shelter here after losing a battle, and he and his men came back to pray for many years. At the edge of the lake stands the famous red gate, called the Gate of Peace. It was built in 1952 to mark the peace treaty after the war.",
    see: ['The red gate standing in Lake Ashi', 'The stone steps up to the red main hall', 'The smaller shrine in the same grounds, for the nine-headed dragon of the lake'],
    tip: 'There is often a queue for photos at the lake gate. Your guide tells you whether to go there first or visit the shrine first.',
  },
  'Lake Ashi, Hakone': {
    text: "Lake Ashi lies inside the old volcano of Hakone and was made by an eruption about 3,000 years ago. Forested hills rise on all sides. At the south end, the red gate of Hakone Shrine stands in the water.",
    see: ['The red gate in the lake', 'Sightseeing boats built like old sailing ships', 'Mt Fuji behind the hills when the sky is clear'],
    tip: 'If you want to take the boat, tell us when you ask for the price, so we can plan it and add the ticket.',
  },

  // Tokyo
  'Asakusa and Sensō-ji': {
    text: "Sensō-ji is Tokyo's oldest temple. The story says that in the year 628 two fishermen brothers found a small golden statue of Kannon, the goddess of mercy, in the river nearby, and the temple was built for her. You enter through the Kaminarimon, the Thunder Gate, with its huge red lantern. Nakamise street then leads you to the main hall.",
    see: ['The red lantern, almost 4 metres tall', 'Small shops selling fans, rice crackers and sweets', 'The five-storey pagoda beside the main hall'],
    tip: 'Before the main hall, people wave the incense smoke over themselves. It is believed to bring good health.',
  },
  'Lunch in Asakusa': { text: "Asakusa is known for tempura, soba noodles and old family restaurants, and there are Indian restaurants in the area too. Your guide helps you read the menu and ask about meat, egg and fish stock." },
  'Tokyo Tower': {
    text: "Tokyo Tower opened in 1958 as a sign that the city had recovered after the war. The design follows the Eiffel Tower, and at 333 metres it is a little taller. It is painted orange and white so that aircraft can see it easily. The best photos are from the ground, where the full tower fits in the picture.",
    see: ['The whole tower from Shiba Park', 'Zōjō-ji temple, with the tower rising right behind its roof', 'Rows of small stone Jizō statues with red caps at the temple'],
    tip: 'Do you want to go up to the deck? Tell us when you ask for the price, because it changes the plan for the day.',
  },
  'tokyo-night-tour/Tokyo Tower': {
    text: "After dark the tower glows warm orange and can be seen from far across the city. It opened in 1958 and is 333 metres tall, a little taller than the Eiffel Tower, which it was modelled on. Shiba Park, at its foot, is quiet in the evening, so it is a calm end to a busy night.",
    see: ['The full tower lit up between the trees of the park', 'The dark roof of Zōjō-ji temple with the bright tower behind it'],
    tip: 'Stand back at the far side of the park to fit the whole tower in a phone photo.',
  },
  'Shibuya Crossing': {
    text: "This is often called the busiest crossing in the world. All the cars stop at once and people walk in every direction, up to about 3,000 at one green light. Beside the station is the statue of Hachikō, the dog who waited here every day for almost ten years for his owner, who had died.",
    see: ['The crossing at a green light, first from the street', 'Giant video screens on the buildings', 'The statue of Hachikō'],
    tip: 'Walk across once just to enjoy it, and a second time for your photos. Do not stop in the middle, because the lights change fast.',
  },
  'tokyo-night-tour/Shibuya Crossing': {
    text: "At night the giant screens light up the whole street. All the cars stop at once and people walk in every direction, up to about 3,000 at one green light. Beside the station is the statue of Hachikō, the dog who waited here every day for almost ten years for his owner, who had died.",
    see: ['The crossing from street level, then from above', 'Giant video screens and neon signs', 'The statue of Hachikō'],
    tip: 'Do not stop in the middle for photos, because the lights change fast. The view from above is better for pictures.',
  },
  'Shinjuku': {
    text: "Shinjuku has two sides at night. On the east side are the bright signs of Kabukichō, Tokyo's biggest entertainment area. A few minutes away is Omoide Yokochō, the Memory Lane. It began as a street market just after the war and is still a narrow alley full of tiny grills and bars, many with only a few seats.",
    see: ['The big Godzilla head looking over a cinema building', 'Red lanterns and smoke in Omoide Yokochō', 'Walls of neon signs around Kabukichō'],
    tip: 'Most places in the alley grill meat, so we walk through it for the atmosphere and eat dinner somewhere with vegetarian choices.',
  },
  'teamLab Planets': {
    text: "teamLab Planets is a digital art museum that you walk through with your body, not just your eyes. You take off your shoes at the entrance. In one room you walk through water up to your knees while fish made of light swim around you. In others you stand among thousands of hanging lights or real flowers.",
    see: ['The water room with moving fish and flowers of light', 'The mirror room full of hanging lights', 'The garden of real hanging orchids'],
    tip: 'Wear trousers that roll up above the knee. Some floors are mirrors, so if you come in a skirt, you can borrow shorts or a wrap there for free.',
  },
  'Lunch in Toyosu or Odaiba': { text: "Both areas are close to the museum and have large malls with many restaurants under one roof, so a family can eat different things together. Tell us your food needs before the day." },
  'Odaiba': {
    text: "Odaiba is a man-made island in Tokyo Bay. Its name comes from the small forts with cannons that were built here in the 1850s to guard the city. Today it is a wide, open area with a beach, a seaside park and shopping malls. It is a good place for children to run around.",
    see: ['A smaller copy of the Statue of Liberty, about 11 metres tall', 'Rainbow Bridge with the city behind it', 'The sandy beach and wooden walkway'],
    tip: 'The beach is for walking and photos. Swimming is not allowed.',
  },
  'Rainbow Bridge views': {
    text: "The Yurikamome is a train without a driver that runs high above the streets. On the way back it crosses Tokyo Bay on Rainbow Bridge, which opened in 1993, and then makes a big loop down to the city. You see the harbour, the beach and the towers of central Tokyo from your seat.",
    see: ['The loop just after the bridge', 'Tokyo Tower in the skyline', 'City lights after sunset in the winter months'],
    tip: 'There is no driver, so the front seats have an open view. Wait for the next train if they are taken.',
  },
  'Sensō-ji temple': {
    text: "Sensō-ji is Tokyo's oldest temple. The story says that in the year 628 two fishermen brothers found a small golden statue of Kannon, the goddess of mercy, in the river nearby, and the temple was built for her. Your guide shows you how people wash their hands, offer a coin and pray.",
    see: ['The huge red lantern at the Kaminarimon gate', 'The five-storey pagoda and the great main hall', 'Nakamise, a shopping street that has served visitors for hundreds of years'],
    tip: 'For the omikuji, you shake a metal box, take out a stick and open the drawer with the same number. If the fortune is bad, tie the paper on the rack and leave it there.',
  },
  'tokyo-vegetarian-food-tour/Sensō-ji temple': {
    text: "After the food, you walk through the grounds of Tokyo's oldest temple. The story says that in the year 628 two fishermen brothers found a small golden statue of Kannon, the goddess of mercy, in the river nearby, and the temple was built for her.",
    see: ['The great main hall', 'The five-storey pagoda', 'The incense burner, where people wave the smoke over themselves for good health'],
    tip: 'Try an omikuji paper fortune. If it is bad, tie it on the rack and leave the bad luck there.',
  },
  'Train to Ueno': { text: "You take the Ginza line, and this exact part, from Asakusa to Ueno, is the oldest subway in Asia. It opened in 1927. It is also a good first lesson in using a train card, the ticket gates and the signs." },
  'Ueno Park': {
    text: "Ueno Park opened in 1873 as one of Japan's first public parks. It was once the land of a large temple of the shōguns. In the middle of Shinobazu Pond is a small island with Benten-dō hall. It is for Benzaiten, the goddess of music and learning, who came to Japan from India, where she is Saraswati.",
    see: ['Benten-dō on its island in the pond', 'Lotus flowers that cover the pond in July and August', 'About a thousand cherry trees in late March and early April'],
    tip: 'The Tokyo National Museum is in the same park. It is a good place to come back to in the afternoon.',
  },
  'Ameyoko market': {
    text: "Ameyoko is a loud, friendly market street that runs beside the train tracks from Ueno to Okachimachi. It grew from a street market after the war, when sweets and American goods were sold here. Today hundreds of small shops sell snacks, spices, shoes, bags and cosmetics.",
    see: ['Fruit stalls selling cut melon and strawberries on a stick', 'Shops with nuts, dried fruit and tea', 'Sellers calling out their prices'],
    tip: 'Keep some coins and small notes ready, because some stalls take only cash.',
  },
  'Nakamise street': {
    text: "Nakamise is one of the oldest shopping streets in Japan. It runs for about 250 metres from the Kaminarimon gate to Sensō-ji temple, with small shops on both sides. Many have belonged to the same family for generations and make their snacks in front of you.",
    see: ['Rice crackers (senbei) grilled over heat', 'Little cakes filled with sweet red bean paste', 'Paper fans, chopsticks and other small gifts'],
    tip: 'Some cakes contain egg. Ask your guide before you buy if you do not eat egg.',
  },
  'Tofu and vegetable tempura': {
    text: "Tofu came to Japan with Buddhist monks, who did not eat meat, and it became the heart of temple cooking. Tempura is vegetables in a very light batter, fried for a short time so they stay crisp. Together they show how good simple vegetables can taste.",
    see: ['Fresh tofu, served cold or warm', 'Seasonal vegetables such as pumpkin, lotus root and green pepper'],
    tip: 'The usual dipping sauce contains fish stock. We ask for salt or a sauce without fish. Jain guests should tell us in advance, because root vegetables are common.',
  },
  'Matcha and Japanese sweets': {
    text: "Matcha is green tea ground into a fine powder. The tea plants are kept in the shade before picking, which gives the bright green colour and soft taste. You drink the whole leaf, whisked with hot water. It is a little bitter, so it is always served with a sweet.",
    see: ['How the tea is whisked with a bamboo brush', 'Wagashi, small sweets made from bean paste and rice flour, often shaped like flowers', 'How to hold and turn the bowl before you drink'],
    tip: 'Eat the sweet first and then drink the tea. Many wagashi are made without egg or milk.',
  },

  // Around Tokyo
  'Great Buddha': {
    text: "The Great Buddha of Kamakura is a bronze statue, 13 metres tall with its base. Work on it began in 1252. It once sat inside a large wooden hall, but storms and a great wave destroyed the building, and the Buddha has sat under the open sky ever since. The calm face is best seen from the front, a little to one side.",
    see: ['The hands resting in the position of meditation', 'A pair of giant straw sandals, 1.8 metres long, hanging on the corridor wall to the right of the statue'],
    tip: 'When the inside of the statue is open, you can go in for a small extra fee paid at the entrance.',
  },
  'Hase-dera temple': {
    text: "Hase-dera is built on a hillside above the sea. In the main hall stands a golden wooden statue of Kannon, the goddess of mercy, more than 9 metres tall and with eleven heads. It is one of the largest wooden statues in Japan. Around the hall are ponds, old trees and a terrace that looks over the bay.",
    see: ['The golden eleven-headed Kannon', 'The small cave with figures of Benzaiten cut into the rock', 'The view over the town and Yuigahama beach', 'Thousands of hydrangeas in June'],
    tip: 'The cave has a low ceiling, so mind your head. In hydrangea season the flower path can have its own queue.',
  },
  'Komachi street and lunch': {
    text: "Komachi street is a narrow lane of cafés, snack shops and small craft shops near Kamakura Station. At the end of it is Tsurugaoka Hachimangū, the most important shrine in the city. Minamoto no Yoritomo, the first shōgun of Kamakura, moved it here in 1180, when this small town ruled Japan.",
    see: ['The wide stone steps up to the red main hall', 'The two ponds near the entrance', 'Purple sweet potato snacks and matcha ice cream on Komachi street'],
    tip: 'The lane is narrow and busy, so please finish your snack in front of the shop.',
  },
  'Enoshima': {
    text: "Enoshima is a small island joined to the coast by a bridge. It is dedicated to Benzaiten, the goddess of music, learning and good fortune, who came to Japan from India, where she is Saraswati. Enoshima Shrine has three separate halls, and the path between them climbs past shops, gardens and sea views.",
    see: ['The three halls of Enoshima Shrine', 'The busy shopping lane that climbs up from the bridge', 'Mt Fuji across the sea on clear days, best in winter'],
    tip: 'There are many steps, but paid outdoor escalators cover most of the way up.',
  },
  'Shinkyō bridge': {
    text: "Shinkyō means sacred bridge. The red bridge crosses the Daiya river at the entrance to the shrines of Nikko. An old story says that the monk who founded Nikko could not cross the river, and two snakes formed a bridge for him. The bridge you see today was rebuilt in 1904.",
    see: ['The red curve of the bridge against the green river', 'The forest behind it, bright red and yellow in late October and early November'],
    tip: 'The best photo is from the road bridge next to it, so you do not need a ticket.',
  },
  'Tōshōgū shrine': {
    text: "Tōshōgū is the resting place of Tokugawa Ieyasu, the shōgun who united Japan and started 250 years of peace. His grandson rebuilt it in 1636 with gold leaf, bright colours and thousands of carvings, very different from Japan's usual plain wooden shrines. It is a World Heritage site.",
    see: ['The Yōmeimon gate, with more than 500 carvings', 'The three monkeys who see, speak and hear no evil', 'The small sleeping cat above the door to the tomb', 'The hall where a painted dragon seems to ring when wood blocks are struck'],
    tip: 'About 200 more stone steps lead up to the tomb. Guests who prefer not to climb can stay near the main halls.',
  },
  'Lunch by Lake Chūzenji': { text: "The mountain road is called Irohazaka. The way up and the way down have 48 bends together, and each one is marked with a letter of the old Japanese alphabet. At the top, 1,269 metres above the sea, is Lake Chūzenji at the foot of Mt Nantai. It is several degrees cooler than Nikko town.", tip: 'If you get car sick on mountain roads, sit near the front and take your medicine before the climb.' },
  'Kegon Falls': {
    text: "The water of Lake Chūzenji leaves the mountain here in one drop of 97 metres. Kegon is counted among the three most beautiful waterfalls in Japan. From the free deck at the top you see the whole fall and the lake behind the trees. From the lower deck you stand near the bottom and feel the spray.",
    see: ['The main fall and the many thin streams that come out of the rock beside it', 'Autumn colours in the middle of October', 'Blue ice around the fall in the coldest weeks of winter'],
    tip: 'The lift takes you down inside the rock. Bring a light raincoat if you go to the lower deck.',
  },
  'Kurazukuri street': {
    text: "Kawagoe is called Little Edo, because it looks like Tokyo did when the city was still named Edo. After a great fire in 1893, the merchants rebuilt their shops with thick clay walls that do not burn. These dark, heavy buildings with big tiled roofs are still shops and cafés today.",
    see: ['The row of black clay-walled shops', 'Toki no Kane, the wooden bell tower, 16 metres tall and the symbol of the town', 'Shops selling knives, tea and wooden crafts'],
    tip: 'The bell rings at 6:00, 12:00, 15:00 and 18:00. Listen for it at noon.',
  },
  'Candy alley': {
    text: "Kashiya Yokochō is a short stone-paved lane of small sweet shops. After the great earthquake of 1923 stopped the sweet makers in Tokyo, this lane supplied sweets to the capital. The shops still sell the simple candies that Japanese grandparents bought as children.",
    see: ['Hard candy in bright colours and shapes', 'Sweet potato chips, cakes and ice cream'],
    tip: 'Many sweets cost very little, so it is a fun place to give children some coins of their own. The shops usually close by 17:00, and some close on Monday or Wednesday.',
  },
  'kawagoe-day-tour/Lunch': { text: "Kawagoe is known for its sweet potatoes, and restaurants here use them in rice, tempura, noodles and desserts. Tell us if you avoid root vegetables or fish stock, and we choose a place that can help." },
  'Hikawa shrine': {
    text: "Hikawa Shrine is said to be about 1,500 years old. It is dedicated to a family of gods, with two married couples among them, so people come here to pray for a good marriage and a happy home. The wooden gate at the entrance is about 15 metres tall, one of the largest of its kind in Japan.",
    see: ['The giant wooden gate', 'A tunnel of small wooden wish plaques', 'Hundreds of glass wind chimes in summer', 'Paper fortunes inside little red fish, which you catch with a rod'],
    tip: 'The wind chimes are normally up from July to early September.',
  },

  // Kyoto
  'Fushimi Inari Taisha': {
    text: "This is the main shrine of Inari, the god of rice and good business, and there are about 30,000 smaller Inari shrines across Japan. People and companies give a red gate to say thank you, and thousands of them now stand so close together that they form tunnels up the mountain. The shrine is older than Kyoto itself.",
    see: ['Senbon Torii, two tunnels of gates side by side', 'Stone foxes, the messengers of Inari', 'The writing on the back of each gate, which gives the name of the person or company and the date'],
    tip: 'The tunnels get quieter the further you walk. Your guide knows where to stop for a photo without a crowd.',
  },
  'Fushimi Inari': {
    text: "This is the main shrine of Inari, the god of rice and good business, and there are about 30,000 smaller Inari shrines across Japan. People and companies give a red gate to say thank you, and thousands of them now stand so close together that they form tunnels up the mountain.",
    see: ['Senbon Torii, two tunnels of gates side by side', 'Stone foxes, the messengers of Inari', 'The large red main gate from 1589'],
    tip: 'The lower part is short and has only a few steps. You do not need to climb the mountain to see the tunnels.',
  },
  'Main shrine': {
    text: "Fushimi Inari is the main shrine of Inari, the god of rice and good business. It was founded in 711, before Kyoto became the capital. The big red gate at the front was given in 1589 by Toyotomi Hideyoshi, one of the most powerful men in Japanese history, after he prayed for his mother's health.",
    see: ['The red gate with a fox on each side', 'The foxes, one of them holding a key to the rice store', 'The main hall, where shop owners pray for good business'],
    tip: 'Your guide shows you how to pray here: bow twice, clap twice and bow once.',
  },
  'Senbon Torii': {
    text: "Senbon Torii means a thousand gates. The path splits into two narrow tunnels, and the gates stand so close that the light inside turns orange. Each gate was paid for by a person or a company as a thank you or a wish. Later in the day this path is full, so early morning is the time to walk it.",
    see: ['The point where the path divides in two', 'The names and dates written on the back of each gate', 'The Omokaru stones: make a wish, lift the stone, and if it feels light the wish may come true'],
    tip: 'Look back after you walk in. The writing is only on the side that faces you when you return.',
  },
  'Climb to Yotsutsuji': {
    text: "Above the first tunnels, the path climbs through forest with more gates, small shrines and old tea houses on the way. Yotsutsuji is a crossing about halfway up the 233 metre mountain. The trees open here and you look over the south of Kyoto.",
    see: ['Longer, quieter rows of gates', 'Hundreds of small stone altars with little red gates', 'The view over the city in the morning light'],
    tip: 'This part is almost all steps. Guests who prefer not to climb can rest near the main shrine.',
  },
  'Walk down': { text: "Your guide leads you down past small neighbourhood shrines and houses, away from the crowd that is now coming up. Near the bottom, the street to the station has shops for tea, rice crackers and fox-shaped sweets." },
  'Kiyomizu-dera': {
    text: "Kiyomizu-dera means the temple of pure water. It was founded in 778 beside a waterfall that still runs today. The main hall was rebuilt in 1633 and has a wide wooden stage that stands about 13 metres above the hillside, held up by tall pillars joined without nails. It is a World Heritage site.",
    see: ['The wooden stage, and the view of it from the path opposite', 'Otowa waterfall, where people drink from one of three streams', 'The bright red gate and three-storey pagoda at the entrance'],
    tip: 'The three streams are said to bring long life, success in study and love. Choose one, because drinking from all three is thought to be greedy.',
  },
  'Lunch and craft shops': {
    text: "Ninenzaka and Sannenzaka are two old stone lanes with steps that lead down from Kiyomizu-dera. The wooden houses on both sides are now tea rooms, pottery shops and sweet shops. The area is protected, so it keeps its old look.",
    see: ['Yasaka Pagoda, 46 metres tall, rising above the roofs', 'Kiyomizu pottery, the local style of ceramics', 'Yatsuhashi, a soft Kyoto sweet with cinnamon and red bean paste'],
    tip: 'An old belief says that falling on Sannenzaka brings very bad luck within three years. Wear shoes with a good grip.',
  },
  'Gion': {
    text: "Gion is Kyoto's best known geisha district. In Kyoto they are called geiko, and the young ones in training are maiko. They perform music and dance for guests in private tea houses. The long wooden houses with bamboo screens on the main street, Hanamikōji, keep the old look of the area.",
    see: ['Wooden tea houses with paper lanterns and bamboo screens', 'Kennin-ji, said to be the oldest Zen temple in Kyoto, at the end of the street'],
    tip: 'Do not stop, touch or follow a geiko or maiko for a photo. Some side lanes are private, and visitors who enter can be fined up to ¥10,000.',
  },
  'kyoto-nara-day-tour/Lunch': { text: "The streets below Kiyomizu-dera have many tofu, noodle and curry restaurants. After lunch you rest in the vehicle on the way to Nara, which was the capital of Japan before Kyoto." },
  'Bamboo grove': {
    text: "The path runs between thousands of green bamboo stems that grow far above your head and close out the sky. When the wind blows, the stems knock together softly and the leaves rustle. The path is flat and paved, and later in the day it gets very full.",
    see: ['The light falling through the leaves in the morning', 'Low fences made of bamboo branches along the path', 'Nonomiya Shrine, a small shrine with a rare black wooden gate'],
    tip: 'For a photo without other people, look up and take the stems against the sky.',
  },
  'Tenryū-ji': {
    text: "Tenryū-ji means the temple of the heavenly dragon. The shōgun Ashikaga Takauji built it in 1339 in memory of an emperor. Fires destroyed the buildings many times, but the garden still has its design from the 1300s. The hills of Arashiyama behind the pond are part of the picture, a trick called borrowed scenery.",
    see: ['The pond with its rocks placed like a waterfall', 'The hills behind the garden, pink in April and red in November', 'The big painting of Daruma, the founder of Zen, in the entrance hall'],
    tip: 'The wide veranda of the main hall faces the pond. Stay there for a few minutes and take in the whole garden.',
  },
  'Togetsukyō bridge and lunch': {
    text: "Togetsukyō means the bridge that crosses the moon. An emperor gave it this name when he saw the moon move over the bridge at night. It is about 155 metres long and crosses the wide river in front of the green hills. The streets around it are full of cafés and tofu restaurants.",
    see: ['The hills behind the bridge, pink in early April and red in late November', 'Small wooden boats on the river', 'Yudōfu, soft tofu warmed in a pot, a Kyoto speciality'],
    tip: 'Yudōfu is often cooked with a seaweed or fish stock. Tell us if you are strict vegetarian and we ask for you.',
  },
  'Drive to Kinkaku-ji': { text: "Kinkaku-ji is in the north-west of the city, away from the train lines, so it is much easier to reach by road." },
  'Kinkaku-ji': {
    text: "Kinkaku-ji is the Golden Pavilion. The shōgun Ashikaga Yoshimitsu built it in 1397 for his life after he stepped down, and it became a Zen temple when he died. The top two floors are covered in real gold leaf. A young monk burned the old building down in 1950, and it was rebuilt exactly in 1955.",
    see: ['The gold pavilion reflected in the Mirror Pond', 'The golden phoenix on the roof', 'The small tea house on the hill behind'],
    tip: 'You walk one way around the garden, so take your main photo at the first viewpoint by the pond.',
  },
  'Nijō Castle': {
    text: "Tokugawa Ieyasu, the first shōgun of the Edo period, built Nijō Castle in 1603 as his home in Kyoto. In 1867 the last shōgun announced here that he would give power back to the emperor, so the age of the samurai rulers began and ended in this place. It is a World Heritage site.",
    see: ['The Karamon gate with gold and coloured carvings', 'Rooms with painted tigers and pine trees on gold walls', 'The floors that sing like a bird when you walk on them', 'The pond garden beside the palace'],
    tip: 'You take off your shoes inside, so wear warm socks in winter. Photos are not allowed in the palace rooms. The palace is closed on Tuesdays in January, July, August and December, and the castle from 29 to 31 December.',
  },
  'Drive to eastern Kyoto': { text: "You cross the city and the Kamo river to the foot of the eastern hills, where many of Kyoto's quiet temples stand." },
  'kyoto-temples-gardens-tour/Lunch': { text: "The lane up to the temple has small family restaurants. Kyoto is known for its tofu and vegetables, and thick udon noodles are the local choice near the temple. Ask your guide to check the stock if you do not eat fish." },
  'Ginkaku-ji': {
    text: "Ginkaku-ji is called the Silver Pavilion, but it was never covered in silver. The shōgun Ashikaga Yoshimasa built it in 1482 as a quiet home, and his grandfather was the man who built the Golden Pavilion. He loved simple beauty, and the tea ceremony and garden style we know today grew from his circle here.",
    see: ['A tall cone of white sand, called the Moon Viewing Platform', 'A wide bed of sand raked into lines, called the Sea of Silver Sand', 'The moss garden and the path up the hill, with a view over the city'],
    tip: 'The path up the hill has steps, but it is short and the view at the top is worth it.',
  },
  "Philosopher's Path": {
    text: "This path follows a small canal at the foot of the hills. It is named after Nishida Kitarō, a professor at Kyoto University, who walked here every day to think. Small cafés, craft shops and quiet temples lie along the way.",
    see: ['Hundreds of cherry trees over the water in early April', 'Fireflies near the canal in June, after dark', 'Small bridges and old houses on both sides'],
    tip: 'The whole path is about 2 kilometres long, so wear comfortable shoes.',
  },
  'Nanzen-ji': {
    text: "Nanzen-ji is one of the most important Zen temples in Japan. An emperor gave his palace here to become a temple in 1291. The huge wooden Sanmon gate was built in 1628 for soldiers who died in the siege of Osaka Castle. Behind it, a red-brick aqueduct crosses the temple grounds.",
    see: ['The huge Sanmon gate', 'The brick aqueduct, more than 100 years old, which still carries water from Lake Biwa', 'Maple trees around the gate in late November'],
    tip: 'The arches of the aqueduct make a good photo. You can go up the Sanmon gate for a small fee, except from 28 to 31 December.',
  },
  'Pontochō': {
    text: "Pontochō is one long, narrow lane between two rows of wooden houses. It has been a place for evenings out since the Edo period, and geiko and maiko still work here. In summer, restaurants on the river side open wooden terraces beside the water.",
    see: ['Red and white lanterns with a plover, the small bird that is the sign of Pontochō', 'Menus and small doors that lead to hidden restaurants', 'The river terraces in summer'],
    tip: 'Keep to one side of the lane and speak softly. People live and work behind these doors.',
  },
  'Shirakawa canal': {
    text: "This is one of the prettiest old streets in Kyoto. A shallow stream runs past old tea houses, with willow trees and stone paving on the other side. The small red shrine by the bridge is Tatsumi Daimyōjin, where geiko and maiko pray to become better at their art.",
    see: ['Tatsumi bridge, a favourite place for photos', 'Light from the tea house windows on the water', 'Cherry blossom over the stream in early April'],
    tip: 'The bridge is small and busy, so take your photo and then make room for the next person.',
  },
  'Hanamikoji street': {
    text: "This is the main street of Gion, lined with wooden tea houses where only invited guests can enter. In Kyoto a geisha is called a geiko, and a girl in training is a maiko. A maiko trains for five to six years in dance, music and manners. In the evening you may see one walk quickly to an appointment.",
    see: ['Red walls and bamboo screens of the old tea houses', 'The difference between a maiko and a geiko: a maiko wears a long hanging sash and flowers in her own hair'],
    tip: 'Do not stop, touch or follow a geiko or maiko for a photo. Some side lanes are private, and visitors who enter can be fined up to ¥10,000.',
  },
  'Yasaka shrine': {
    text: "Yasaka Shrine stands at the end of the main street of Gion and has watched over this area for more than 1,300 years. The gates never close, so you can visit at night. In the middle is a dance stage hung with rows of white lanterns. The shrine is home to Gion Matsuri, one of Japan's most famous festivals, held every July.",
    see: ['The bright red gate at the top of the steps', 'The lantern stage, where each lantern carries the name of a shop or restaurant that supports the shrine', 'The small shrine of beauty, where geiko and maiko come to pray'],
    tip: 'Maruyama Park is just behind the shrine. Its big weeping cherry tree is lit up at night in spring.',
  },

  // Osaka
  'Osaka Castle grounds': {
    text: "Toyotomi Hideyoshi, who united Japan, began this castle in 1583 and wanted it to be the greatest in the country. The walls and moats you see today are from the 1620s. The largest stone weighs 108 tonnes and was brought here from more than 100 kilometres away. The white and green tower was rebuilt in 1931.",
    see: ['The wide moats and high stone walls', 'The Octopus Stone, the largest stone in the castle', 'The tower with its golden tigers', 'Cherry blossom in late March and early April'],
    tip: 'The best photo of the tower is from the open square in front of it, or from the bridge on the north side.',
  },
  'Osaka Castle': {
    text: "Toyotomi Hideyoshi, who united Japan, began this castle in 1583 and wanted it to be the greatest in the country. The walls and moats you see today are from the 1620s. The tower was rebuilt in 1931 and is now a museum about Hideyoshi's life, with a viewing deck on the top floor.",
    see: ['The Octopus Stone, the largest in the castle at 108 tonnes', 'The tower with its golden tigers', 'The plum trees in February and cherry trees in late March and early April'],
    tip: 'The museum has a lift. It is closed from 28 December to 1 January, but the walk past the gates and moats is free and always worth it.',
  },
  'Umeda Sky Building': {
    text: "Two 40-storey towers are joined at the top by a round platform with a hole in the middle. The building opened in 1993, and its viewing floors are called the Floating Garden. You take glass escalators through the open air between the towers, and then walk around the roof of the 173 metre building.",
    see: ['The view in every direction, with the Yodo river and its bridges', 'The escalators that cross between the two towers', 'A street of old-style restaurants in the basement'],
    tip: 'The roof is open to the wind, so hold on to hats. Guests who do not like heights can stay in the garden at the bottom.',
  },
  'Lunch in Shinsekai': {
    text: "Shinsekai means new world. It was built in 1912 as a modern amusement area, with one half copied from Paris and the other from New York. Today people come for its old-fashioned feel. Tsūtenkaku tower, 108 metres tall, stands over streets of bright signs and cheap restaurants.",
    see: ['Tsūtenkaku tower between the shop signs', 'Billiken, a smiling lucky figure: rub his feet and make a wish', 'Old game arcades and giant 3D signs'],
    tip: 'Kushikatsu, the local fried skewers, comes with vegetables too, but it is usually fried in the same oil as meat. Okonomiyaki made without meat and fish is the better choice. Your guide orders it for you.',
  },
  'Dotonbori': {
    text: "Dotonbori is the bright heart of Osaka. The canal was dug about 400 years ago, and the street beside it filled with theatres and then restaurants. Osaka people love food so much that they have a word for it, kuidaore, which means to eat until you drop.",
    see: ['The Glico running man, on this spot since 1935', 'A giant moving crab above a restaurant', 'Ebisu bridge, the best place for photos of the canal'],
    tip: 'Takoyaki balls contain octopus, and most sauces contain fish. Ask your guide before you buy from a stall.',
  },
  'Tasting 1: okonomiyaki': { text: "Okonomiyaki means grill what you like. Cabbage and batter are cooked on a hot iron plate and finished with a sweet, dark sauce. It is Osaka's favourite home food.", tip: 'The normal version has pork, fish stock, fish flakes and egg. If you do not eat egg, tell us when you book.' },
  'Tasting 2: Hōzenji Yokochō': {
    text: "A few steps from the neon of Dotonbori, this narrow stone lane feels like old Osaka. It leads to Hōzen-ji, a tiny temple. People throw water over the statue here when they make a wish, and after so many years of water it is covered in thick green moss.",
    see: ['The moss-covered statue of Fudō, the protector', 'Rows of paper lanterns', 'Wet stone paving that shines at night'],
    tip: 'You can make a wish too. Take the small ladle, pour water over the statue and put your hands together.',
  },
  'Tastings 3 and 4: sweets': { text: "Taiyaki is a warm cake baked in a mould shaped like a sea bream, a fish that stands for good luck in Japan. There is no fish in it, only sweet red bean paste. Matcha soft serve is a little bitter and not too sweet.", tip: 'The cake batter often contains egg. Tell us if you do not eat egg, and we choose another sweet.' },

  // Nara
  'Nara Park': {
    text: "More than 1,000 wild deer walk freely in this large park. An old story says that a god came to Nara on a white deer, so the people here have protected the deer as holy messengers for over a thousand years. Many of them have learned to bow when they want a cracker.",
    see: ['Deer that bow for food', 'Fawns with their mothers from June', 'Wide lawns with old temples behind them'],
    tip: 'Feed them only the deer crackers sold in the park. Hold one up, wait for the bow, give it quickly and then show your empty hands. Small children should stay close to an adult.',
  },
  'Tōdai-ji': {
    text: "An emperor built Tōdai-ji in the 700s to protect the country, and its bronze Buddha was completed in 752. The statue is about 15 metres tall. The wooden hall around it is one of the largest wooden buildings in the world, although the present one, from 1709, is a third smaller than the first.",
    see: ['The Great Buddha, whose open hand is bigger than a person', 'Two fierce wooden guardians, over 8 metres tall, in the great south gate', 'A pillar with a hole as big as the Buddha\'s nostril. People who squeeze through are said to reach enlightenment in their next life'],
    tip: 'Deer wait along the path to the temple. Keep tickets, maps and snacks inside your bag.',
  },
  'Nara Park and Tōdai-ji': {
    text: "Nara was the capital of Japan before Kyoto. More than 1,000 wild deer live freely in its park and are seen as messengers of the gods. A short walk away is Tōdai-ji, built by an emperor in the 700s. Its bronze Buddha was completed in 752 and sits in one of the largest wooden buildings in the world.",
    see: ['Deer that bow for a cracker', 'The Great Buddha, whose open hand is bigger than a person', 'Two fierce wooden guardians, over 8 metres tall, in the great south gate'],
    tip: 'Keep tickets, maps and snacks inside your bag. The deer eat paper too.',
  },
  'Leave Nara': { text: "This is a good time to rest. The road back is often busy in the evening." },
  'Kasuga Taisha': {
    text: "Kasuga Taisha was founded in 768 to protect the city of Nara, and for centuries it was the family shrine of the powerful Fujiwara. It is famous for about 3,000 lanterns, given by people who came to pray. Stone ones covered in moss line the forest path, and bronze ones hang from the red halls.",
    see: ['Rows of stone lanterns between tall trees', 'Bronze lanterns along the red corridors', 'Wisteria flowers in late April and early May'],
    tip: 'All the lanterns are lit on only a few nights a year, in early February and mid August. A small dark room in the shrine shows how they look when lit.',
  },
  'Lunch in Naramachi': { text: "Naramachi is an old part of town with narrow lanes and wooden merchant houses, on land that once belonged to Gangō-ji temple. Many houses are now cafés and craft shops. Look for the small red cloth monkeys that hang outside the doors. They are said to take bad luck away from the family." },

  // Hiroshima and Miyajima
  'Peace Memorial Park': {
    text: "On 6 August 1945, the first atomic bomb used in war exploded almost directly above this place. The city's busiest quarter was gone in a moment. Today it is a quiet, green park between two rivers. The Atomic Bomb Dome is kept just as it was after the blast, as a World Heritage site and a call for peace.",
    see: ['The Atomic Bomb Dome', "The Children's Peace Monument, with paper cranes sent from all over the world for Sadako, a girl who died of radiation illness", 'The stone arch that lines up with the flame and the dome', 'The flame, which will burn until there are no nuclear weapons left'],
    tip: 'You can fold a paper crane before you come and leave it at the children\'s monument.',
  },
  'Peace Memorial Museum': { text: "The museum tells the story of the people of Hiroshima through their own things: a child's tricycle, a watch that stopped at 8:15, clothes and photos. There is English text, and you can rent an audio guide.", tip: 'Some rooms are very sad, so parents may prefer to wait in the park with young children. The museum is closed on 30 and 31 December and for three days in the middle of February.' },
  'hiroshima-miyajima-day-tour/Lunch': { text: "In Hiroshima, okonomiyaki is built in layers instead of mixed: a thin pancake, a pile of cabbage, noodles and egg, with sauce on top. The cook makes it on the iron plate in front of you. We ask for it without pork, seafood and fish flakes, and without egg if you tell us." },
  'Travel to Miyajima': { text: "The ferry is part of the fun. As it comes close to the island, the great red gate comes into view across the water, so keep your camera ready." },
  'Miyajima': {
    text: "Miyajima means shrine island. The whole island was once so holy that Itsukushima Shrine was built over the sea, so that people did not have to stand on sacred ground. The lord Taira no Kiyomori built it in this grand form in 1168, and the great gate you see today is from 1875. At high tide they seem to float, and at low tide you can walk out to the gate.",
    see: ['The great gate, almost 17 metres tall, which stands by its own weight', 'The red wooden corridors over the water', 'Wild deer on the shore', 'Momiji manjū, small cakes shaped like a maple leaf, on the shopping street'],
    tip: 'The tide is different every day. Ask your guide for the best time to go to the gate.',
  },
  'Return to Hiroshima Station': { text: "You take the ferry and return to Hiroshima Station. The Shinkansen to Osaka takes about an hour and a half, and you can buy a snack box at the station for the ride." },

  // Himeji and Kobe
  'Himeji Castle': {
    text: "Himeji is Japan's finest castle that still stands in its original form. It was never destroyed by war, fire or earthquake. The white plaster walls gave it the name White Heron Castle. The path to the top twists through many gates and turns, made to confuse an attacker. It has been a World Heritage site since 1993.",
    see: ['The white main tower, seen from the front square', 'About 1,000 small holes in the walls, made for shooting at attackers', 'The view over the city from the top floor', 'Cherry blossom around the front lawn in early April'],
    tip: 'The wooden stairs inside are steep and narrow. Guests who prefer not to climb can enjoy the grounds. The castle is closed on 29 and 30 December.',
  },
  'Kōko-en gardens': {
    text: "Kōko-en was opened in 1992 on the land where the lord's samurai once lived. Nine separate gardens lie behind earth walls and gates, each with its own style. They are made in the garden styles of the Edo period, so the place feels much older than it is.",
    see: ['The garden of the lord, with a pond, a waterfall and large colourful carp', 'The bamboo garden and the tea garden', 'Red leaves in autumn'],
    tip: 'There is a tea house where you can try matcha with a sweet. The garden is closed on 29 and 30 December.',
  },
  'himeji-kobe-day-tour/Lunch': { text: "You eat near the castle and then rest on the drive along the coast to Kobe. Tell us in advance if you eat vegetarian or Jain food, and we plan a place that can cook it." },
  'Kobe Harborland': {
    text: "Kobe opened its port to the world in 1868 and became one of Japan's most international cities. Indian traders have lived here for generations. The waterfront is wide and flat, with shops and cafés on one side and ships on the other.",
    see: ['The red Port Tower, 108 metres tall and shaped like a Japanese hand drum', 'The big white BE KOBE letters in Meriken Park', 'A small memorial that keeps a broken piece of the harbour from the 1995 earthquake'],
    tip: 'There is often a queue at the BE KOBE letters. Photos from the side are quicker and show the harbour too.',
  },
  'Nankinmachi': {
    text: "Nankinmachi is one of Japan's three famous Chinatowns, along with Yokohama and Nagasaki. Chinese traders settled here when the port opened. It is small, with streets that meet at a square, and more than a hundred restaurants and shops.",
    see: ['The pavilion in the middle square, with the twelve animals of the Chinese zodiac', 'The three decorated gates, and a pair of stone lions at the north entrance', 'Steamed buns, sesame balls and other hot snacks'],
    tip: 'Even sweet buns can be made with lard. If you do not eat meat, your guide asks for you.',
  },
};

export const stopDetail = (slug, stop) => STOPS[`${slug}/${stop}`] ?? STOPS[stop];
// For the check that every text is used by a tour.
export const STOP_KEYS = Object.keys(STOPS);
