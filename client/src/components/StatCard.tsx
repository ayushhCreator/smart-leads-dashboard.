import React from 'react'
import { TrendingUp, type LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: number | string
  icon?: LucideIcon
  trend?: string
  trendUp?: boolean
  colorClass?: string
  delay?: number
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon = TrendingUp,
  trend,
  trendUp,
  colorClass = 'bg-brand-500',
  delay = 0,
}) => {
  return (
    <div
      className="card p-5 animate-slide-up hover:shadow-md transition-all duration-300 group"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="text-3xl font-display font-bold text-slate-900 dark:text-white mt-1">
            {value}
          </p>
          {trend && (
            <p
              className={`text-xs font-medium mt-1 ${
                trendUp ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
              }`}
            >
              {trend}
            </p>
          )}
        </div>
        <div
          className={`w-12 h-12 ${colorClass} bg-opacity-15 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className={`w-6 h-6`} />
        </div>
      </div>
    </div>
  )
}
