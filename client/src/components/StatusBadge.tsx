import React from 'react'
import { LeadStatus } from '@/types'

interface StatusBadgeProps {
  status: LeadStatus
}

const statusConfig: Record<LeadStatus, { label: string; classes: string; dot: string }> = {
  [LeadStatus.New]: {
    label: 'New',
    classes: 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300',
    dot: 'bg-sky-500',
  },
  [LeadStatus.Contacted]: {
    label: 'Contacted',
    classes: 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300',
    dot: 'bg-amber-500',
  },
  [LeadStatus.Qualified]: {
    label: 'Qualified',
    classes: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300',
    dot: 'bg-emerald-500',
  },
  [LeadStatus.Lost]: {
    label: 'Lost',
    classes: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300',
    dot: 'bg-red-500',
  },
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = statusConfig[status]
  return (
    <span className={`badge gap-1.5 ${config.classes}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  )
}
