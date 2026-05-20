import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, Pencil, Trash2, Calendar, Mail, User } from 'lucide-react'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ErrorMessage } from '@/components/ErrorMessage'
import { StatusBadge } from '@/components/StatusBadge'
import { SourceBadge } from '@/components/SourceBadge'
import { ConfirmModal } from '@/components/ConfirmModal'
import { leadsService } from '@/services/leadsService'
import { useAuthStore } from '@/store/authStore'
import { UserRole } from '@/types'
import { formatDate } from '@/utils'
import toast from 'react-hot-toast'

const LeadDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { user } = useAuthStore()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const { data: lead, isLoading, isError, refetch } = useQuery({
    queryKey: ['leads', id],
    queryFn: () => leadsService.getLeadById(id!),
    enabled: !!id,
  })

  const { mutateAsync: deleteLead, isPending: isDeleting } = useMutation({
    mutationFn: () => leadsService.deleteLead(id!),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['leads'] })
    },
  })

  const handleDelete = async () => {
    try {
      await deleteLead()
      toast.success('Lead deleted successfully')
      navigate('/leads')
    } catch {
      toast.error('Failed to delete lead')
    }
  }

  const isAdmin = user?.role === UserRole.Admin
  const createdByUser = typeof lead?.createdBy === 'object' ? lead.createdBy : null

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <button onClick={() => navigate('/leads')} className="btn-ghost mb-6 -ml-2">
        <ArrowLeft className="w-4 h-4" />
        All Leads
      </button>

      {isLoading ? (
        <LoadingSpinner size="lg" className="py-24" />
      ) : isError ? (
        <ErrorMessage message="Failed to load lead details." onRetry={() => void refetch()} />
      ) : lead ? (
        <div className="animate-slide-up">
          {/* Header */}
          <div className="card p-6 mb-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-100 dark:bg-brand-950 flex items-center justify-center text-brand-700 dark:text-brand-300 text-xl font-bold flex-shrink-0">
                  {lead.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                    {lead.name}
                  </h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                    {lead.email}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <StatusBadge status={lead.status} />
                    <SourceBadge source={lead.source} />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => navigate(`/leads/${id}/edit`)}
                  className="btn-secondary text-sm"
                  id="edit-lead-btn"
                >
                  <Pencil className="w-4 h-4" />
                  Edit
                </button>
                {isAdmin && (
                  <button
                    onClick={() => setConfirmOpen(true)}
                    className="btn-danger text-sm"
                    id="delete-lead-btn"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="card p-6">
            <h2 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
              Lead Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <User className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Full Name</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white mt-0.5">
                    {lead.name}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white mt-0.5 font-mono">
                    {lead.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Calendar className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Created At</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white mt-0.5">
                    {formatDate(lead.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Calendar className="w-4 h-4 text-slate-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Last Updated</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white mt-0.5">
                    {formatDate(lead.updatedAt)}
                  </p>
                </div>
              </div>

              {createdByUser && (
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User className="w-4 h-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Created By</p>
                    <p className="text-sm font-medium text-slate-900 dark:text-white mt-0.5">
                      {createdByUser.name}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmModal
        isOpen={confirmOpen}
        title="Delete Lead"
        description={`Are you sure you want to permanently delete "${lead?.name}"? This cannot be undone.`}
        confirmLabel="Delete Lead"
        onConfirm={() => void handleDelete()}
        onCancel={() => setConfirmOpen(false)}
        isLoading={isDeleting}
        variant="danger"
      />
    </div>
  )
}

export default LeadDetailPage
