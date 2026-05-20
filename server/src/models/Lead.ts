import { Schema, model, Document, Types } from 'mongoose'
import { LeadStatus, LeadSource } from '../types'

export interface ILead {
  name: string
  email: string
  status: LeadStatus
  source: LeadSource
  createdBy: Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

export type LeadDocument = Document & ILead

const leadSchema = new Schema<LeadDocument>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    status: {
      type: String,
      enum: Object.values(LeadStatus),
      default: LeadStatus.New,
    },
    source: {
      type: String,
      enum: Object.values(LeadSource),
      required: [true, 'Source is required'],
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'createdBy is required'],
    },
  },
  { timestamps: true },
)

// Index for faster search queries
leadSchema.index({ name: 'text', email: 'text' })
leadSchema.index({ status: 1 })
leadSchema.index({ source: 1 })
leadSchema.index({ createdBy: 1 })
leadSchema.index({ createdAt: -1 })

export const Lead = model<LeadDocument>('Lead', leadSchema)
