///<reference types="jest" />
import { UserService } from '../services/UserService';
import { User } from '../models/Users';

jest.mock('../models/Users');

describe('UserService', () => {
  const userService = new UserService();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should get user by id', async () => {
    (User.findByPk as jest.Mock).mockResolvedValue({ id: 1, fistName: 'Test', lastName: 'User' });
    const user = await userService.getUserById(1);
    expect(user).toEqual({ id: 1, firstName: 'Test', lastName: 'User' });
  });

  it('should throw error if user not found', async () => {
    (User.findByPk as jest.Mock).mockResolvedValue(null);
    await expect(userService.getUserById(99)).rejects.toThrow('User not found');
  });

  it('should create a user', async () => {
    (User.create as jest.Mock).mockResolvedValue({ id: 2, firstName: 'Test', lastName: 'User' });
    const user = await userService.createUser({ firstName: 'New', lastName: 'User' });
    expect(user).toEqual({ id: 2, firstName: 'New', lastName: 'User' });
  });

  it('should update a user', async () => {
    const userMock = { update: jest.fn().mockResolvedValue({ id: 1, firstName: 'Updated', lastName: 'User' }) };
    (User.findByPk as jest.Mock).mockResolvedValue(userMock);
    const updated = await userService.updateUser(1, {firstName: 'Updated', lastName: 'User'});
    expect(userMock.update).toHaveBeenCalledWith({ firstName: 'Updated', lastName: 'User' });
    expect(updated).toEqual({ id: 1, firstName: 'Updated', lastName: 'User' });
  });
});
