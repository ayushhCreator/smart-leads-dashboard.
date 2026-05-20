import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'
import { LeadForm } from '@/components/LeadForm'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ErrorMessage } from '@/components/ErrorMessage'
import { leadsService } from '@/services/leadsService'
import type { LeadFormValues } from '@/schemas'
import { LeadStatus, LeadSource } from '@/types'
import toast from 'react-hot-toast'
import { extractErrorMessage } from '@/utils'

const EditLeadPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: lead, isLoading, isError, refetch } = useQuery({
    queryKey: ['leads', id],
    queryFn: () => leadsService.getLeadById(id!),
    enabled: !!id,
  })

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (data: LeadFormValues) => leadsService.updateLead(id!, data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['leads'] })
    },
  })

  const handleSubmit = async (data: LeadFormValues) => {
    try {
      await mutateAsync(data)
      toast.success('Lead updated successfully!')
      navigate(`/leads/${id}`)
    } catch (error: unknown) {
      toast.error(extractErrorMessage(error))
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <button onClick={() => navigate(-1)} className="btn-ghost mb-6 -ml-2">
        <ArrowLeft className="w-4 h-4" />
        Back
      </button>

      <div className="mb-6">
        <h1 className="page-header">Edit Lead</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Update lead information
        </p>
      </div>

      {isLoading ? (
        <LoadingSpinner size="lg" className="py-24" />
      ) : isError ? (
        <ErrorMessage message="Failed to load lead." onRetry={() => void refetch()} />
      ) : lead ? (
        <div className="card p-6 animate-slide-up">
          <LeadForm
            defaultValues={{
              name: lead.name,
              email: lead.email,
              status: lead.status as LeadStatus,
              source: lead.source as LeadSource,
            }}
            onSubmit={handleSubmit}
            isLoading={isPending}
            submitLabel="Save Changes"
            onCancel={() => navigate(`/leads/${id}`)}
          />
        </div>
      ) : null}
    </div>
  )
}

export default EditLeadPage
