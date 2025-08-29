///<reference types="jest" />
import { CatalogService } from '../services/CatalogService';
import { Catalog } from '../modules/catalog/catalog.model';

jest.mock('../modules/catalog/catalog.model');

describe('CatalogService', () => {
  const catalogService = new CatalogService();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should get all products', async () => {
    (Catalog.findAll as jest.Mock).mockResolvedValue([{ id: 1 }, { id: 2 }]);
    const products = await catalogService.getAllProducts();
    expect(products).toEqual([{ id: 1 }, { id: 2 }]);
  });

  it('should throw error if product not found by id', async () => {
    (Catalog.findByPk as jest.Mock).mockResolvedValue(null);
    await expect(catalogService.getProductById(99)).rejects.toThrow('Product not found');
  });

  it('should create a product', async () => {
    (Catalog.create as jest.Mock).mockResolvedValue({ id: 1, name: 'Test' });
    const product = await catalogService.createProduct({ name: 'Test' });
    expect(product).toEqual({ id: 1, name: 'Test' });
  });

  it('should update a product', async () => {
    const productMock = { update: jest.fn().mockResolvedValue({ id: 1, name: 'Updated' }) };
    (Catalog.findByPk as jest.Mock).mockResolvedValue(productMock);
    const updated = await catalogService.updateProduct(1, { name: 'Updated' });
    expect(productMock.update).toHaveBeenCalledWith({ name: 'Updated' });
    expect(updated).toEqual({ id: 1, name: 'Updated' });
  });
});
