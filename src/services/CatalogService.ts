import { Catalog } from "../modules/catalog/catalog.model";

export class CatalogService {
  async getAllProducts() {
    return await Catalog.findAll();
  }

  async getProductById(productId: number) {
    const product = await Catalog.findByPk(productId);
    if (!product) throw new Error("Product not found");
    return product;
  }

  async createProduct(data: Partial<Catalog>) {
    return await Catalog.create(data);
  }

  async updateProduct(productId: number, updates: Partial<Catalog>) {
    const product = await Catalog.findByPk(productId);
    if (!product) throw new Error("Product not found");
    return await product.update(updates);
  }

  async deleteProduct(productId: number) {
    const deletedCount = await Catalog.destroy({ where: { id: productId } });
    if (deletedCount === 0) throw new Error("Product not found");
    return true;
  }
  
}
