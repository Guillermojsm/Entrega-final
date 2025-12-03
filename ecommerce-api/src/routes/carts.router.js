import { Router } from 'express';
import { cartService } from '../services/cart.service.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const cart = await cartService.createCart();
    res.status(201).json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
});

router.get('/:cid', async (req, res, next) => {
  try {
    const cart = await cartService.getCartById(req.params.cid);
    if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
});

router.post('/:cid/product/:pid', async (req, res, next) => {
  try {
    const cart = await cartService.addProduct(req.params.cid, req.params.pid);
    res.status(201).json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
});

router.delete('/:cid/products/:pid', async (req, res, next) => {
  try {
    const cart = await cartService.removeProduct(req.params.cid, req.params.pid);
    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
});

router.put('/:cid', async (req, res, next) => {
  try {
    const cart = await cartService.replaceProducts(req.params.cid, req.body.products ?? []);
    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
});

router.put('/:cid/products/:pid', async (req, res, next) => {
  try {
    const cart = await cartService.updateQuantity(
      req.params.cid,
      req.params.pid,
      Number(req.body.quantity)
    );
    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
});

router.delete('/:cid', async (req, res, next) => {
  try {
    const cart = await cartService.clearCart(req.params.cid);
    res.json({ status: 'success', payload: cart });
  } catch (error) {
    next(error);
  }
});

export default router;