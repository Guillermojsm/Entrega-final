import mongoose, { Schema } from 'mongoose';

const cartSchema = new Schema(
  {
    products: [
      {
        product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, default: 1, min: 1 }
      }
    ]
  },
  { timestamps: true, versionKey: false }
);

export const CartModel = mongoose.model('Cart', cartSchema);