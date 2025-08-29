///<reference types="jest" />
import { CartService } from '../services/CartService';
import { Cart } from '../models/Cart';
import { CartItem } from '../models/CartItem';
import { Catalog } from '../modules/catalog/catalog.model';

jest.mock('../models/Cart');
jest.mock('../models/CartItem');
jest.mock('../modules/catalog/catalog.model');

describe('CartService', () => {
  const cartService = new CartService();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create a cart if not found for user', async () => {
    (Cart.findOne as jest.Mock).mockResolvedValue(null);
    (Cart.create as jest.Mock).mockResolvedValue({ id: 1, userId: '1' });
    const cart = await cartService.getCartByUserId(1);
    expect(Cart.create).toHaveBeenCalledWith({ userId: '1' });
    expect(cart).toEqual({ id: 1, userId: '1' });
  });

  it('should add item to cart if product exists', async () => {
    (Cart.findOne as jest.Mock).mockResolvedValue({ id: 1, userId: '1' });
    (Catalog.findByPk as jest.Mock).mockResolvedValue({ id: 2 });
    (CartItem.findOne as jest.Mock).mockResolvedValue(null);
    (CartItem.create as jest.Mock).mockResolvedValue({ cartId: 1, catalogId: 2, quantity: 3 });
    const item = await cartService.addItemToCart(1, 2, 3);
    expect(item).toEqual({ cartId: 1, catalogId: 2, quantity: 3 });
  });

  it('should throw error if product does not exist', async () => {
    (Cart.findOne as jest.Mock).mockResolvedValue({ id: 1, userId: '1' });
    (Catalog.findByPk as jest.Mock).mockResolvedValue(null);
    await expect(cartService.addItemToCart(1, 99, 1)).rejects.toThrow('Product not found');
  });
});
