import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, TokenPayload } from '../utils/token.util';
import { sendError } from '../utils/response.util';

export interface AuthRequest extends Request {
  user?: TokenPayload;
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void | Response> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(res, 401, 'No token provided. Authorization denied.');
    }

    const token = authHeader.substring(7);

    if (!token) {
      return sendError(res, 401, 'No token provided. Authorization denied.');
    }

    const decoded = verifyAccessToken(token);
    req.user = decoded;

    next();
  } catch (error: any) {
    if (error.message.includes('expired')) {
      return sendError(res, 401, 'Token expired. Please refresh your token.');
    }
    return sendError(res, 401, 'Invalid token. Authorization denied.');
  }
};
