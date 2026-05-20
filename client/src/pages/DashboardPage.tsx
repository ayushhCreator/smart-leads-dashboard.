import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Users, TrendingUp, CheckCircle2, XCircle, Globe, AtSign, UserPlus } from 'lucide-react'
import { leadsService } from '@/services/leadsService'
import { StatCard } from '@/components/StatCard'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ErrorMessage } from '@/components/ErrorMessage'
import { useAuthStore } from '@/store/authStore'
import { Link } from 'react-router-dom'

const DashboardPage: React.FC = () => {
  const { user } = useAuthStore()

  const { data: stats, isLoading, isError, refetch } = useQuery({
    queryKey: ['leads', 'stats'],
    queryFn: () => leadsService.getStats(),
    staleTime: 60_000,
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="page-header">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Here's a snapshot of your lead pipeline
        </p>
      </div>

      {isLoading ? (
        <LoadingSpinner size="lg" className="py-24" />
      ) : isError ? (
        <ErrorMessage message="Failed to load dashboard stats." onRetry={() => void refetch()} />
      ) : stats ? (
        <div className="space-y-8">
          {/* Top Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Total Leads"
              value={stats.total}
              icon={Users}
              colorClass="bg-brand-500 text-brand-600"
              delay={0}
            />
            <StatCard
              title="Qualified"
              value={stats.byStatus['Qualified'] ?? 0}
              icon={CheckCircle2}
              colorClass="bg-emerald-500 text-emerald-600"
              delay={100}
            />
            <StatCard
              title="Contacted"
              value={stats.byStatus['Contacted'] ?? 0}
              icon={TrendingUp}
              colorClass="bg-amber-500 text-amber-600"
              delay={200}
            />
            <StatCard
              title="Lost"
              value={stats.byStatus['Lost'] ?? 0}
              icon={XCircle}
              colorClass="bg-red-500 text-red-600"
              delay={300}
            />
          </div>

          {/* Status & Source breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* By Status */}
            <div className="card p-6 animate-slide-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
              <h2 className="text-base font-display font-semibold text-slate-900 dark:text-white mb-5">
                Leads by Status
              </h2>
              <div className="space-y-3">
                {[
                  { label: 'New', key: 'New', color: 'bg-sky-500' },
                  { label: 'Contacted', key: 'Contacted', color: 'bg-amber-500' },
                  { label: 'Qualified', key: 'Qualified', color: 'bg-emerald-500' },
                  { label: 'Lost', key: 'Lost', color: 'bg-red-500' },
                ].map(({ label, key, color }) => {
                  const count = stats.byStatus[key] ?? 0
                  const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0
                  return (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600 dark:text-slate-400">{label}</span>
                        <span className="font-medium text-slate-900 dark:text-white">
                          {count} <span className="text-slate-400 font-normal">({pct}%)</span>
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${color} transition-all duration-700`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* By Source */}
            <div className="card p-6 animate-slide-up" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
              <h2 className="text-base font-display font-semibold text-slate-900 dark:text-white mb-5">
                Leads by Source
              </h2>
              <div className="space-y-4">
                {[
                  { label: 'Website', key: 'Website', icon: Globe, color: 'text-violet-500 bg-violet-100 dark:bg-violet-950' },
                  { label: 'Instagram', key: 'Instagram', icon: AtSign, color: 'text-pink-500 bg-pink-100 dark:bg-pink-950' },
                  { label: 'Referral', key: 'Referral', icon: UserPlus, color: 'text-teal-500 bg-teal-100 dark:bg-teal-950' },
                ].map(({ label, key, icon: Icon, color }) => {
                  const count = stats.bySource[key] ?? 0
                  return (
                    <div key={key} className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-700 dark:text-slate-300 font-medium">{label}</span>
                          <span className="font-semibold text-slate-900 dark:text-white">{count}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 mt-1.5">
                          <div
                            className="h-full rounded-full bg-brand-500 transition-all duration-700"
                            style={{ width: stats.total > 0 ? `${(count / stats.total) * 100}%` : '0%' }}
                          />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card p-6 animate-slide-up" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
            <h2 className="text-base font-display font-semibold text-slate-900 dark:text-white mb-4">
              Quick Actions
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link to="/leads/new" className="btn-primary">
                <Users className="w-4 h-4" />
                Add New Lead
              </Link>
              <Link to="/leads" className="btn-secondary">
                <TrendingUp className="w-4 h-4" />
                View All Leads
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default DashboardPage
