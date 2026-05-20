import { Response } from 'express'
import { FilterQuery } from 'mongoose'
import { Lead, LeadDocument } from '../models/Lead'
import { AppError } from '../utils/AppError'
import { createLeadSchema, updateLeadSchema } from '../validators/lead.validator'
import { UserRole } from '../types'
import type { AuthRequest } from '../types/express.d'

// ─── Helper: build filter query ───────────────────────────────────────────────

function buildFilter(
  query: Record<string, string>,
  userId: string,
  isAdmin: boolean,
): FilterQuery<LeadDocument> {
  const filter: FilterQuery<LeadDocument> = {}

  // Sales users can only see their own leads
  if (!isAdmin) {
    filter['createdBy'] = userId
  }

  if (query['status']) {
    filter['status'] = query['status']
  }

  if (query['source']) {
    filter['source'] = query['source']
  }

  if (query['search']) {
    const regex = new RegExp(query['search'], 'i')
    filter['$or'] = [{ name: { $regex: regex } }, { email: { $regex: regex } }]
  }

  return filter
}

// ─── GET /leads ───────────────────────────────────────────────────────────────

export const getLeads = async (req: AuthRequest, res: Response): Promise<void> => {
  const user = req.user!
  const isAdmin = user.role === UserRole.Admin
  const query = req.query as Record<string, string>

  const page = Math.max(1, parseInt(query['page'] ?? '1', 10))
  const limit = Math.min(100, Math.max(1, parseInt(query['limit'] ?? '10', 10)))
  const skip = (page - 1) * limit
  const sortOrder = query['sort'] === 'oldest' ? 1 : -1

  const filter = buildFilter(query, user._id, isAdmin)

  const [leads, total] = await Promise.all([
    Lead.find(filter)
      .populate('createdBy', 'name email role')
      .sort({ createdAt: sortOrder })
      .skip(skip)
      .limit(limit)
      .lean(),
    Lead.countDocuments(filter),
  ])

  res.json({
    success: true,
    data: {
      leads,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    },
  })
}

// ─── GET /leads/stats ─────────────────────────────────────────────────────────

export const getStats = async (req: AuthRequest, res: Response): Promise<void> => {
  const user = req.user!
  const isAdmin = user.role === UserRole.Admin
  const baseFilter: FilterQuery<LeadDocument> = isAdmin ? {} : { createdBy: user._id }

  const [total, statusAgg, sourceAgg] = await Promise.all([
    Lead.countDocuments(baseFilter),
    Lead.aggregate([
      { $match: baseFilter },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Lead.aggregate([
      { $match: baseFilter },
      { $group: { _id: '$source', count: { $sum: 1 } } },
    ]),
  ])

  const byStatus: Record<string, number> = {}
  for (const item of statusAgg as { _id: string; count: number }[]) {
    byStatus[item._id] = item.count
  }

  const bySource: Record<string, number> = {}
  for (const item of sourceAgg as { _id: string; count: number }[]) {
    bySource[item._id] = item.count
  }

  res.json({ success: true, data: { total, byStatus, bySource } })
}

// ─── GET /leads/export ────────────────────────────────────────────────────────

export const exportLeads = async (req: AuthRequest, res: Response): Promise<void> => {
  const user = req.user!
  const isAdmin = user.role === UserRole.Admin
  const query = req.query as Record<string, string>

  const filter = buildFilter(query, user._id, isAdmin)

  const leads = await Lead.find(filter)
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 })
    .lean()

  res.json({ success: true, data: leads })
}

// ─── GET /leads/:id ───────────────────────────────────────────────────────────

export const getLeadById = async (req: AuthRequest, res: Response): Promise<void> => {
  const user = req.user!
  const isAdmin = user.role === UserRole.Admin

  const lead = await Lead.findById(req.params['id'])
    .populate('createdBy', 'name email role')
    .lean()

  if (!lead) throw new AppError('Lead not found.', 404)

  if (!isAdmin && lead.createdBy.toString() !== user._id) {
    throw new AppError('Access denied. You can only view your own leads.', 403)
  }

  res.json({ success: true, data: lead })
}

// ─── POST /leads ──────────────────────────────────────────────────────────────

export const createLead = async (req: AuthRequest, res: Response): Promise<void> => {
  const parsed = createLeadSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: parsed.error.issues.map((e) => ({ field: e.path.join('.'), message: e.message })),
    })
    return
  }

  const lead = await Lead.create({ ...parsed.data, createdBy: req.user!._id })
  const populated = await lead.populate('createdBy', 'name email role')

  res.status(201).json({ success: true, data: populated })
}

// ─── PUT /leads/:id ───────────────────────────────────────────────────────────

export const updateLead = async (req: AuthRequest, res: Response): Promise<void> => {
  const user = req.user!
  const isAdmin = user.role === UserRole.Admin

  const parsed = updateLeadSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: parsed.error.issues.map((e) => ({ field: e.path.join('.'), message: e.message })),
    })
    return
  }

  const lead = await Lead.findById(req.params['id'])
  if (!lead) throw new AppError('Lead not found.', 404)

  if (!isAdmin && lead.createdBy.toString() !== user._id) {
    throw new AppError('Access denied. You can only update your own leads.', 403)
  }

  Object.assign(lead, parsed.data)
  await lead.save()
  await lead.populate('createdBy', 'name email role')

  res.json({ success: true, data: lead })
}

// ─── DELETE /leads/:id (admin only) ──────────────────────────────────────────

export const deleteLead = async (req: AuthRequest, res: Response): Promise<void> => {
  const lead = await Lead.findById(req.params['id'])
  if (!lead) throw new AppError('Lead not found.', 404)

  await lead.deleteOne()
  res.status(200).json({ success: true, data: { message: 'Lead deleted successfully.' } })
}
