/* ══════════════════════════════════════════════════════════
   ✨ WHAT'S YOUR AESTHETIC? ✨  —  vanilla js, zero deps
   ══════════════════════════════════════════════════════════ */
'use strict';

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];

/* ══════════ 1. AESTHETICS ══════════ */
const A = {
  coquette: {
    emoji: '🎀', name: 'Coquette',
    tagline: 'You romanticize everything.',
    desc: "Your Pinterest boards are probably full of ribbons, flowers, vintage mirrors, and cute cafés. You'd definitely buy something because the packaging was pretty. You own more hair bows than you have hairstyles, and every mundane errand becomes a soft-focus montage in your head.",
    colors: ['#ffd9e8', '#ffb3cd', '#f78fb8', '#fff1f5', '#e0a3bd'],
    glow: 'rgba(255,150,195,.6)',
    vibe: 'Soft & flirty', city: 'Paris', playlist: 'ribbons & rosé', genre: 'Romantic drama',
    quote: 'She was made of ribbons, longing, and expensive perfume.',
    flower: '🌹', stickers: ['🎀', '💌', '🕯', '🫖', '💗', '🪞'],
    boardWords: ['soft girl era', 'je t\'aime'],
    boardQuotes: ['tie a bow on it and call it healing', 'romanticize the small things, always'],
    songs: [['Espresso', 'Sabrina Carpenter'], ['Bejeweled', 'Taylor Swift'], ['Cherry', 'Lana Del Rey'], ['Pretty Girl', 'Clairo'], ['Sweet Nothing', 'Taylor Swift'], ['Feather', 'Sabrina Carpenter']],
    room: { wall: '#ffe0ee', wall2: '#fff4f9', floor: '#e8d3c4', wood: '#e3bda6', accent: '#ffb7d3', accent2: '#f9d9e6', blanket: '#ffc2dd', glow: 'rgba(255,214,235,.95)', pattern: 'repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 3px,transparent 3px 26px)', plant: '🌷', plush: '🧸', posters: ['🌸', '🎀'], desk: ['🪞', '🕯'], trinket: '💐' }
  },
  clean: {
    emoji: '☁️', name: 'Clean Girl',
    tagline: 'Slicked back bun. Zero problems (visibly).',
    desc: "Neutral tones, gold hoops, an unreasonable amount of skincare, and a water bottle that costs more than dinner. Your camera roll is 40% mirror selfies in beige and 60% sunsets you didn't edit because the lighting was already perfect. You are aggressively 'that girl' and honestly, it's working.",
    colors: ['#f6f1ea', '#e6dbcd', '#cbb9a4', '#fffdf9', '#b9a692'],
    glow: 'rgba(230,215,195,.65)',
    vibe: 'Effortless & put together', city: 'Copenhagen', playlist: 'my 6am routine', genre: 'Slow-burn romance',
    quote: 'Discipline is just self-care with better lighting.',
    flower: '🤍', stickers: ['🥛', '🧖‍♀️', '💍', '🍵', '🕶', '🪞'],
    boardWords: ['that girl', 'clean & quiet'],
    boardQuotes: ['glazed donut skin, unbothered mind', 'romanticize your routine, not your chaos'],
    songs: [['Snooze', 'SZA'], ['Coffee', 'beabadoobee'], ['Adore You', 'Harry Styles'], ['Sofia', 'Clairo'], ['Sunset Lover', 'Petit Biscuit'], ['Good Days', 'SZA']],
    room: { wall: '#efe7dc', wall2: '#faf5ee', floor: '#e0cfbb', wood: '#cbb298', accent: '#dcc9b2', accent2: '#efe3d3', blanket: '#f3ece2', glow: 'rgba(255,240,215,.95)', pattern: 'none', plant: '🪴', plush: '🕯', posters: ['🤍', '🌾'], desk: ['💻', '🧴'], trinket: '🧺' }
  },
  dark: {
    emoji: '🖤', name: 'Dark Academia',
    tagline: 'You have opinions about a poet who died in 1821.',
    desc: "Tweed, candlelight, libraries that smell like dust and secrets. You annotate books in pen because you're bold like that, romanticize rainy Tuesdays, and consider a 3am existential crisis a personality trait. Somewhere, a cello is playing and it's for you.",
    colors: ['#2b2119', '#4d3b2c', '#7d6a52', '#c9b79c', '#171210'],
    glow: 'rgba(200,170,120,.5)',
    vibe: 'Mysterious & intense', city: 'Oxford', playlist: 'studying at 2am', genre: 'Psychological thriller',
    quote: 'She had a storm in her and a library to survive it.',
    flower: '🥀', stickers: ['📚', '🕯', '🗝', '☕️', '✒️', '🦢'],
    boardWords: ['carpe noctem', 'the classics'],
    boardQuotes: ['I am half agony, half library card', 'grief is love with nowhere to go'],
    songs: [['Ultraviolence', 'Lana Del Rey'], ['Nocturne Op. 9 No. 2', 'Chopin'], ['The Night We Met', 'Lord Huron'], ['my tears ricochet', 'Taylor Swift'], ['Where Is My Mind?', 'Pixies'], ['Salvatore', 'Lana Del Rey']],
    room: { wall: '#3a2c22', wall2: '#4a3a2c', floor: '#4a352a', wood: '#5b4130', accent: '#8f6f4e', accent2: '#c9b79c', blanket: '#6b4f3a', glow: 'rgba(255,206,130,.9)', pattern: 'repeating-linear-gradient(90deg,rgba(255,255,255,.08) 0 2px,transparent 2px 30px)', plant: '🪴', plush: '🦉', posters: ['🗿', '📜'], desk: ['📖', '🕯'], trinket: '⏳' }
  },
  cottage: {
    emoji: '🌷', name: 'Cottagecore',
    tagline: 'You would leave everything for a cottage and three hens.',
    desc: "Bread you baked, flowers you pressed, a cardigan with a hole you refuse to fix. You want linen dresses, morning fog, and a kitchen that always smells like something warm. Capitalism could not find you in a meadow and that's the point.",
    colors: ['#dbe8c6', '#f6f0dc', '#c3d6a4', '#f3c9d6', '#9fb884'],
    glow: 'rgba(230,240,190,.7)',
    vibe: 'Warm & wholesome', city: 'The Cotswolds', playlist: 'meadow walk', genre: 'Period romance',
    quote: 'Grow where you are planted, preferably near a bakery.',
    flower: '🌻', stickers: ['🍄', '🧺', '🐝', '🥖', '🕊', '🌿'],
    boardWords: ['slow living', 'home baked'],
    boardQuotes: ['a jar of wildflowers fixes most things', 'be soft, like bread, and just as necessary'],
    songs: [['betty', 'Taylor Swift'], ['Dandelions', 'Ruth B.'], ['Landslide', 'Fleetwood Mac'], ['Sweet Creature', 'Harry Styles'], ['cardigan', 'Taylor Swift'], ['Home', 'Edward Sharpe']],
    room: { wall: '#e6efd6', wall2: '#f6f7e6', floor: '#d8c09c', wood: '#c6a179', accent: '#c3d6a4', accent2: '#f3c9d6', blanket: '#e8d9a8', glow: 'rgba(255,246,200,.95)', pattern: 'radial-gradient(circle at 20% 30%,rgba(255,255,255,.7) 2px,transparent 3px),radial-gradient(circle at 70% 70%,rgba(255,255,255,.7) 2px,transparent 3px)', plant: '🌿', plush: '🐰', posters: ['🍄', '🌼'], desk: ['🫖', '🧺'], trinket: '🍯' }
  },
  y2k: {
    emoji: '✨', name: 'Y2K',
    tagline: 'Low rise, high standards.',
    desc: "Butterfly clips, glitter gel pens, a flip phone you don't need but deserve. You believe everything is better with chrome, rhinestones, or a lens flare. Your camera roll has 14 versions of the same mirror selfie and every single one is going on the internet.",
    colors: ['#c9b6ff', '#a0e8ff', '#ff9ad5', '#f2f0ff', '#7fd8ff'],
    glow: 'rgba(180,200,255,.7)',
    vibe: 'Loud & sparkly', city: 'Tokyo', playlist: 'cyber princess', genre: 'Teen comedy',
    quote: 'If it doesn\'t sparkle, I\'m not interested.',
    flower: '🦋', stickers: ['💿', '📼', '🛼', '📱', '💎', '🪩'],
    boardWords: ['cyber baby', 'bling era'],
    boardQuotes: ['born to sparkle, forced to be normal', 'my aura has a screensaver'],
    songs: [['Toxic', 'Britney Spears'], ['Say My Name', "Destiny's Child"], ['Since U Been Gone', 'Kelly Clarkson'], ['Hollaback Girl', 'Gwen Stefani'], ['Crazy In Love', 'Beyoncé'], ['Genie in a Bottle', 'Christina Aguilera']],
    room: { wall: '#dcd2ff', wall2: '#eef0ff', floor: '#c7c2e8', wood: '#b9a8e8', accent: '#ff9ad5', accent2: '#a0e8ff', blanket: '#b7c8ff', glow: 'rgba(190,225,255,.95)', pattern: 'repeating-linear-gradient(45deg,rgba(255,255,255,.5) 0 6px,transparent 6px 18px)', plant: '🪩', plush: '🦋', posters: ['🪩', '💿'], desk: ['💻', '📼'], trinket: '📱' }
  },
  coastal: {
    emoji: '🌊', name: 'Coastal Girl',
    tagline: 'Salt in your hair, serotonin in your veins.',
    desc: "Linen shirts, sun-warmed skin, and a permanent squint from good weather. You take pictures of the horizon like it's a personality. Every problem you have would be solved by one (1) swim, and you're not wrong about that.",
    colors: ['#cfeaf5', '#a8d8ea', '#f3ede1', '#6fc0dd', '#e9f6fb'],
    glow: 'rgba(160,215,240,.7)',
    vibe: 'Breezy & sun-soaked', city: 'Santorini', playlist: 'salt water sundays', genre: 'Feel-good adventure',
    quote: 'The ocean took my worries and gave me freckles.',
    flower: '🐚', stickers: ['🐚', '⛵️', '🍋', '🌤', '🧿', '🐬'],
    boardWords: ['salt & sun', 'blue hour'],
    boardQuotes: ['every summer has a story and this one is mine', 'wash it off in the sea'],
    songs: [['Sailor Song', 'Gigi Perez'], ['Ocean Eyes', 'Billie Eilish'], ['Riptide', 'Vance Joy'], ['Island In The Sun', 'Weezer'], ['Banana Pancakes', 'Jack Johnson'], ['Cruel Summer', 'Taylor Swift']],
    room: { wall: '#dff0f8', wall2: '#f4fbff', floor: '#e6d9c4', wood: '#d9c3a2', accent: '#a8d8ea', accent2: '#f0e5d2', blanket: '#bfe3f0', glow: 'rgba(255,248,220,.95)', pattern: 'repeating-linear-gradient(90deg,rgba(255,255,255,.6) 0 8px,transparent 8px 20px)', plant: '🌴', plush: '🐚', posters: ['🌊', '⛵️'], desk: ['🐚', '🕯'], trinket: '🧿' }
  },
  straw: {
    emoji: '🍓', name: 'Strawberry Girl',
    tagline: 'Sweet, slightly chaotic, smells like fruit.',
    desc: "Gingham, jam jars, cheeks pink from absolutely no reason. You call people 'bestie' unironically and put a strawberry sticker on everything you own. Being cute is a lifestyle, a religion, and arguably a full-time job.",
    colors: ['#ffd6de', '#ff9fb0', '#e64f6a', '#fff4f0', '#f7c8a0'],
    glow: 'rgba(255,150,170,.6)',
    vibe: 'Sweet & bubbly', city: 'Seoul', playlist: 'strawberry milk', genre: 'Rom-com',
    quote: 'Life is short, wear the strawberry dress.',
    flower: '🌸', stickers: ['🍓', '🧁', '🥛', '🍒', '🩰', '🌸'],
    boardWords: ['berry sweet', 'sugar rush'],
    boardQuotes: ['made of sugar and mild delusion', 'you are the moment, bestie'],
    songs: [['Strawberry Blond', 'Mitski'], ['Sugar, Sugar', 'The Archies'], ['Strawberries & Cigarettes', 'Troye Sivan'], ['Watermelon Sugar', 'Harry Styles'], ['Honey', 'Kehlani'], ['Cherry', 'Harry Styles']],
    room: { wall: '#ffe6ea', wall2: '#fff5f2', floor: '#f0d6c2', wood: '#e8b79c', accent: '#ff9fb0', accent2: '#f7c8a0', blanket: '#ffb3c0', glow: 'rgba(255,225,215,.95)', pattern: 'repeating-linear-gradient(45deg,rgba(255,255,255,.55) 0 5px,transparent 5px 14px)', plant: '🍓', plush: '🐻', posters: ['🍓', '🧁'], desk: ['🥛', '🍒'], trinket: '🍰' }
  },
  barbie: {
    emoji: '🩷', name: 'Barbiecore',
    tagline: 'Pink is not a color, it is a commitment.',
    desc: "Hot pink from head to floor, and yes, the phone case matches. You walk into rooms like there's a soundtrack. Your idea of 'toning it down' is fewer sequins, not zero sequins. Everything is a photoshoot and everyone else is background.",
    colors: ['#ff5fa2', '#ff96c8', '#ffd1e6', '#ff2d87', '#fff0f7'],
    glow: 'rgba(255,95,162,.6)',
    vibe: 'Bold & unapologetic', city: 'Los Angeles', playlist: 'pink drive playlist', genre: 'Glam musical',
    quote: 'I am not extra, everyone else is under-dressed.',
    flower: '🌺', stickers: ['💄', '👛', '🕶', '💅', '🚗', '💗'],
    boardWords: ['think pink', 'hot girl hq'],
    boardQuotes: ['confidence is my base layer', 'life in plastic, it\'s fantastic'],
    songs: [['Barbie Girl', 'Aqua'], ['Dance The Night', 'Dua Lipa'], ['Pink Pony Club', 'Chappell Roan'], ['Barbie World', 'Nicki Minaj & Ice Spice'], ['Levitating', 'Dua Lipa'], ['About Damn Time', 'Lizzo']],
    room: { wall: '#ffc6de', wall2: '#ffe3ef', floor: '#f5c2d8', wood: '#ff96c8', accent: '#ff5fa2', accent2: '#ffd1e6', blanket: '#ff77b0', glow: 'rgba(255,190,225,.95)', pattern: 'repeating-linear-gradient(90deg,rgba(255,255,255,.6) 0 10px,transparent 10px 24px)', plant: '🌺', plush: '💗', posters: ['💄', '🚗'], desk: ['💅', '🕶'], trinket: '👛' }
  },
  soft: {
    emoji: '🌙', name: 'Soft Girl',
    tagline: 'Lo-fi heart, 3am thoughts, blanket permanently attached.',
    desc: "Pastel hoodies, fairy lights, and a playlist that makes doing nothing feel cinematic. You feel things loudly and quietly at the same time. Your love language is sending someone a song at midnight with no context.",
    colors: ['#e7dcff', '#ffd9ef', '#cfe3ff', '#f7f2ff', '#b9a8ee'],
    glow: 'rgba(200,180,255,.6)',
    vibe: 'Dreamy & gentle', city: 'Kyoto', playlist: 'sleepy but emotional', genre: 'Coming-of-age',
    quote: 'Feeling everything is a full time job and I am employee of the month.',
    flower: '☁️', stickers: ['🌙', '⭐️', '🫧', '🎧', '🛌', '💤'],
    boardWords: ['soft hours', '3am thoughts'],
    boardQuotes: ['soft, but not fragile', 'the moon is my emotional support object'],
    songs: [['Saturn', 'SZA'], ['Birds of a Feather', 'Billie Eilish'], ['Close To You', 'Gracie Abrams'], ['Blue', 'yung kai'], ['Softcore', 'The Neighbourhood'], ['Falling Behind', 'Laufey']],
    room: { wall: '#e9e0ff', wall2: '#f7f2ff', floor: '#d9cfe8', wood: '#c8b7e0', accent: '#ffd9ef', accent2: '#cfe3ff', blanket: '#d8c8ff', glow: 'rgba(215,200,255,.95)', pattern: 'radial-gradient(circle at 30% 25%,rgba(255,255,255,.75) 2px,transparent 3px),radial-gradient(circle at 75% 60%,rgba(255,255,255,.6) 1.5px,transparent 3px)', plant: '🪴', plush: '🐻', posters: ['🌙', '⭐️'], desk: ['🎧', '💤'], trinket: '🫧' }
  },
  indie: {
    emoji: '🧸', name: 'Indie',
    tagline: 'You liked it before the algorithm did.',
    desc: "Thrifted everything, film camera, and a playlist nobody else has heard of (yet). Your room is a beautiful mess of posters, polaroids, and objects with sentimental value only you understand. Mainstream is fine, you're just… elsewhere.",
    colors: ['#f5e6c8', '#d9c2a3', '#b6c9a8', '#e3d1e8', '#8fa38a'],
    glow: 'rgba(230,210,170,.6)',
    vibe: 'Offbeat & nostalgic', city: 'Melbourne', playlist: 'you probably don\'t know it', genre: 'Indie film',
    quote: 'Not a phase, an entire discography.',
    flower: '🌾', stickers: ['📷', '🎸', '📻', '🛹', '🎞', '🧦'],
    boardWords: ['thrifted', 'shot on film'],
    boardQuotes: ['collect memories, and also weird mugs', 'nostalgic for a time I never lived in'],
    songs: [['Sweater Weather', 'The Neighbourhood'], ['Somewhere Only We Know', 'Keane'], ['Electric Feel', 'MGMT'], ['Do I Wanna Know?', 'Arctic Monkeys'], ['Cigarette Daydreams', 'Cage The Elephant'], ['Sunflower', 'Rex Orange County']],
    room: { wall: '#efe2c9', wall2: '#f8f0dd', floor: '#c9a884', wood: '#a8875f', accent: '#b6c9a8', accent2: '#e3d1e8', blanket: '#d9b98f', glow: 'rgba(255,235,190,.95)', pattern: 'repeating-linear-gradient(90deg,rgba(150,120,80,.12) 0 2px,transparent 2px 18px)', plant: '🪴', plush: '🧸', posters: ['🎞', '🎸'], desk: ['📻', '📷'], trinket: '🕹' }
  },
  y2000: {
    emoji: '💿', name: '2000s Pop',
    tagline: 'You would have owned an iPod and a matching case.',
    desc: "Bass drops, denim on denim, choreography you learned from a music video at 1am. You believe a good song fixes a bad day and you're statistically correct. Your energy is a stadium tour with confetti cannons.",
    colors: ['#d8c6ff', '#9ad3ff', '#ffd36e', '#ff8fd0', '#7f6bff'],
    glow: 'rgba(160,180,255,.65)',
    vibe: 'High energy & nostalgic', city: 'New York', playlist: 'ipod shuffle era', genre: 'Dance musical',
    quote: 'Turn it up, this is a moment.',
    flower: '🎧', stickers: ['💿', '📀', '🎤', '🕺', '📻', '🎶'],
    boardWords: ['track 03', 'volume: max'],
    boardQuotes: ['a good bassline is emotional support', 'the dance floor is my therapist'],
    songs: [['Billie Jean', 'Michael Jackson'], ['Umbrella', 'Rihanna'], ['Just Dance', 'Lady Gaga'], ['Beat It', 'Michael Jackson'], ['Hey Ya!', 'OutKast'], ['SOS', 'Rihanna']],
    room: { wall: '#ded2ff', wall2: '#f0ecff', floor: '#b9aee0', wood: '#8d7fd0', accent: '#ff8fd0', accent2: '#9ad3ff', blanket: '#a9b8ff', glow: 'rgba(200,190,255,.95)', pattern: 'repeating-linear-gradient(135deg,rgba(255,255,255,.45) 0 4px,transparent 4px 16px)', plant: '🪩', plush: '🎧', posters: ['🎤', '💿'], desk: ['📻', '📀'], trinket: '🕹' }
  },
  pop: {
    emoji: '🎤', name: 'Pop Princess',
    tagline: 'Every mirror is a stage and every stage is yours.',
    desc: "You know all the lyrics, all the eras, and exactly which bridge makes you cry. Concert tickets are a budget category. Your friends have accepted that a car ride with you is a scheduled performance and honestly? Front row seats.",
    colors: ['#ffd2e8', '#ffe08a', '#b7a6ff', '#ff8fc4', '#fff6d6'],
    glow: 'rgba(255,190,225,.65)',
    vibe: 'Main character & loud', city: 'Nashville', playlist: 'stadium in my bedroom', genre: 'Concert film',
    quote: 'I\'m not dramatic, I\'m a headliner.',
    flower: '💐', stickers: ['🎤', '🎟', '💫', '👑', '🪩', '💖'],
    boardWords: ['sold out', 'era: current'],
    boardQuotes: ['screaming lyrics is a form of prayer', 'front row of my own life'],
    songs: [['Die With A Smile', 'Lady Gaga & Bruno Mars'], ['Espresso', 'Sabrina Carpenter'], ['good 4 u', 'Olivia Rodrigo'], ['Cruel Summer', 'Taylor Swift'], ['Pink Pony Club', 'Chappell Roan'], ['Levitating', 'Dua Lipa']],
    room: { wall: '#ffe0ef', wall2: '#fff6e6', floor: '#e8cdb8', wood: '#e0b48f', accent: '#ff8fc4', accent2: '#ffe08a', blanket: '#ffc2dd', glow: 'rgba(255,225,170,.95)', pattern: 'repeating-linear-gradient(60deg,rgba(255,255,255,.5) 0 6px,transparent 6px 20px)', plant: '💐', plush: '🎤', posters: ['🎤', '🎟'], desk: ['🎧', '👑'], trinket: '🪩' }
  },
  online: {
    emoji: '📱', name: 'Chronically Online',
    tagline: 'You know every TikTok trend before it becomes cringe.',
    desc: "You speak fluent internet, your screen time report is a personal attack, and you've explained a meme to a parent this week. You were there for the sound before it blew up. Touch grass? You are the grass, and the grass is trending.",
    colors: ['#d9c2ff', '#8fe3ff', '#ff8fd0', '#f0f0ff', '#6b5bff'],
    glow: 'rgba(160,150,255,.7)',
    vibe: 'Unhinged & extremely online', city: 'The For You Page', playlist: 'sounds i saved at 3am', genre: 'Chaotic web series',
    quote: 'I have no thoughts, only sounds I saved.',
    flower: '🦠', stickers: ['📱', '💻', '🔋', '👾', '🛜', '⌨️'],
    boardWords: ['screen time: yes', 'terminally scrolling'],
    boardQuotes: ['i don\'t have a personality, i have a feed', 'unfortunately, i was raised by the internet'],
    songs: [['Apple', 'Charli xcx'], ['HOT TO GO!', 'Chappell Roan'], ['Von dutch', 'Charli xcx'], ['Nasty', 'Tinashe'], ['360', 'Charli xcx'], ['Espresso', 'Sabrina Carpenter']],
    room: { wall: '#d9d2ff', wall2: '#eeeaff', floor: '#b8b0e0', wood: '#7f6bff', accent: '#ff8fd0', accent2: '#8fe3ff', blanket: '#a89aff', glow: 'rgba(150,225,255,.95)', pattern: 'repeating-linear-gradient(0deg,rgba(255,255,255,.35) 0 2px,transparent 2px 8px)', plant: '👾', plush: '📱', posters: ['👾', '🛜'], desk: ['💻', '🔋'], trinket: '⌨️' },
    secret: true
  }
};

/* ══════════ 2. QUESTIONS ══════════ */
const Q = [
  {
    emoji: '🌈', q: 'Favorite color?', sub: "be honest, it's already all over your room",
    opts: [
      { l: 'Pink', e: '🩷', g: 'linear-gradient(140deg,#ffd6e8,#ff9ec9)', s: { coquette: 3, barbie: 3, straw: 3, soft: 1, pop: 1 } },
      { l: 'White', e: '🤍', g: 'linear-gradient(140deg,#ffffff,#efe7dc)', s: { clean: 3, coastal: 2, cottage: 1, soft: 1 } },
      { l: 'Black', e: '🖤', g: 'linear-gradient(140deg,#5c4a3d,#2b2119)', s: { dark: 3, indie: 2, y2k: 1, y2000: 1 } },
      { l: 'Blue', e: '💙', g: 'linear-gradient(140deg,#cfeaf5,#8fc9e8)', s: { coastal: 3, clean: 1, soft: 1, indie: 1 } },
      { l: 'Green', e: '💚', g: 'linear-gradient(140deg,#dbe8c6,#a8c48c)', s: { cottage: 3, indie: 2, dark: 1 } },
      { l: 'Purple', e: '💜', g: 'linear-gradient(140deg,#e0d4ff,#b9a8ee)', s: { y2k: 2, soft: 2, y2000: 2, pop: 1 } }
    ]
  },
  {
    emoji: '🎵', q: 'Pick a music artist', sub: 'this one says a LOT about you',
    opts: [
      { l: 'Taylor Swift', e: '💌', g: 'linear-gradient(140deg,#ffe3ef,#d9c8ff)', s: { coquette: 2, pop: 2, soft: 1, cottage: 1 } },
      { l: 'Sabrina Carpenter', e: '🎀', g: 'linear-gradient(140deg,#ffd9e8,#ffb3cd)', s: { coquette: 2, pop: 3, barbie: 1, straw: 1 } },
      { l: 'Gracie Abrams', e: '🌙', g: 'linear-gradient(140deg,#e7dcff,#cfe3ff)', s: { soft: 3, indie: 2, coquette: 1 } },
      { l: 'Lana Del Rey', e: '🥀', g: 'linear-gradient(140deg,#7d6a52,#2b2119)', s: { dark: 3, coquette: 2, indie: 1 } },
      { l: 'Olivia Rodrigo', e: '💜', g: 'linear-gradient(140deg,#d8c6ff,#9ad3ff)', s: { y2k: 2, indie: 2, pop: 2 } },
      { l: 'The Weeknd', e: '🌆', g: 'linear-gradient(140deg,#4a3a2c,#1a1410)', s: { dark: 3, y2k: 1, y2000: 1 } },
      { l: 'Michael Jackson', e: '🕺', g: 'linear-gradient(140deg,#9ad3ff,#7f6bff)', s: { y2000: 4, dark: 1 } },
      { l: 'Bruno Mars', e: '🎩', g: 'linear-gradient(140deg,#ffd36e,#ff8fd0)', s: { y2000: 3, pop: 2 } }
    ]
  },
  {
    emoji: '☕️', q: 'Dream drink', sub: 'the one you order to feel like a person',
    opts: [
      { l: 'Matcha', e: '🍵', g: 'linear-gradient(140deg,#dbe8c6,#a8c48c)', s: { clean: 3, cottage: 1, coastal: 1 } },
      { l: 'Iced Coffee', e: '🧋', g: 'linear-gradient(140deg,#e6d3c0,#a8815f)', s: { clean: 1, dark: 1, y2k: 1, pop: 1 } },
      { l: 'Bubble Tea', e: '🧋', g: 'linear-gradient(140deg,#e0d4ff,#a0e8ff)', s: { y2k: 3, straw: 2, soft: 1 } },
      { l: 'Pink Lemonade', e: '🍓', g: 'linear-gradient(140deg,#ffd6de,#ff9fb0)', s: { straw: 4, barbie: 2, coquette: 1 } },
      { l: 'Hot Chocolate', e: '🍫', g: 'linear-gradient(140deg,#c9a179,#6b4a33)', s: { cottage: 3, dark: 2, soft: 1 } },
      { l: 'Water', e: '💧', g: 'linear-gradient(140deg,#e9f6fb,#a8d8ea)', s: { clean: 2, coastal: 3 } }
    ]
  },
  {
    emoji: '🏖', q: 'Dream vacation', sub: 'money is fake, choose freely',
    opts: [
      { l: 'Paris', e: '🗼', g: 'linear-gradient(140deg,#ffe8f0,#e0c9d9)', s: { coquette: 3, dark: 1, clean: 1 } },
      { l: 'Tokyo', e: '🏮', g: 'linear-gradient(140deg,#ffb3cd,#9ad3ff)', s: { y2k: 3, indie: 1, y2000: 1 } },
      { l: 'Santorini', e: '🇬🇷', g: 'linear-gradient(140deg,#ffffff,#8fc9e8)', s: { coastal: 4, clean: 1 } },
      { l: 'Swiss Alps', e: '🏔', g: 'linear-gradient(140deg,#e8f2ff,#b6c9a8)', s: { cottage: 3, dark: 1 } },
      { l: 'New York', e: '🗽', g: 'linear-gradient(140deg,#8f8f9f,#3a2f42)', s: { dark: 2, y2000: 3, pop: 2 } },
      { l: 'Bali', e: '🌺', g: 'linear-gradient(140deg,#a8d8ea,#c3d6a4)', s: { coastal: 3, soft: 1 } }
    ]
  },
  {
    emoji: '📱', q: 'Your phone wallpaper', sub: "we're not judging (we are)",
    opts: [
      { l: 'Sunset', e: '🌅', g: 'linear-gradient(140deg,#ffd36e,#ff8fb0)', s: { soft: 2, coastal: 2, indie: 1 } },
      { l: 'Mirror selfie', e: '🤳', g: 'linear-gradient(140deg,#f2f0ff,#c9b6ff)', s: { y2k: 3, barbie: 3, clean: 1 } },
      { l: 'Flowers', e: '🌷', g: 'linear-gradient(140deg,#ffd9e8,#c3d6a4)', s: { cottage: 3, coquette: 2, straw: 2 } },
      { l: 'Favorite singer', e: '🎤', g: 'linear-gradient(140deg,#ffd2e8,#b7a6ff)', s: { pop: 4, y2000: 2 } },
      { l: 'Anime', e: '🌸', g: 'linear-gradient(140deg,#ffb3cd,#a0e8ff)', s: { indie: 2, y2k: 2, soft: 1 } },
      { l: 'Quote', e: '📜', g: 'linear-gradient(140deg,#c9b79c,#4d3b2c)', s: { dark: 3, indie: 1 } },
      { l: 'Pets', e: '🐈', g: 'linear-gradient(140deg,#f7c8a0,#ffd6de)', s: { straw: 3, cottage: 2, soft: 1 } }
    ]
  },
  {
    emoji: '👜', q: 'Pick a bag', sub: 'what are you carrying your whole life in?',
    opts: [
      { l: 'Tote', e: '🧺', g: 'linear-gradient(140deg,#f5e6c8,#c3d6a4)', s: { cottage: 2, indie: 2, dark: 1 } },
      { l: 'Mini handbag', e: '👛', g: 'linear-gradient(140deg,#ffd9e8,#f78fb8)', s: { coquette: 3, barbie: 2, straw: 1 } },
      { l: 'Backpack', e: '🎒', g: 'linear-gradient(140deg,#b6c9a8,#5c4a3d)', s: { indie: 2, y2k: 1, dark: 1 } },
      { l: 'Designer purse', e: '👝', g: 'linear-gradient(140deg,#ff96c8,#ff2d87)', s: { barbie: 3, clean: 1, pop: 2 } },
      { l: 'Crossbody', e: '👜', g: 'linear-gradient(140deg,#e6dbcd,#a8d8ea)', s: { clean: 2, coastal: 2, soft: 1 } }
    ]
  },
  {
    emoji: '🛍', q: 'Favorite shopping store', sub: 'where the paycheck disappears',
    opts: [
      { l: 'Sephora', e: '💄', g: 'linear-gradient(140deg,#ffd1e6,#ff5fa2)', s: { clean: 2, barbie: 3, pop: 1 } },
      { l: 'Zara', e: '🖤', g: 'linear-gradient(140deg,#efe7dc,#2b2119)', s: { clean: 2, coquette: 2, dark: 1 } },
      { l: 'H&M', e: '👗', g: 'linear-gradient(140deg,#ffd9ef,#c9b6ff)', s: { y2k: 2, barbie: 2, straw: 1, pop: 1 } },
      { l: 'Uniqlo', e: '🧦', g: 'linear-gradient(140deg,#ffffff,#cfe3ff)', s: { clean: 3, coastal: 1, indie: 1 } },
      { l: 'Nike', e: '👟', g: 'linear-gradient(140deg,#9ad3ff,#7f6bff)', s: { y2000: 3, y2k: 1 } },
      { l: 'Thrift Shop', e: '🧥', g: 'linear-gradient(140deg,#d9c2a3,#8fa38a)', s: { indie: 3, cottage: 2, dark: 1 } }
    ]
  },
  {
    emoji: '🎬', q: 'Weekend activity', sub: 'saturday, 2pm, no plans. go.',
    opts: [
      { l: 'Shopping', e: '🛒', g: 'linear-gradient(140deg,#ffd1e6,#ff5fa2)', s: { barbie: 3, y2k: 1, straw: 1, pop: 1 } },
      { l: 'Reading', e: '📚', g: 'linear-gradient(140deg,#c9b79c,#4d3b2c)', s: { dark: 3, cottage: 2 } },
      { l: 'Watching Netflix', e: '📺', g: 'linear-gradient(140deg,#e7dcff,#cfe3ff)', s: { soft: 3, straw: 1 } },
      { l: 'Sleeping', e: '😴', g: 'linear-gradient(140deg,#e0d4ff,#b9a8ee)', s: { soft: 3, straw: 2 } },
      { l: 'Concert', e: '🎟', g: 'linear-gradient(140deg,#ffe08a,#ff8fc4)', s: { pop: 4, y2000: 2 } },
      { l: 'Cafe hopping', e: '☕️', g: 'linear-gradient(140deg,#f6f0dc,#e0c3a8)', s: { coquette: 2, clean: 1, indie: 1, straw: 1 } },
      { l: 'Gaming', e: '🎮', g: 'linear-gradient(140deg,#a0e8ff,#7f6bff)', s: { indie: 3, y2k: 2 } }
    ]
  },
  {
    emoji: '✨', q: 'Favorite emoji', sub: 'the one you overuse. we know.',
    opts: [
      { l: '🎀', e: '🎀', g: 'linear-gradient(140deg,#ffd9e8,#f78fb8)', s: { coquette: 4, straw: 1 } },
      { l: '🌷', e: '🌷', g: 'linear-gradient(140deg,#f3c9d6,#c3d6a4)', s: { cottage: 3, straw: 2 } },
      { l: '🖤', e: '🖤', g: 'linear-gradient(140deg,#4d3b2c,#171210)', s: { dark: 4 } },
      { l: '✨', e: '✨', g: 'linear-gradient(140deg,#fff6d6,#c9b6ff)', s: { y2k: 3, pop: 2 } },
      { l: '☁️', e: '☁️', g: 'linear-gradient(140deg,#ffffff,#cfe3ff)', s: { clean: 3, soft: 2 } },
      { l: '🌙', e: '🌙', g: 'linear-gradient(140deg,#e0d4ff,#9a8ade)', s: { soft: 4 } },
      { l: '🦋', e: '🦋', g: 'linear-gradient(140deg,#a0e8ff,#c9b6ff)', s: { coastal: 3, y2k: 2, indie: 1 } }
    ]
  }
];

/* ══════════ 3. STATE ══════════ */
const state = { i: 0, answers: [], scores: {}, result: null, aura: 0, secret: false, titleClicks: 0 };
Object.keys(A).forEach(k => state.scores[k] = 0);

/* ══════════ 4. SCREEN ROUTER ══════════ */
let currentScreen = 'screen-load';
function showScreen(id) {
  const from = $('#' + currentScreen), to = $('#' + id);
  if (!to || id === currentScreen) return;
  from.classList.add('leaving');
  setTimeout(() => {
    from.classList.remove('active', 'leaving');
    to.classList.add('active');
    currentScreen = id;
    window.scrollTo(0, 0);
  }, 400);
}

/* ══════════ 5. TOAST ══════════ */
let toastTimer;
function toast(msg, ms = 2600) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

/* ══════════ 6. CURSOR + SPARKLE TRAIL ══════════ */
(function cursor() {
  if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const dot = $('#cursorDot'), ring = $('#cursorRing');
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, last = 0;
  const sparks = ['✨', '💫', '⭐️', '🩷', '🤍', '🦋'];

  document.addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    document.body.classList.add('cursor-on');
    const now = performance.now();
    if (now - last > 55) {
      last = now;
      const s = document.createElement('span');
      s.className = 'trail';
      s.textContent = pick(sparks);
      s.style.left = (x + rand(-8, 8)) + 'px';
      s.style.top = (y + rand(-8, 8)) + 'px';
      s.style.fontSize = rand(9, 17) + 'px';
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 820);
    }
  });
  document.addEventListener('mouseleave', () => document.body.classList.remove('cursor-on'));
  document.addEventListener('mouseover', e => {
    const hot = e.target.closest('button,.opt,.chip,.tile,.track,a,.sw,.pers');
    document.body.classList.toggle('cursor-hot', !!hot);
  });
  (function loop() {
    rx += (x - rx) * .18; ry += (y - ry) * .18;
    dot.style.transform = `translate(${x - 4}px,${y - 4}px)`;
    ring.style.transform = `translate(${rx - 17}px,${ry - 17}px)`;
    requestAnimationFrame(loop);
  })();
})();

/* ══════════ 7. FLOATING HEARTS / STARS / BUTTERFLIES ══════════ */
(function floaties() {
  const pool = ['💗', '🩷', '✨', '⭐️', '🦋', '🤍', '🌸', '💫', '🎀'];
  const host = $('#floaties');
  setInterval(() => {
    if (document.hidden || host.children.length > 26) return;
    const f = document.createElement('span');
    f.className = 'floatie';
    f.textContent = pick(pool);
    f.style.left = rand(0, 100) + '%';
    f.style.fontSize = rand(13, 30) + 'px';
    f.style.animationDuration = rand(11, 20) + 's';
    f.style.setProperty('--rot', rand(-260, 260) + 'deg');
    host.appendChild(f);
    setTimeout(() => f.remove(), 21000);
  }, 850);
})();

/* ══════════ 8. PARALLAX ══════════ */
(function parallax() {
  const blobs = $$('.blob');
  let tx = 0, ty = 0;
  addEventListener('mousemove', e => {
    tx = (e.clientX / innerWidth - .5) * 2;
    ty = (e.clientY / innerHeight - .5) * 2;
    blobs.forEach(b => {
      const d = +b.dataset.depth;
      b.style.transform = `translate(${tx * d}px,${ty * d}px)`;
    });
  });
  addEventListener('scroll', () => {
    const s = scrollY;
    blobs.forEach((b, i) => { b.style.marginTop = (-s * (0.03 + i * 0.012)) + 'px'; });
  }, { passive: true });
})();

/* ══════════ 9. HOVER TILT ══════════ */
function bindTilt(el) {
  if (el.dataset.tilted) return;
  el.dataset.tilted = '1';
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - .5;
    const py = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(900px) rotateX(${-py * 5}deg) rotateY(${px * 5}deg) translateY(-4px)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
}
$$('.tilt').forEach(bindTilt);

/* ══════════ 10. LOADING SCREEN ══════════ */
const LOAD_LINES = [
  'Reading your Pinterest board...',
  'Checking your Spotify playlist...',
  'Analyzing your camera roll...',
  'Finding your vibe...',
  'Consulting the aesthetic gods...'
];
(function runLoader() {
  const txt = $('#loaderText'), fill = $('#loaderFill');
  let i = 0;
  fill.style.width = '8%';
  const tick = setInterval(() => {
    i++;
    if (i >= LOAD_LINES.length) {
      clearInterval(tick);
      fill.style.width = '100%';
      setTimeout(() => showScreen('screen-intro'), 700);
      return;
    }
    txt.textContent = LOAD_LINES[i];
    txt.style.animation = 'none'; void txt.offsetWidth; txt.style.animation = '';
    fill.style.width = (8 + (i / LOAD_LINES.length) * 92) + '%';
  }, 1050);
})();

/* ══════════ 11. QUIZ ══════════ */
function renderDots() {
  const d = $('#dots');
  d.innerHTML = '';
  Q.forEach((_, i) => {
    const s = document.createElement('span');
    s.className = 'dot' + (i < state.i ? ' done' : i === state.i ? ' now' : '');
    d.appendChild(s);
  });
}

function renderQuestion() {
  const q = Q[state.i];
  const body = $('#qBody');
  body.classList.remove('out');
  $('#qEmoji').textContent = q.emoji;
  $('#qEmojiMini').textContent = q.emoji;
  $('#qTitle').textContent = q.q;
  $('#qSub').textContent = q.sub;
  $('#qCounter').textContent = `Question ${state.i + 1} of ${Q.length}`;
  $('#backBtn').disabled = state.i === 0;

  const pct = (state.i / Q.length) * 100;
  $('#progressFill').style.width = pct + '%';
  $('#progressHeart').style.left = pct + '%';

  const box = $('#options');
  box.innerHTML = '';
  q.opts.forEach((o, idx) => {
    const b = document.createElement('button');
    b.className = 'opt';
    b.style.setProperty('--opt-grad', o.g);
    b.style.setProperty('--tw', (idx % 2 ? 1.4 : -1.4) + 'deg');
    b.style.animationDelay = (idx * 55) + 'ms';
    b.innerHTML = `<span class="opt-emoji">${o.e}</span><span class="opt-label">${o.l}</span>`;
    if (state.answers[state.i] && state.answers[state.i].l === o.l) b.classList.add('picked');
    b.addEventListener('click', () => choose(o, b));
    box.appendChild(b);
  });
  renderDots();
  body.style.animation = 'none'; void body.offsetWidth;
  body.style.animation = 'qIn .55s var(--ease) both';
}

function choose(opt, btn) {
  if (btn.dataset.lock) return;
  btn.dataset.lock = '1';
  $$('.opt').forEach(o => o.classList.remove('picked'));
  btn.classList.add('picked');
  burstAt(btn);
  state.answers[state.i] = opt;
  setTimeout(() => {
    $('#qBody').classList.add('out');
    setTimeout(() => {
      if (state.i < Q.length - 1) { state.i++; renderQuestion(); }
      else finishQuiz();
    }, 300);
  }, 340);
}

$('#backBtn').addEventListener('click', () => {
  if (state.i === 0) return;
  $('#qBody').classList.add('out');
  setTimeout(() => { state.i--; renderQuestion(); }, 280);
});

$('#startBtn').addEventListener('click', () => {
  showScreen('screen-quiz');
  state.i = 0;
  renderQuestion();
});

/* mini sparkle burst on an element */
function burstAt(el) {
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 10; i++) {
    const s = document.createElement('span');
    s.className = 'trail';
    s.textContent = pick(['✨', '💗', '⭐️', '🦋', '💫']);
    s.style.left = (r.left + r.width / 2 + rand(-r.width / 2, r.width / 2)) + 'px';
    s.style.top = (r.top + r.height / 2 + rand(-14, 14)) + 'px';
    s.style.fontSize = rand(11, 22) + 'px';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 820);
  }
}

/* ══════════ 12. SCORING ══════════ */
const CALC_LINES = ['Cross-referencing your camera roll…', 'Measuring delusion levels…', 'Consulting the aesthetic gods…', 'Rendering your mood board…'];

function finishQuiz() {
  Object.keys(state.scores).forEach(k => state.scores[k] = 0);
  state.answers.forEach(a => {
    for (const k in a.s) state.scores[k] += a.s[k];
  });

  const ranked = Object.entries(state.scores)
    .filter(([k]) => !A[k].secret)
    .sort((a, b) => b[1] - a[1] || (hashAnswers() % 7) - 3);
  state.result = state.secret ? 'online' : ranked[0][0];
  state.ranked = ranked;
  state.aura = computeAura();

  showScreen('screen-calc');
  let ci = 0;
  const ct = $('#calcText');
  ct.textContent = CALC_LINES[0];
  const t = setInterval(() => {
    ci++;
    if (ci >= CALC_LINES.length) { clearInterval(t); return; }
    ct.textContent = CALC_LINES[ci];
    ct.style.animation = 'none'; void ct.offsetWidth; ct.style.animation = '';
  }, 620);
  setTimeout(() => { renderResult(); showScreen('screen-result'); }, 2600);
}

function hashAnswers() {
  const s = state.answers.map(a => a && a.l).join('|') + '::aesthetic';
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 999983;
  return h;
}

function computeAura() {
  const h = hashAnswers();
  if (h % 9 === 0) return -(80 + (h % 620));           // rare cursed aura
  return 1200 + (h % 8800);
}
const fmt = n => (n < 0 ? '-' : '+') + Math.abs(n).toLocaleString('en-US');

function auraLabel(v) {
  if (v < 0) return 'you texted him back. we all saw it. 💀';
  if (v >= 8000) return 'certified main character energy ✨';
  if (v >= 5000) return 'your vibe is genuinely immaculate 💗';
  if (v >= 3000) return 'strong aura, minor delulu 🫶';
  return 'recovering from a phase, we support you 🧸';
}

/* ══════════ 13. RESULT RENDER ══════════ */
function renderResult() {
  const key = state.result, a = A[key];
  const root = $('#screen-result');

  root.style.setProperty('--a-glow', a.glow);
  root.querySelectorAll('.res-glow').forEach(g => g.style.setProperty('--a-glow', a.glow));
  $('#resName').style.setProperty('--a-text', `linear-gradient(100deg,${a.colors[2]},${a.colors[1]},${a.colors[4]},${a.colors[2]})`);

  $('#resIcon').textContent = a.emoji;
  $('#resName').textContent = a.name;
  $('#resTagline').textContent = a.tagline;
  $('#resDesc').textContent = a.desc;

  const sw = $('#resSwatches'); sw.innerHTML = '';
  a.colors.forEach((c, i) => {
    const s = document.createElement('span');
    s.className = 'sw'; s.style.background = c; s.style.animationDelay = (i * 70) + 'ms';
    s.title = c;
    sw.appendChild(s);
  });

  // top matches
  const mt = $('#resMatch'); mt.innerHTML = '';
  if (a.secret) {
    mt.innerHTML = `<span class="match-pill">🔓 <b>SECRET AESTHETIC UNLOCKED</b></span>`;
  } else {
    const total = state.ranked.reduce((s, [, v]) => s + v, 0) || 1;
    state.ranked.slice(0, 3).forEach(([k, v], i) => {
      const p = Math.max(6, Math.round((v / total) * 100 * (i === 0 ? 1.9 : 1.5)));
      const el = document.createElement('span');
      el.className = 'match-pill';
      el.innerHTML = `${A[k].emoji} ${A[k].name} <b>${Math.min(98, p)}%</b>`;
      mt.appendChild(el);
    });
  }

  // aura
  const an = $('#auraNum');
  an.classList.toggle('neg', state.aura < 0);
  $('#auraLabel').textContent = auraLabel(state.aura);
  countUp(an, state.aura);
  setTimeout(() => { $('#auraBar').style.width = Math.max(6, Math.min(100, Math.abs(state.aura) / 100)) + '%'; }, 300);

  // personality
  const pg = $('#persGrid'); pg.innerHTML = '';
  [['🌈', 'Favorite vibe', a.vibe], ['🗺', 'Dream city', a.city], ['🎧', 'Ideal playlist', a.playlist],
   ['🎬', 'Movie genre', a.genre], ['🌸', 'Signature flower', a.flower + ' ' + a.name]].forEach((p, i) => {
    const d = document.createElement('div');
    d.className = 'pers';
    d.style.animation = `fadeUp .6s var(--ease) ${i * .07}s both`;
    d.innerHTML = `<div class="pers-ico">${p[0]}</div><div class="pers-k">${p[1]}</div><div class="pers-v">${p[2]}</div>`;
    pg.appendChild(d);
  });
  $('#persQuote').textContent = a.quote;

  buildBoard(a);
  buildPlaylist(a);
  buildRoom(a);
  buildStory(a);

  // reveal on scroll
  $$('#screen-result .glass').forEach((c, i) => {
    c.classList.add('reveal');
    bindTilt(c);
    setTimeout(() => c.classList.add('in'), 60 * i);
  });

  setTimeout(() => confetti(a), 500);
}

function countUp(el, target) {
  const dur = 1800, t0 = performance.now(), from = 0;
  (function step(t) {
    const p = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(Math.round(from + (target - from) * e));
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

/* ══════════ 14. MOOD BOARD ══════════ */
function photoGrad(a, i) {
  const c = a.colors;
  const recipes = [
    `radial-gradient(circle at 72% 22%,${c[3]} 0 12%,transparent 46%),linear-gradient(165deg,${c[0]},${c[1]} 55%,${c[4]})`,
    `linear-gradient(200deg,${c[2]},${c[1]} 45%,${c[3]})`,
    `radial-gradient(ellipse at 50% 110%,${c[3]} 0 30%,transparent 60%),linear-gradient(180deg,${c[4]},${c[0]})`,
    `linear-gradient(120deg,${c[0]} 0 40%,${c[2]} 40% 62%,${c[1]} 62%)`,
    `radial-gradient(circle at 25% 78%,${c[1]} 0 18%,transparent 44%),linear-gradient(145deg,${c[3]},${c[4]})`,
    `conic-gradient(from 210deg at 60% 40%,${c[0]},${c[1]},${c[3]},${c[0]})`
  ];
  return recipes[i % recipes.length];
}
function textureGrad(a, i) {
  const c = a.colors;
  const t = [
    `repeating-linear-gradient(45deg,${c[0]} 0 8px,${c[1]} 8px 16px)`,
    `repeating-linear-gradient(0deg,${c[3]} 0 6px,${c[2]} 6px 12px)`,
    `radial-gradient(circle at 50% 50%,${c[1]} 12%,transparent 13%) 0 0/16px 16px,${c[3]}`,
    `repeating-conic-gradient(${c[0]} 0 25%,${c[3]} 0 50%) 0 0/22px 22px`
  ];
  return t[i % t.length];
}

function buildBoard(a) {
  const board = $('#board');
  board.innerHTML = '';
  const st = a.stickers;
  const tiles = [
    { k: 'photo', cls: 'big', i: 0, sticker: st[0] },
    { k: 'photo', cls: 'tall', i: 1 },
    { k: 'emoji', cls: '', e: a.flower },
    { k: 'colors', cls: 'wide' },
    { k: 'quote', cls: 'wide', text: a.boardQuotes[0] },
    { k: 'texture', cls: '', i: 0 },
    { k: 'emoji', cls: '', e: st[1] },
    { k: 'photo', cls: 'wide', i: 2, sticker: st[2] },
    { k: 'word', cls: '', text: a.boardWords[0] },
    { k: 'texture', cls: '', i: 1 },
    { k: 'photo', cls: 'tall', i: 3, sticker: st[3] },
    { k: 'emoji', cls: '', e: st[4] },
    { k: 'quote', cls: 'wide', text: a.boardQuotes[1] },
    { k: 'photo', cls: '', i: 4 },
    { k: 'word', cls: '', text: a.boardWords[1] },
    { k: 'texture', cls: '', i: 2 },
    { k: 'photo', cls: 'wide', i: 5, sticker: st[5] }
  ];
  tiles.forEach((t, n) => {
    const d = document.createElement('div');
    d.className = 'tile ' + t.cls;
    d.style.setProperty('--rot', ((n % 3) - 1) * 1.1 + 'deg');
    d.style.animationDelay = (n * 45) + 'ms';
    if (t.k === 'photo') {
      d.classList.add('tile-photo');
      d.style.background = photoGrad(a, t.i);
      if (t.sticker) d.innerHTML = `<span class="tile-sticker">${t.sticker}</span>`;
    } else if (t.k === 'emoji') {
      d.style.background = `linear-gradient(150deg,#fff,${a.colors[0]})`;
      d.innerHTML = `<span class="tile-emoji">${t.e}</span>`;
    } else if (t.k === 'colors') {
      d.innerHTML = `<div class="tile-colors">${a.colors.map(c => `<i style="background:${c}"></i>`).join('')}</div>`;
    } else if (t.k === 'quote') {
      d.style.background = `linear-gradient(150deg,#fffdfb,${a.colors[3]})`;
      d.innerHTML = `<div class="tile-quote">“${t.text}”</div>`;
    } else if (t.k === 'texture') {
      d.style.background = textureGrad(a, t.i);
    } else if (t.k === 'word') {
      d.style.background = `linear-gradient(150deg,${a.colors[3]},#fff)`;
      d.innerHTML = `<div class="tile-txt">${t.text}</div>`;
    }
    board.appendChild(d);
  });
}

/* ══════════ 15. PLAYLIST ══════════ */
function buildPlaylist(a) {
  const pl = $('#playlist'); pl.innerHTML = '';
  a.songs.forEach((s, i) => {
    const d = document.createElement('div');
    d.className = 'track';
    d.style.animationDelay = (i * .07) + 's';
    d.innerHTML = `<span class="track-num">${i + 1}</span><span class="track-note">🎵</span>
      <span class="track-meta"><div class="track-t">${s[0]}</div><div class="track-a">${s[1]}</div></span>
      <span class="track-eq"><i></i><i></i><i></i></span>`;
    pl.appendChild(d);
  });
  $('#plName').textContent = `“${a.playlist}” · ${a.songs.length} songs`;
}

/* ══════════ 16. ROOM ══════════ */
function buildRoom(a) {
  const r = a.room, el = $('#room');
  const set = (k, v) => el.style.setProperty(k, v);
  set('--wall', r.wall); set('--wall2', r.wall2); set('--floor', r.floor);
  set('--wood', r.wood); set('--accent', r.accent); set('--accent2', r.accent2);
  set('--blanket', r.blanket); set('--glow', r.glow);
  set('--wallimg', r.pattern); set('--wallpat', r.pattern === 'none' ? 0 : .5);
  set('--poster', `linear-gradient(150deg,${a.colors[0]},${a.colors[3]})`);

  $('#rPoster1').textContent = r.posters[0];
  $('#rPoster2').textContent = r.posters[1];
  $('#rPlant').textContent = r.plant;
  $('#rPlush').textContent = r.plush;
  $('#rDesk1').textContent = r.desk[0];
  $('#rDesk2').textContent = r.desk[1];
  $('#rTrinket').textContent = r.trinket;

  const lights = $('#rLights'); lights.innerHTML = '';
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('span');
    s.style.left = (3 + i * 6.2) + '%';
    s.style.top = (10 + Math.sin(i * 0.9) * 8 + (i % 2) * 4) + 'px';
    s.style.animationDelay = (i * .16) + 's';
    lights.appendChild(s);
  }
}

/* ══════════ 17. CONFETTI ══════════ */
const cvs = $('#confetti'), ctx = cvs.getContext('2d');
function sizeCanvas() {
  const d = devicePixelRatio || 1;
  cvs.width = innerWidth * d; cvs.height = innerHeight * d;
  cvs.style.width = innerWidth + 'px'; cvs.style.height = innerHeight + 'px';
  ctx.setTransform(d, 0, 0, d, 0, 0);
}
sizeCanvas();
addEventListener('resize', sizeCanvas);

let parts = [], raf = null;
function confetti(a) {
  const emojis = ['🎀', '💗', '✨', '⭐️', '🦋', '🌸', a.emoji];
  for (let i = 0; i < 130; i++) {
    parts.push({
      x: rand(0, innerWidth), y: rand(-innerHeight * .5, 0),
      vx: rand(-1.4, 1.4), vy: rand(2.2, 6),
      r: rand(5, 11), rot: rand(0, 6.28), vr: rand(-.14, .14),
      c: pick(a.colors.concat(['#fff', '#ffd36e'])),
      e: Math.random() < .32 ? pick(emojis) : null,
      life: rand(180, 300)
    });
  }
  if (!raf) drawParts();
}
function drawParts() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.035; p.rot += p.vr; p.life--;
    ctx.save();
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 60));
    if (p.e) { ctx.font = (p.r * 2.4) + 'px serif'; ctx.textAlign = 'center'; ctx.fillText(p.e, 0, 0); }
    else {
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(-p.r / 2, -p.r, p.r, p.r * 2, 3) : ctx.rect(-p.r / 2, -p.r, p.r, p.r * 2);
      ctx.fill();
    }
    ctx.restore();
  });
  parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 60);
  if (parts.length) raf = requestAnimationFrame(drawParts);
  else { ctx.clearRect(0, 0, innerWidth, innerHeight); raf = null; }
}

/* ══════════ 18. STORY PREVIEW ══════════ */
function buildStory(a) {
  const s = $('#storyScreen');
  s.style.setProperty('--st-bg', `linear-gradient(165deg,${a.colors[0]},${a.colors[3]} 45%,${a.colors[1]})`);
  $('#stIcon').textContent = a.emoji;
  $('#stName').textContent = a.name;
  $('#stAura').textContent = `✨ Aura ${fmt(state.aura)}`;
  $('#stQuote').textContent = `“${a.quote}”`;
  $('#stTracks').innerHTML = a.songs.slice(0, 3).map(t => `<div>🎵 ${t[0]} — ${t[1]}</div>`).join('');
  $('.st-avatar').textContent = a.emoji;
}

const storyModal = $('#storyModal');
$('#shareBtn').addEventListener('click', () => { storyModal.classList.add('open'); storyModal.setAttribute('aria-hidden', 'false'); });
$('#storyClose').addEventListener('click', closeStory);
storyModal.addEventListener('click', e => { if (e.target === storyModal) closeStory(); });
function closeStory() { storyModal.classList.remove('open'); storyModal.setAttribute('aria-hidden', 'true'); }

$('#copyCaption').addEventListener('click', async () => {
  const a = A[state.result];
  const cap = `${a.emoji} I'm ${a.name.toUpperCase()} ${a.emoji}\n"${a.tagline}"\n✨ Aura: ${fmt(state.aura)}\nDream city: ${a.city} · Vibe: ${a.vibe}\n\nwhat's your aesthetic? 👀`;
  try { await navigator.clipboard.writeText(cap); toast('caption copied bestie 📋✨'); }
  catch { toast('copy failed — select it manually 😭'); }
});

/* ══════════ 19. DOWNLOAD PNG ══════════ */
async function downloadCard() {
  const a = A[state.result];
  const W = 1080, H = 1920;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d');
  try { await document.fonts.ready; } catch (e) { }

  const F = (w, s) => `${w} ${s}px Outfit, Poppins, -apple-system, sans-serif`;
  const round = (ctx2, rx, ry, rw, rh, r) => {
    ctx2.beginPath();
    if (ctx2.roundRect) ctx2.roundRect(rx, ry, rw, rh, r);
    else {
      ctx2.moveTo(rx + r, ry); ctx2.arcTo(rx + rw, ry, rx + rw, ry + rh, r);
      ctx2.arcTo(rx + rw, ry + rh, rx, ry + rh, r); ctx2.arcTo(rx, ry + rh, rx, ry, r);
      ctx2.arcTo(rx, ry, rx + rw, ry, r); ctx2.closePath();
    }
  };

  // background
  const bg = x.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, a.colors[3]); bg.addColorStop(.42, a.colors[0]);
  bg.addColorStop(.75, a.colors[1]); bg.addColorStop(1, a.colors[3]);
  x.fillStyle = bg; x.fillRect(0, 0, W, H);

  // glow blobs
  [[200, 320, 420, a.colors[1]], [900, 700, 380, a.colors[4]], [520, 1650, 460, a.colors[2]], [860, 1250, 300, a.colors[0]]]
    .forEach(([bx, by, br, col]) => {
      const g = x.createRadialGradient(bx, by, 0, bx, by, br);
      g.addColorStop(0, col + 'cc'); g.addColorStop(1, col + '00');
      x.fillStyle = g; x.fillRect(bx - br, by - br, br * 2, br * 2);
    });

  // glass card
  x.save();
  x.shadowColor = 'rgba(120,70,120,.35)'; x.shadowBlur = 60; x.shadowOffsetY = 24;
  round(x, 62, 130, W - 124, H - 260, 62);
  x.fillStyle = 'rgba(255,255,255,.62)'; x.fill();
  x.restore();
  round(x, 62, 130, W - 124, H - 260, 62);
  x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 3; x.stroke();

  const dark = a.name === 'Dark Academia';
  const ink = dark ? '#2b2119' : '#4a3550';
  const soft = dark ? '#6b5642' : '#7c6485';
  x.textAlign = 'center';

  // header
  x.fillStyle = soft; x.font = F(600, 30);
  x.fillText("W H A T ' S   Y O U R   A E S T H E T I C ?", W / 2, 226);

  // emoji
  x.font = '190px "Apple Color Emoji","Segoe UI Emoji",serif';
  x.fillText(a.emoji, W / 2, 430);

  // name
  const ng = x.createLinearGradient(140, 0, W - 140, 0);
  ng.addColorStop(0, dark ? '#6b4f34' : a.colors[2]);
  ng.addColorStop(.5, dark ? '#a8845a' : a.colors[1]);
  ng.addColorStop(1, dark ? '#4d3b2c' : a.colors[4]);
  x.fillStyle = ng;
  let size = 104;
  x.font = F(900, size);
  while (x.measureText(a.name.toUpperCase()).width > W - 180 && size > 50) { size -= 4; x.font = F(900, size); }
  x.fillText(a.name.toUpperCase(), W / 2, 560);

  // tagline
  x.fillStyle = ink; x.font = `italic 500 38px "Playfair Display", Georgia, serif`;
  wrap(x, a.tagline, W / 2, 626, W - 220, 46);

  // aura pill
  x.save();
  round(x, W / 2 - 250, 690, 500, 116, 58);
  x.fillStyle = 'rgba(255,255,255,.8)';
  x.shadowColor = a.colors[1]; x.shadowBlur = 44;
  x.fill(); x.restore();
  x.fillStyle = soft; x.font = F(600, 26);
  x.fillText('✨  A U R A   S C O R E', W / 2, 730);
  x.fillStyle = state.aura < 0 ? '#6b7cff' : (dark ? '#8a6a3f' : a.colors[2]);
  x.font = F(900, 62);
  x.fillText(fmt(state.aura), W / 2, 790);

  // divider
  const line = (yy) => { x.strokeStyle = 'rgba(140,110,150,.25)'; x.lineWidth = 2; x.beginPath(); x.moveTo(180, yy); x.lineTo(W - 180, yy); x.stroke(); };
  line(858);

  // personality
  x.fillStyle = soft; x.font = F(700, 26); x.fillText('P E R S O N A L I T Y', W / 2, 910);
  x.fillStyle = ink; x.font = F(500, 34);
  [`🌈 Vibe · ${a.vibe}`, `🗺 Dream city · ${a.city}`, `🎬 Genre · ${a.genre}`].forEach((t, i) => {
    x.fillText(t, W / 2, 966 + i * 52);
  });

  line(1140);

  // playlist
  x.fillStyle = soft; x.font = F(700, 26); x.fillText('🎧  Y O U R   P L A Y L I S T', W / 2, 1192);
  x.font = F(500, 33); x.fillStyle = ink;
  a.songs.forEach((s, i) => {
    const t = `🎵 ${s[0]} — ${s[1]}`;
    x.fillText(t.length > 40 ? t.slice(0, 39) + '…' : t, W / 2, 1252 + i * 52);
  });

  line(1580);

  // quote
  x.fillStyle = ink; x.font = `italic 500 36px "Playfair Display", Georgia, serif`;
  wrap(x, `“${a.quote}”`, W / 2, 1642, W - 240, 48);

  // swatches
  const sw = 76, gap = 20, totalW = a.colors.length * sw + (a.colors.length - 1) * gap;
  a.colors.forEach((col, i) => {
    const px = W / 2 - totalW / 2 + i * (sw + gap);
    round(x, px, 1752, sw, sw, 24);
    x.fillStyle = col; x.fill();
    x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 4; x.stroke();
  });

  // footer
  x.fillStyle = soft; x.font = F(500, 27);
  x.fillText('Made with 🎀 by Mihika  ·  whatsyouraesthetic.app', W / 2, 1878);

  const link = document.createElement('a');
  link.download = `my-aesthetic-${a.name.toLowerCase().replace(/\s+/g, '-')}.png`;
  link.href = c.toDataURL('image/png');
  link.click();
  toast('saved to your downloads 📥✨');
  confetti(a);
}

function wrap(x, text, cx, cy, maxW, lh) {
  const words = text.split(' ');
  let lines = [], cur = '';
  words.forEach(w => {
    const test = cur ? cur + ' ' + w : w;
    if (x.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; }
    else cur = test;
  });
  if (cur) lines.push(cur);
  lines.forEach((l, i) => x.fillText(l, cx, cy + i * lh));
  return lines.length;
}

$('#downloadBtn').addEventListener('click', downloadCard);
$('#storyDownload').addEventListener('click', downloadCard);

/* ══════════ 20. RETAKE ══════════ */
$('#retakeBtn').addEventListener('click', () => {
  state.i = 0; state.answers = []; state.secret = false; state.titleClicks = 0;
  showScreen('screen-quiz');
  setTimeout(renderQuestion, 420);
});

/* ══════════ 21. EASTER EGGS ══════════ */
/* — type "slay" / "delulu" / "main character" — */
let buf = '';
addEventListener('keydown', e => {
  if (e.key.length !== 1) return;
  buf = (buf + e.key.toLowerCase()).slice(-20);

  if (buf.endsWith('slay')) { buf = ''; slayMode(); }
  else if (buf.endsWith('delulu')) { buf = ''; delulu(); }
  else if (buf.endsWith('main character')) { buf = ''; mainCharacter(); }
});

function slayMode() {
  document.body.classList.add('slay');
  toast('SLAY MODE ACTIVATED 💅🩷');
  for (let i = 0; i < 40; i++) setTimeout(() => {
    const s = document.createElement('span');
    s.className = 'trail';
    s.textContent = pick(['🩷', '💗', '💅', '✨']);
    s.style.left = rand(0, innerWidth) + 'px';
    s.style.top = rand(0, innerHeight) + 'px';
    s.style.fontSize = rand(14, 30) + 'px';
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 820);
  }, i * 40);
  setTimeout(() => document.body.classList.remove('slay'), 5000);
}

const deluluModal = $('#deluluModal');
function delulu() {
  deluluModal.classList.add('open');
  deluluModal.setAttribute('aria-hidden', 'false');
}
$('#deluluClose').addEventListener('click', () => {
  deluluModal.classList.remove('open');
  deluluModal.setAttribute('aria-hidden', 'true');
});
deluluModal.addEventListener('click', e => {
  if (e.target === deluluModal) { deluluModal.classList.remove('open'); deluluModal.setAttribute('aria-hidden', 'true'); }
});

function mainCharacter() {
  toast('main character mode: ON 🎬🎶');
  const notes = ['🎵', '🎶', '♫', '♪', '🎼'];
  let n = 0;
  const t = setInterval(() => {
    const s = document.createElement('span');
    s.className = 'note';
    s.textContent = pick(notes);
    s.style.left = rand(0, innerWidth) + 'px';
    s.style.top = rand(innerHeight * .3, innerHeight) + 'px';
    s.style.setProperty('--dx', rand(-120, 120) + 'px');
    s.style.setProperty('--rot', rand(-90, 90) + 'deg');
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 4600);
    if (++n > 46) clearInterval(t);
  }, 170);
}

/* — click the title 10× — */
function titleClick() {
  if (state.secret) return;
  state.titleClicks++;
  const left = 10 - state.titleClicks;
  const t = $('#mainTitle');
  t.style.animation = 'none'; void t.offsetWidth;
  t.style.animation = 'pop .4s var(--ease)';
  if (state.titleClicks >= 10) {
    state.secret = true;
    unlockSecret();
  } else if (state.titleClicks >= 5) {
    toast(`👀 something is unlocking… ${left} more`);
  }
}
$('#mainTitle').addEventListener('click', titleClick);

function unlockSecret() {
  toast('✨ SECRET AESTHETIC UNLOCKED ✨', 3600);
  state.result = 'online';
  if (!state.answers.length) {
    state.answers = Q.map(q => q.opts[0]);
    state.ranked = [['y2k', 21], ['soft', 15], ['pop', 11]];
    state.aura = 9999;
  } else {
    state.aura = computeAura();
    state.ranked = state.ranked || [['online', 30]];
  }
  setTimeout(() => { renderResult(); showScreen('screen-result'); }, 900);
}

/* result title also toggles the secret once unlocked */
$('#resName').addEventListener('click', () => {
  if (!state.secret) { titleClick(); return; }
  state.result = state.result === 'online' ? state.ranked[0][0] : 'online';
  renderResult();
});

/* ══════════ 22. MISC ══════════ */
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeStory(); deluluModal.classList.remove('open'); }
});
console.log('%c✨ what\'s your aesthetic? ✨', 'font-size:20px;font-weight:bold;color:#ff6fae');
console.log('%chint: type "slay", "delulu", or "main character" 💅', 'color:#a98cff');
