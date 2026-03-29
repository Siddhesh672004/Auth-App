import User, { IUser } from '../users/user.model';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  TokenPayload,
} from '../../utils/token.util';
import { AppError } from '../../middleware/error.middleware';

export class AuthService {
  async register(
    name: string,
    email: string,
    password: string,
    role: 'user' | 'admin' = 'user'
  ): Promise<{ user: Partial<IUser>; accessToken: string; refreshToken: string }> {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new AppError('User with this email already exists', 400);
    }

    const user = await User.create({
      name,
      email,
      password,
      role,
    });

    const payload: TokenPayload = {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    const userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    return { user: userResponse, accessToken, refreshToken };
  }

  async login(
    email: string,
    password: string
  ): Promise<{ user: Partial<IUser>; accessToken: string; refreshToken: string }> {
    const userFromDatabase = await User.findOne({ email }).select('+password');

    if (!userFromDatabase) {
      throw new AppError('Invalid email or password', 401);
    }

    const isPasswordValid = await userFromDatabase.comparePassword(password);

    if (!isPasswordValid) {
      throw new AppError('Invalid email or password', 401);
    }

    const payload: TokenPayload = {
      userId: userFromDatabase._id.toString(),
      email: userFromDatabase.email,
      role: userFromDatabase.role,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    const userResponse = {
      _id: userFromDatabase._id,
      name: userFromDatabase.name,
      email: userFromDatabase.email,
      role: userFromDatabase.role,
      createdAt: userFromDatabase.createdAt,
      updatedAt: userFromDatabase.updatedAt,
    };

    return { user: userResponse, accessToken, refreshToken };
  }

  async refreshAccessToken(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const decoded = verifyRefreshToken(refreshToken);

      const user = await User.findById(decoded.userId);

      if (!user) {
        throw new AppError('User not found', 404);
      }

      const payload: TokenPayload = {
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
      };

      const newAccessToken = generateAccessToken(payload);
      const newRefreshToken = generateRefreshToken(payload);

      return { accessToken: newAccessToken, refreshToken: newRefreshToken };
    } catch (error: any) {
      throw new AppError('Invalid or expired refresh token', 401);
    }
  }
}
