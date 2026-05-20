import { Router } from 'express'
import {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
  getStats,
  exportLeads,
} from '../controllers/leads.controller'
import { authenticate, requireRole } from '../middleware/auth.middleware'
import { UserRole } from '../types'

const router = Router()

// All leads routes require authentication
router.use(authenticate)

// Stats and export (before /:id to avoid param collision)
router.get('/stats', getStats)
router.get('/export', exportLeads)

// CRUD
router.get('/', getLeads)
router.post('/', createLead)
router.get('/:id', getLeadById)
router.put('/:id', updateLead)
router.delete('/:id', requireRole(UserRole.Admin), deleteLead)

export default router
