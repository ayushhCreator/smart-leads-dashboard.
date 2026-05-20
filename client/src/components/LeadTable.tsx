import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, Pencil, Trash2 } from 'lucide-react'
import type { ILead } from '@/types'
import { UserRole } from '@/types'
import { StatusBadge } from './StatusBadge'
import { SourceBadge } from './SourceBadge'
import { ConfirmModal } from './ConfirmModal'
import { useAuthStore } from '@/store/authStore'
import { leadsService } from '@/services/leadsService'
import { formatRelativeTime } from '@/utils'
import toast from 'react-hot-toast'

interface LeadTableProps {
  leads: ILead[]
  onRefresh: () => void
}

export const LeadTable: React.FC<LeadTableProps> = ({ leads, onRefresh }) => {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDeleteClick = (id: string) => {
    setDeletingId(id)
    setConfirmOpen(true)
  }

  const handleDeleteConfirm = async () => {
    if (!deletingId) return
    setIsDeleting(true)
    try {
      await leadsService.deleteLead(deletingId)
      toast.success('Lead deleted successfully')
      onRefresh()
    } catch {
      toast.error('Failed to delete lead')
    } finally {
      setIsDeleting(false)
      setConfirmOpen(false)
      setDeletingId(null)
    }
  }

  const isAdmin = user?.role === UserRole.Admin

  return (
    <>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800">
              <th className="table-header text-left py-3 px-4">Name</th>
              <th className="table-header text-left py-3 px-4">Email</th>
              <th className="table-header text-left py-3 px-4">Status</th>
              <th className="table-header text-left py-3 px-4">Source</th>
              <th className="table-header text-left py-3 px-4">Added</th>
              <th className="table-header text-right py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
            {leads.map((lead, idx) => (
              <tr
                key={lead._id}
                className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors animate-fade-in"
                style={{ animationDelay: `${idx * 40}ms`, animationFillMode: 'both' }}
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-950 flex items-center justify-center text-brand-700 dark:text-brand-300 text-xs font-bold flex-shrink-0">
                      {lead.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="table-cell font-medium text-slate-900 dark:text-white truncate max-w-[160px]">
                      {lead.name}
                    </span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="table-cell font-mono text-xs text-slate-500 dark:text-slate-400">
                    {lead.email}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <StatusBadge status={lead.status} />
                </td>
                <td className="py-3 px-4">
                  <SourceBadge source={lead.source} />
                </td>
                <td className="py-3 px-4">
                  <span className="table-cell text-xs text-slate-500 dark:text-slate-400">
                    {formatRelativeTime(lead.createdAt)}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => navigate(`/leads/${lead._id}`)}
                      className="p-1.5 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-950 text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-all"
                      title="View"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => navigate(`/leads/${lead._id}/edit`)}
                      className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-950 text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-all"
                      title="Edit"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => handleDeleteClick(lead._id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950 text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-all"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        isOpen={confirmOpen}
        title="Delete Lead"
        description="Are you sure you want to delete this lead? This action cannot be undone."
        confirmLabel="Delete Lead"
        onConfirm={handleDeleteConfirm}
        onCancel={() => {
          setConfirmOpen(false)
          setDeletingId(null)
        }}
        isLoading={isDeleting}
        variant="danger"
      />
    </>
  )
}
