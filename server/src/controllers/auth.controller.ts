import { Request, Response } from 'express'
import { User } from '../models/User'
import { hashPassword, comparePassword } from '../utils/bcrypt'
import { signToken } from '../utils/jwt'
import { AppError } from '../utils/AppError'
import { registerSchema, loginSchema } from '../validators/auth.validator'

export const register = async (req: Request, res: Response): Promise<void> => {
  const parsed = registerSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: parsed.error.issues.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    })
    return
  }

  const { name, email, password } = parsed.data

  const existing = await User.findOne({ email })
  if (existing) {
    throw new AppError('An account with this email already exists.', 400)
  }

  const hashedPassword = await hashPassword(password)
  const user = await User.create({ name, email, password: hashedPassword })

  const token = signToken({ userId: user._id.toString(), role: user.role })

  res.status(201).json({
    success: true,
    data: {
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    },
  })
}

export const login = async (req: Request, res: Response): Promise<void> => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: parsed.error.issues.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    })
    return
  }

  const { email, password } = parsed.data

  const user = await User.findOne({ email }).select('+password')
  if (!user) {
    throw new AppError('Invalid email or password.', 401)
  }

  const isMatch = await comparePassword(password, user.password)
  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401)
  }

  const token = signToken({ userId: user._id.toString(), role: user.role })

  res.json({
    success: true,
    data: {
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    },
  })
}
