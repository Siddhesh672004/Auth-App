import User, { IUser } from './user.model';
import { AppError } from '../../middleware/error.middleware';

export class UserService {
  async getAllUsers(): Promise<Partial<IUser>[]> {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    return users;
  }

  async getUserById(userId: string): Promise<Partial<IUser>> {
    const user = await User.findById(userId).select('-password');

    if (!user) {
      throw new AppError('User not found', 404);
    }

    return user;
  }

  async deleteUser(userId: string): Promise<void> {
    const user = await User.findById(userId);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    await User.findByIdAndDelete(userId);
  }
}
