import { productModel } from '../models/product';
import { Product, ProductCreate } from '../types/index';

class ProductService {
  get_all_products(): Product[] {
    return productModel.findAll();
  }

  get_product_by_id(id: number): Product | null {
    return productModel.findById(id) || null;
  }

  search_products(search?: string, category?: string): Product[] {
    return productModel.search(search, category);
  }

  create_product(data: ProductCreate): Product {
    return productModel.create(data);
  }

  update_product(id: number, data: Partial<ProductCreate>): Product | null {
    return productModel.update(id, data) || null;
  }

  delete_product(id: number): { success: boolean } {
    const deleted = productModel.delete(id);
    return { success: deleted };
  }
}

export const productService = new ProductService();
export default productService;