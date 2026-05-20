import React from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { LeadStatus, LeadSource } from '@/types'

interface LeadFiltersProps {
  search: string
  onSearchChange: (v: string) => void
  status: string
  onStatusChange: (v: string) => void
  source: string
  onSourceChange: (v: string) => void
  sort: string
  onSortChange: (v: string) => void
  isLoading?: boolean
  onClearAll: () => void
}

export const LeadFilters: React.FC<LeadFiltersProps> = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  source,
  onSourceChange,
  sort,
  onSortChange,
  isLoading,
  onClearAll,
}) => {
  const hasFilters = search || status || source || sort !== 'latest'

  return (
    <div className="card p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          {isLoading && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <div className="w-3 h-3 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="input-field pl-9"
            id="lead-search"
          />
        </div>

        {/* Filters row */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
            <select
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="select-field pl-8 pr-8 text-sm w-36"
              id="filter-status"
            >
              <option value="">All Status</option>
              {Object.values(LeadStatus).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <select
            value={source}
            onChange={(e) => onSourceChange(e.target.value)}
            className="select-field text-sm w-36"
            id="filter-source"
          >
            <option value="">All Sources</option>
            {Object.values(LeadSource).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="select-field text-sm w-32"
            id="filter-sort"
          >
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
          </select>

          {hasFilters && (
            <button onClick={onClearAll} className="btn-ghost text-sm gap-1">
              <X className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
