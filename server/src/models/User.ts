import { Schema, model, Document } from 'mongoose'
import { UserRole } from '../types'

export interface IUser {
  name: string
  email: string
  password: string
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

export type UserDocument = Document & IUser

const userSchema = new Schema<UserDocument>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false, // Never include in queries by default
    },
    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.Sales,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret: Record<string, unknown>) => {
        ret['password'] = undefined
        return ret
      },
    },
  },
)

export const User = model<UserDocument>('User', userSchema)
