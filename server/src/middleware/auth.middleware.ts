import { Request, Response, NextFunction } from 'express'
import { AppError } from '../utils/AppError'
import { verifyToken } from '../utils/jwt'
import { User } from '../models/User'
import { UserRole } from '../types'
import type { AuthRequest } from '../types/express.d'

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return next(new AppError('No token provided. Please log in.', 401))
  }

  const token = authHeader.split(' ')[1]
  if (!token) {
    return next(new AppError('Invalid token format.', 401))
  }

  try {
    const decoded = verifyToken(token)
    const user = await User.findById(decoded.userId).select('-password')
    if (!user) {
      return next(new AppError('User not found. Token may be expired.', 401))
    }
    ;(req as AuthRequest).user = {
      _id: user._id.toString(),
      role: user.role,
      name: user.name,
      email: user.email,
    }
    next()
  } catch {
    next(new AppError('Invalid or expired token.', 401))
  }
}

export const requireRole = (...roles: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const authReq = req as AuthRequest
    if (!authReq.user) {
      return next(new AppError('Not authenticated.', 401))
    }
    if (!roles.includes(authReq.user.role)) {
      return next(
        new AppError(`Access denied. Required role: ${roles.join(' or ')}.`, 403),
      )
    }
    next()
  }
}
