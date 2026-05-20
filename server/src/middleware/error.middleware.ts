import { Request, Response, NextFunction } from 'express'
import { AppError } from '../utils/AppError'
import { ZodError } from 'zod'

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    })
    return
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: err.issues.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    })
    return
  }

  // Mongoose duplicate key error
  if (
    typeof err === 'object' &&
    err !== null &&
    (err as Record<string, unknown>)['code'] === 11000
  ) {
    const keyValue = (err as Record<string, unknown>)['keyValue'] as Record<string, unknown>
    const field = Object.keys(keyValue ?? {})[0] ?? 'field'
    res.status(400).json({
      success: false,
      message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists.`,
    })
    return
  }

  // Mongoose validation error
  if (
    typeof err === 'object' &&
    err !== null &&
    (err as Record<string, unknown>)['name'] === 'ValidationError'
  ) {
    const mongoErr = err as Record<string, unknown>
    const errors = mongoErr['errors'] as Record<string, { message: string }>
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: Object.keys(errors).map((key) => ({
        field: key,
        message: errors[key]?.message ?? 'Invalid value',
      })),
    })
    return
  }

  // Default 500
  const message =
    process.env['NODE_ENV'] === 'development' && err instanceof Error
      ? err.message
      : 'Internal server error'

  res.status(500).json({ success: false, message })
}
