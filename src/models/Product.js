import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Rings', 'Necklaces', 'Earrings', 'Bracelets'],
    },
    metal: {
      type: String,
      required: true,
      enum: ['14k Solid Gold', '18k Vermeil', 'Platinum', 'Sterling Silver'],
    },
    gemstone: { type: String, default: 'None', trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 25, min: 0 },
    tag: { type: String, default: '' },
    rating: { type: Number, default: 4.9, min: 1, max: 5 },
    sizes: { type: [String], default: ['One Size'] },
    image: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
