import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'
import { LeadForm } from '@/components/LeadForm'
import { leadsService } from '@/services/leadsService'
import type { LeadFormValues } from '@/schemas'
import toast from 'react-hot-toast'
import { extractErrorMessage } from '@/utils'

const CreateLeadPage: React.FC = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { mutateAsync, isPending } = useMutation({
    mutationFn: leadsService.createLead,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['leads'] })
    },
  })

  const handleSubmit = async (data: LeadFormValues) => {
    try {
      await mutateAsync(data)
      toast.success('Lead created successfully!')
      navigate('/leads')
    } catch (error: unknown) {
      toast.error(extractErrorMessage(error))
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="animate-fade-in">
        <button
          onClick={() => navigate(-1)}
          className="btn-ghost mb-6 -ml-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="mb-6">
          <h1 className="page-header">New Lead</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Add a new lead to your pipeline
          </p>
        </div>

        <div className="card p-6 animate-slide-up">
          <LeadForm
            onSubmit={handleSubmit}
            isLoading={isPending}
            submitLabel="Create Lead"
            onCancel={() => navigate('/leads')}
          />
        </div>
      </div>
    </div>
  )
}

export default CreateLeadPage
