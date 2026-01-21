import { Product } from '../types';

export const CATEGORIES = [
  'Teddy Bears', 'Bouquets', 'Frames', 'Jewelry', 'Accessories', 'Watches', 'Small Gifts'
];

const ADJECTIVES = ['Premium', 'Handmade', 'Custom', 'Elegant', 'Cute', 'Vintage', 'Luxury', 'Minimalist', 'Colorful', 'Soft'];

// Curated Unsplash images for better realism and variety
const CATEGORY_IMAGES: Record<string, string[]> = {
  'Teddy Bears': [
    'https://images.unsplash.com/photo-1559454403-b8fb87521bc9?auto=format&fit=crop&w=600&q=80', // Beige bear
    'https://images.unsplash.com/photo-1555445054-01bf806e3d29?auto=format&fit=crop&w=600&q=80', // Brown bear on sofa
    'https://images.unsplash.com/photo-1572246002005-1a74284b3d87?auto=format&fit=crop&w=600&q=80', // White bear
    'https://images.unsplash.com/photo-1585155761358-7551069502eb?auto=format&fit=crop&w=600&q=80', // Pinkish bear
    'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&w=600&q=80', // Bear with heart
    'https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=600&q=80', // Toy bear
    'https://images.unsplash.com/photo-1556012018-50c5c0da73bf?auto=format&fit=crop&w=600&q=80', // Bear
    'https://images.unsplash.com/photo-1620608560276-2e8f5746766d?auto=format&fit=crop&w=600&q=80'  // Bear on bed
  ],
  'Bouquets': [
    'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80', // Red roses
    'https://images.unsplash.com/photo-1596627685695-829d2f2d212b?auto=format&fit=crop&w=600&q=80', // Mixed
    'https://images.unsplash.com/photo-1494336934272-f0efcedfc71a?auto=format&fit=crop&w=600&q=80', // Tulips
    'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=600&q=80', // Purple
    'https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&w=600&q=80', // Roses
    'https://images.unsplash.com/photo-1533616688419-07a585039ecf?auto=format&fit=crop&w=600&q=80', // Pink flowers
    'https://images.unsplash.com/photo-1587575494201-29d478550d8c?auto=format&fit=crop&w=600&q=80', // Bouquet in box
    'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80'  // Colorful mixed
  ],
  'Frames': [
    'https://images.unsplash.com/photo-1583095117917-205cb25166a2?auto=format&fit=crop&w=600&q=80', // Wood frame
    'https://images.unsplash.com/photo-1531844251246-9f10d99c663f?auto=format&fit=crop&w=600&q=80', // Frame on wall
    'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80', // Christmasy frame
    'https://images.unsplash.com/photo-1616593871239-2a911e354964?auto=format&fit=crop&w=600&q=80', // Minimal
    'https://images.unsplash.com/photo-1574357278720-2809ce8065db?auto=format&fit=crop&w=600&q=80', // Frame
    'https://images.unsplash.com/photo-1534349762913-96c22b718fce?auto=format&fit=crop&w=600&q=80', // Vintage frame
    'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=600&q=80'  // Square frame
  ],
  'Jewelry': [
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80', // Gold chain
    'https://images.unsplash.com/photo-1635767798638-3e252a018614?auto=format&fit=crop&w=600&q=80', // Earrings
    'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80', // Bracelet
    'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80', // Ring
    'https://images.unsplash.com/photo-1601121141461-9c6a88547473?auto=format&fit=crop&w=600&q=80', // Jewelry
    'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?auto=format&fit=crop&w=600&q=80', // Gold necklace
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80'  // Silver ring
  ],
  'Accessories': [
    'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=600&q=80', // Scrunchies
    'https://images.unsplash.com/photo-1590548780529-6887556f8902?auto=format&fit=crop&w=600&q=80', // Clips
    'https://images.unsplash.com/photo-1606166187734-a433e1015f62?auto=format&fit=crop&w=600&q=80', // Band
    'https://images.unsplash.com/photo-1563177611-3ee98992e541?auto=format&fit=crop&w=600&q=80', // Pins
    'https://images.unsplash.com/photo-1576053139778-7e32f2ae3cfd?auto=format&fit=crop&w=600&q=80', // Bow
    'https://images.unsplash.com/photo-1586351012965-861624544334?auto=format&fit=crop&w=600&q=80', // Hair accessories
    'https://images.unsplash.com/photo-1534063528-6a5996e38258?auto=format&fit=crop&w=600&q=80'  // General
  ],
  'Watches': [
    'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80', // Female
    'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80', // Male
    'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80', // Smart
    'https://images.unsplash.com/photo-1434056838489-293029686389?auto=format&fit=crop&w=600&q=80', // Classic
    'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=600&q=80', // Luxury
    'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=600&q=80', // Watch on hand
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80'  // Watch close up
  ],
  'Small Gifts': [
    'https://images.unsplash.com/photo-1517037183861-ae987065198e?auto=format&fit=crop&w=600&q=80', // Mug
    'https://images.unsplash.com/photo-1607457788118-a68cf896c21e?auto=format&fit=crop&w=600&q=80', // Chocolate
    'https://images.unsplash.com/photo-1610415663737-f002d6599297?auto=format&fit=crop&w=600&q=80', // Candle
    'https://images.unsplash.com/photo-1596464716127-f9a087a810c6?auto=format&fit=crop&w=600&q=80', // Succulent
    'https://images.unsplash.com/photo-1623945208940-b2dd93b8e442?auto=format&fit=crop&w=600&q=80', // Keychain
    'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=600&q=80', // Wrapped gift
    'https://images.unsplash.com/photo-1544280173-631627f123f1?auto=format&fit=crop&w=600&q=80'  // Chocolates box
  ]
};

const NOUNS: Record<string, string[]> = {
  'Teddy Bears': ['Giant Cuddly Bear', 'Pink Fluffy Teddy', 'Valentine Red Bear', 'Vintage Brown Bear', 'Mini Keychain Bear', 'Panda Soft Toy', 'White Polar Bear', 'Heart Holding Teddy', 'Blue Baby Bear', 'Sleepy Time Bear'],
  'Bouquets': ['Red Rose Bouquet', 'Handmade Woolen Tulips', 'Crochet Sunflower Bunch', 'Pink Lily Arrangement', 'Forever Paper Roses', 'Mixed Flower Basket', 'Orchid Stems', 'Lavender Bundle', 'Dried Flower Bouquet', 'Luxury Rose Box'],
  'Frames': ['Personalized Couple Frame', 'Wooden Photo Collage', 'LED Love Frame', 'Heart Shape Frame', 'Digital Memory Frame', 'Rustic Wood Frame', 'Minimalist Metal Frame', 'Tabletop Photo Stand', 'Floating Glass Frame', 'Magnetic Photo Board'],
  'Jewelry': ['Silver Charm Bracelet', 'Gold Plated Hoops', 'Diamond Stud Earrings', 'Oxidized Silver Nose Pin', 'Crystal Drop Earrings', 'Pearl Bracelet', 'Boho Nose Ring', 'Rose Gold Bangle', 'Minimalist Studs', 'Beaded Friendship Band'],
  'Accessories': ['Pearl Hair Clip', 'Silk Scrunchie Set', 'Velvet Headband', 'Floral Hair Comb', 'Rhinestone Hair Pin', 'Butterfly Claw Clip', 'Satin Bow Tie', 'Boho Hair Band', 'Decorative Hair Vine', 'Mini Hair Claws'],
  'Watches': ['Classic Analog Watch (Men)', 'Rose Gold Mesh Watch (Women)', 'Smart Fitness Band', 'Leather Strap Chronograph', 'Minimalist Dial Watch', 'Silver Link Watch', 'Vintage Digital Watch', 'Sporty Waterproof Watch', 'Diamond Accent Watch', 'Couple Watch Set'],
  'Small Gifts': ['Custom Keychain', 'Miniature Scented Candle', 'Pocket Mirror', 'Wish Jar', 'Ceramic Mug', 'Heart Shape Chocolates', 'Mini Succulent Pot', 'Motivational Badge', 'Cute Desk Figurine', 'Pocket Diary']
};

const PRICE_MULTIPLIERS: Record<string, number> = {
  'Teddy Bears': 0.8,
  'Bouquets': 1.0,
  'Frames': 0.7,
  'Jewelry': 1.2,
  'Accessories': 0.3,
  'Watches': 2.5,
  'Small Gifts': 0.2
};

export const generateProducts = (): Product[] => {
  const products: Product[] = [];
  let idCounter = 1;

  CATEGORIES.forEach(category => {
    const nouns = NOUNS[category];
    const images = CATEGORY_IMAGES[category] || [];
    const multiplier = PRICE_MULTIPLIERS[category] || 1.0;

    nouns.forEach((noun, index) => {
      const adjIndex = (idCounter + index) % ADJECTIVES.length;
      const adjective = ADJECTIVES[adjIndex];
      
      // Select an image from the curated list cyclically
      const image = images[index % images.length];
      
      // Calculate INR price roughly
      const baseVal = 15 + (index * 4); 
      const inrPriceRaw = baseVal * 85 * multiplier;
      
      let price = Math.ceil(inrPriceRaw / 100) * 100 - 1;
      if (price < 99) price = 99;

      products.push({
        id: `prod-${idCounter}`,
        name: `${adjective} ${noun}`,
        category: category,
        price: price,
        rating: 4.0 + (idCounter % 10) / 10,
        image: image,
        description: `This ${adjective.toLowerCase()} ${noun.toLowerCase()} is a delightful choice for gifting. Part of the exclusive GiftVerse ${category.toLowerCase()} collection, it brings joy and elegance to any special moment.`,
        tags: [category.toLowerCase(), 'gift', noun.toLowerCase().split(' ')[1] || 'item']
      });
      idCounter++;
    });
  });

  return products;
};

export const ALL_PRODUCTS = generateProducts();