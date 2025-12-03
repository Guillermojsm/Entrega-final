import { CartModel } from '../models/cart.model.js';
import { ProductModel } from '../models/product.model.js';

class CartService {
  async createCart() {
    return CartModel.create({ products: [] });
  }

  async getCartById(cid) {
    return CartModel.findById(cid).populate('products.product').lean();
  }

  async addProduct(cid, pid) {
    const product = await ProductModel.findById(pid);
    if (!product) throw new Error('Producto inexistente');

    const cart = await CartModel.findById(cid);
    if (!cart) throw new Error('Carrito inexistente');

    const item = cart.products.find((p) => p.product.equals(pid));
    if (item) item.quantity += 1;
    else cart.products.push({ product: pid, quantity: 1 });

    await cart.save();
    return cart.populate('products.product');
  }

  removeProduct(cid, pid) {
    return CartModel.findByIdAndUpdate(
      cid,
      { $pull: { products: { product: pid } } },
      { new: true }
    ).populate('products.product');
  }

  replaceProducts(cid, products = []) {
    const sanitized = products.map(({ product, quantity }) => ({
      product,
      quantity: quantity > 0 ? quantity : 1
    }));
    return CartModel.findByIdAndUpdate(
      cid,
      { $set: { products: sanitized } },
      { new: true }
    ).populate('products.product');
  }

  updateQuantity(cid, pid, quantity) {
    if (!quantity || quantity < 1) throw new Error('Cantidad inválida');
    return CartModel.findOneAndUpdate(
      { _id: cid, 'products.product': pid },
      { $set: { 'products.$.quantity': quantity } },
      { new: true }
    ).populate('products.product');
  }

  clearCart(cid) {
    return CartModel.findByIdAndUpdate(
      cid,
      { $set: { products: [] } },
      { new: true }
    );
  }
}

export const cartService = new CartService();