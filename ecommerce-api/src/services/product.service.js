import { ProductModel } from '../models/product.model.js';

class ProductService {
  async getPaginated({ limit = 10, page = 1, sort, query }) {
    const parsedLimit = Number(limit) || 10;
    const parsedPage = Number(page) || 1;
    const sortOption = sort ? { price: sort === 'asc' ? 1 : -1 } : undefined;

    const filter = {};
    if (query) {
      const [field, value] = query.split(':');
      if (field && value !== undefined) {
        if (field === 'status') filter.status = value === 'true';
        else if (field === 'category') filter.category = value;
      }
    }

    return ProductModel.paginate(filter, {
      limit: parsedLimit,
      page: parsedPage,
      sort: sortOption,
      lean: true
    });
  }

  getById(pid) {
    return ProductModel.findById(pid).lean();
  }

  create(data) {
    return ProductModel.create(data);
  }

  update(pid, data) {
    return ProductModel.findByIdAndUpdate(pid, data, { new: true, lean: true });
  }

  delete(pid) {
    return ProductModel.findByIdAndDelete(pid);
  }
}

export const productService = new ProductService();