import { Request, Response } from 'express';
import { productService } from '../services/productService';
import { validateProduct } from '../../../shared/validators';

class ProductController {
  async getProducts(req: Request, res: Response): Promise<void> {
    try {
      const { search, category } = req.query;
      const products = productService.search_products(
        search as string | undefined,
        category as string | undefined
      );
      res.json(products);
    } catch (error) {
      console.error('Get products error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getProductById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      const product = productService.get_product_by_id(id);

      if (!product) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      res.json(product);
    } catch (error) {
      console.error('Get product by id error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async createProduct(req: Request, res: Response): Promise<void> {
    try {
      const errors = validateProduct(req.body);
      if (errors.length > 0) {
        res.status(422).json({ errors });
        return;
      }

      const product = productService.create_product(req.body);
      res.status(201).json(product);
    } catch (error) {
      console.error('Create product error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async updateProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      const errors = validateProduct(req.body);
      if (errors.length > 0) {
        res.status(422).json({ errors });
        return;
      }

      const product = productService.update_product(id, req.body);
      if (!product) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      res.json(product);
    } catch (error) {
      console.error('Update product error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async deleteProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id, 10);
      const result = productService.delete_product(id);

      if (!result.success) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      res.json({ success: true });
    } catch (error) {
      console.error('Delete product error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const productController = new ProductController();
export default productController;