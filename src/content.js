export const content = {
  showNav: false,
  heroIntro: 'To my favorite person, my creative genius, and the very patient soul who puts up with me. Today is all yours.',
  heroPhoto: { src: 'https://res.cloudinary.com/zfp26eu3/image/upload/v1797781432/20260507_211428_1.jpg', alt: 'My Favorite Photo' },
  note: [
    'Happy birthday to the person who makes ordinary days feel a little more special, just by being in them.',
    'I love your creative mind, your big heart, and the way you bring your own kind of magic into the world. And I especially love that, somehow, you still choose to put up with me.',
    'I hope today brings you all the love, laughter, and little things you deserve. Which, for the record, is a lot.'
  ],
  extraNote: 'You are my favorite person to be a little ridiculous with. Thank you for being you, Pookie.',
  signature: 'Cheers, me',
  creativeText: 'Your imagination is one of my favorite things about you. The things you create are wonderful, but the person behind them? Even more so. Keep making your magic, my love.',
  artworks: [
    { src: 'https://res.cloudinary.com/zfp26eu3/image/upload/v1797786736/20261220_223503.jpg', alt: 'Another piece of your artwork', label: 'MORE OF YOUR MAGIC' },
    { src: 'https://res.cloudinary.com/zfp26eu3/image/upload/v1797786944/20261220_224422.jpg', alt: 'A piece of your artwork', label: 'YOUR ART GOES HERE' }
  ],
  memories: [
    { src: 'https://res.cloudinary.com/zfp26eu3/image/upload/v1797786736/Screenshot_20261220_223936_Instagram.jpg', alt: 'The one where we met', caption: 'the one where we met' },
    { src: 'https://res.cloudinary.com/zfp26eu3/image/upload/v1797786736/Screenshot_20261220_223910_Instagram.jpg', alt: 'A happy memory together', caption: 'my faviourite you' },
    { src: 'https://res.cloudinary.com/zfp26eu3/image/upload/v1797786736/IMG-20261209-WA0003.jpg', alt: 'A special day together', caption: 'you make everything better' },
    { src: 'https://res.cloudinary.com/zfp26eu3/image/upload/v1797786736/IMG-20260507-WA0026.jpg', alt: 'A favorite photo together', caption: 'my kind of us' }
  ],
  catReactions: [
    'I appreciate you more than a cat appreciates a sunny spot.',
    'You are the human equivalent of finding the perfect sunny spot.',
    'Your patience with me deserves at least nine lives of appreciation.',
    'If I were a cat, I would follow you into every room (and ask for snacks).'
  ],
  patienceTests: [
  'Taking forever to reply to your messages. Patience: still 100%.',
  'Falling asleep without saying goodnight. Patience: still 100%.',
  'Not appreciating you enough for always being there for me. Patience: still 100%.',
  'Missing our Thursday meetups. Patience: still 100%.',
  'Suddenly disappearing in the middle of a conversation. Patience: still 100%.'
],
  admire: [
    'makes beautiful things',
    'loves cats (fair)',
    'dosa connoisseur',
    'tolerates me professionally'
  ],
  pinterestLinks: [],
  birthdayWish: 'May this year bring you big dreams, little joys, endless inspiration, and all the love your heart can hold. You deserve every bit of it.'
};

export function assetUrl(path) {
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}