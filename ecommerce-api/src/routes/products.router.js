import { Router } from 'express';
import { productService } from '../services/product.service.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const result = await productService.getPaginated(req.query);
    const { limit = 10, sort, query } = req.query;

    const buildLink = (page) =>
      `/api/products?limit=${limit}&page=${page}` +
      (sort ? `&sort=${sort}` : '') +
      (query ? `&query=${query}` : '');

    res.json({
      status: 'success',
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage ? buildLink(result.prevPage) : null,
      nextLink: result.hasNextPage ? buildLink(result.nextPage) : null
    });
  } catch (error) {
    next(error);
  }
});

router.get('/:pid', async (req, res, next) => {
  try {
    const product = await productService.getById(req.params.pid);
    if (!product) return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    res.json({ status: 'success', payload: product });
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const created = await productService.create(req.body);
    res.status(201).json({ status: 'success', payload: created });
  } catch (error) {
    next(error);
  }
});

router.put('/:pid', async (req, res, next) => {
  try {
    const updated = await productService.update(req.params.pid, req.body);
    if (!updated) return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    res.json({ status: 'success', payload: updated });
  } catch (error) {
    next(error);
  }
});

router.delete('/:pid', async (req, res, next) => {
  try {
    const deleted = await productService.delete(req.params.pid);
    if (!deleted) return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    res.json({ status: 'success', message: 'Producto eliminado' });
  } catch (error) {
    next(error);
  }
});

export default router;