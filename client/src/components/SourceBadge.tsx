import React from 'react'
import { Globe, AtSign, Users } from 'lucide-react'
import { LeadSource } from '@/types'

interface SourceBadgeProps {
  source: LeadSource
}

const sourceConfig: Record<LeadSource, { label: string; classes: string; Icon: React.ElementType }> = {
  [LeadSource.Website]: {
    label: 'Website',
    classes: 'bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300',
    Icon: Globe,
  },
  [LeadSource.Instagram]: {
    label: 'Instagram',
    classes: 'bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300',
    Icon: AtSign,
  },
  [LeadSource.Referral]: {
    label: 'Referral',
    classes: 'bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300',
    Icon: Users,
  },
}

export const SourceBadge: React.FC<SourceBadgeProps> = ({ source }) => {
  const config = sourceConfig[source]
  const { Icon } = config
  return (
    <span className={`badge gap-1.5 ${config.classes}`}>
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  )
}
