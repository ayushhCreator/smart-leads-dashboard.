import React from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, type LeadFormValues } from '@/schemas'
import { LeadStatus, LeadSource } from '@/types'
import { Loader2 } from 'lucide-react'

interface LeadFormProps {
  defaultValues?: Partial<LeadFormValues>
  onSubmit: (data: LeadFormValues) => Promise<void>
  isLoading: boolean
  submitLabel: string
  onCancel?: () => void
}

export const LeadForm: React.FC<LeadFormProps> = ({
  defaultValues,
  onSubmit,
  isLoading,
  submitLabel,
  onCancel,
}) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: '',
      email: '',
      status: LeadStatus.New,
      source: LeadSource.Website,
      ...defaultValues,
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Name */}
      <div>
        <label htmlFor="lead-name" className="label">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          id="lead-name"
          type="text"
          placeholder="e.g. Rahul Sharma"
          className={`input-field ${errors.name ? 'border-red-400 dark:border-red-500' : ''}`}
          {...register('name')}
        />
        {errors.name && <p className="error-text">{errors.name.message}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="lead-email" className="label">
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          id="lead-email"
          type="email"
          placeholder="e.g. rahul@example.com"
          className={`input-field ${errors.email ? 'border-red-400 dark:border-red-500' : ''}`}
          {...register('email')}
        />
        {errors.email && <p className="error-text">{errors.email.message}</p>}
      </div>

      {/* Status & Source row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="lead-status" className="label">
            Status <span className="text-red-500">*</span>
          </label>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <select id="lead-status" className="select-field" {...field}>
                {Object.values(LeadStatus).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.status && <p className="error-text">{errors.status.message}</p>}
        </div>

        <div>
          <label htmlFor="lead-source" className="label">
            Source <span className="text-red-500">*</span>
          </label>
          <Controller
            name="source"
            control={control}
            render={({ field }) => (
              <select id="lead-source" className="select-field" {...field}>
                {Object.values(LeadSource).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            )}
          />
          {errors.source && <p className="error-text">{errors.source.message}</p>}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-secondary flex-1">
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className="btn-primary flex-1 justify-center"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
