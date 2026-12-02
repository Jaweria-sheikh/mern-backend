import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Product } from '../models/Product.js';

export const SEED_PRODUCTS = [
  {
    name: 'Solstice Sculpted Signet Ring',
    category: 'Rings',
    metal: '18k Vermeil',
    gemstone: 'White Topaz',
    price: 245,
    stock: 20,
    tag: 'Bestseller',
    rating: 4.9,
    sizes: ['5', '6', '7', '8', '9'],
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
    description:
      'Hand-cast in recycled 925 sterling silver with a thick 2.5-micron 18k gold vermeil finish, crowned by a flush-set pear white topaz.',
  },
  {
    name: 'Vespera Akoya Pearl Collar',
    category: 'Necklaces',
    metal: '14k Solid Gold',
    gemstone: 'Akoya Pearl',
    price: 580,
    stock: 12,
    tag: 'Atelier Edition',
    rating: 5.0,
    sizes: ['16 in', '18 in'],
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
    description:
      'Lustrous Japanese Akoya pearls suspended along a whisper-thin 14k solid gold box chain with an adjustable lobster clasp.',
  },
  {
    name: 'Celeste Emerald Drop Earrings',
    category: 'Earrings',
    metal: '14k Solid Gold',
    gemstone: 'Emerald',
    price: 490,
    stock: 15,
    tag: 'New Arrival',
    rating: 4.8,
    sizes: ['One Size'],
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
    description:
      'Baguette-cut Zambian emeralds framed in minimalist bezel settings that catch light with every subtle movement.',
  },
  {
    name: 'Lyra Pavé Tennis Bracelet',
    category: 'Bracelets',
    metal: '18k Vermeil',
    gemstone: 'Lab Diamond',
    price: 640,
    stock: 10,
    tag: 'Iconic',
    rating: 4.9,
    sizes: ['6.5 in', '7.0 in', '7.5 in'],
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
    description:
      'Articulated four-prong links set with 3.2 carats total weight of D-E VVS lab-grown diamonds and a concealed box clasp.',
  },
  {
    name: 'Ophira Twisted Dome Hoops',
    category: 'Earrings',
    metal: '18k Vermeil',
    gemstone: 'None',
    price: 185,
    stock: 30,
    tag: 'Everyday',
    rating: 4.7,
    sizes: ['22mm', '30mm'],
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=80',
    description:
      'Featherlight hollow-core sculptural hoops inspired by classical rope motifs, engineered for all-day comfort.',
  },
  {
    name: 'Seraphina Marquise Eternity Band',
    category: 'Rings',
    metal: 'Platinum',
    gemstone: 'Lab Diamond',
    price: 920,
    stock: 8,
    tag: 'Bridal',
    rating: 5.0,
    sizes: ['5', '6', '7', '8'],
    image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80',
    description:
      'Alternating marquise and round brilliant stones set in solid 950 platinum for effortless stacking or bridal wear.',
  },
  {
    name: 'Helios Medallion Herringbone',
    category: 'Necklaces',
    metal: '18k Vermeil',
    gemstone: 'Onyx',
    price: 275,
    stock: 18,
    tag: 'Limited',
    rating: 4.8,
    sizes: ['18 in', '20 in'],
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
    description:
      'Liquid-smooth herringbone snake chain paired with a reversible black onyx sunburst talisman.',
  },
  {
    name: 'Cassiopeia Cuff Bangle',
    category: 'Bracelets',
    metal: 'Sterling Silver',
    gemstone: 'Sapphire',
    price: 310,
    stock: 16,
    tag: 'Atelier Edition',
    rating: 4.9,
    sizes: ['S/M', 'M/L'],
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80',
    description:
      'Brushed rhodium-plated sterling silver open cuff star-set with deep blue Ceylon sapphires.',
  },
];

async function runSeed() {
  try {
    await connectDB();
    await Product.deleteMany({});
    const inserted = await Product.insertMany(SEED_PRODUCTS);
    console.log(`Seeded ${inserted.length} jewelry products into MongoDB Atlas`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

const isDirectRun = process.argv[1]?.endsWith('seedProducts.js');
if (isDirectRun) {
  runSeed();
}
