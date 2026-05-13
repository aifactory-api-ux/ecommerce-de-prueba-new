import { Product, ProductCreate } from '../types/index';

class ProductModel {
  private products: Map<number, Product> = new Map();
  private nextId: number = 1;

  create(data: ProductCreate): Product {
    if (!data.name || data.name.trim() === '') {
      throw new Error('name is required');
    }

    if (typeof data.price !== 'number' || data.price < 0) {
      throw new Error('price must be a non-negative number');
    }

    const product: Product = {
      id: this.nextId++,
      ...data,
    };

    this.products.set(product.id, product);
    return product;
  }

  findAll(): Product[] {
    return Array.from(this.products.values());
  }

  findById(id: number): Product | undefined {
    return this.products.get(id);
  }

  search(search?: string, category?: string): Product[] {
    let results = Array.from(this.products.values());

    if (search) {
      const searchLower = search.toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    if (category) {
      results = results.filter((p) => p.category === category);
    }

    return results;
  }

  update(id: number, data: Partial<ProductCreate>): Product | undefined {
    const product = this.products.get(id);
    if (!product) return undefined;

    const updated = { ...product, ...data };
    this.products.set(id, updated);
    return updated;
  }

  delete(id: number): boolean {
    return this.products.delete(id);
  }
}

export const productModel = new ProductModel();
export default productModel;