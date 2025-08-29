///<reference types="jest" />
import { OrderService } from '../services/OrderService';
import Order from '../models/Order';
import OrderItem from '../models/OrderItem';
import { Cart } from '../models/Cart';
import { CartItem } from '../models/CartItem';

jest.mock('../models/Order');
jest.mock('../models/OrderItem');
jest.mock('../models/Cart');
jest.mock('../models/CartItem');

describe('OrderService', () => {
  const orderService = new OrderService();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should throw error if cart is empty or not found', async () => {
    (Cart.findOne as jest.Mock).mockResolvedValue(null);
    await expect(orderService.createOrder(1, 1, 'address')).rejects.toThrow('Cart is empty or not found');
  });

  it('should create order and clear cart', async () => {
    const cartMock = { id: 1, userId: 1, CartItems: [
      { productId: 2, quantity: 2, price: 100 },
      { productId: 3, quantity: 1, price: 50 }
    ] };
    (Cart.findOne as jest.Mock).mockResolvedValue(cartMock);
    (Order.create as jest.Mock).mockResolvedValue({ id: 10, update: jest.fn() });
    (OrderItem.create as jest.Mock).mockResolvedValue({});
    (CartItem.destroy as jest.Mock).mockResolvedValue(2);
    const order = await orderService.createOrder(1, 1, 'address');
    expect(Order.create).toHaveBeenCalled();
    expect(OrderItem.create).toHaveBeenCalledTimes(2);
    expect(CartItem.destroy).toHaveBeenCalledWith({ where: { cartId: 1 } });
    expect(order).toBeDefined();
  });
});
