import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Plus, Download } from 'lucide-react'
import { leadsService } from '@/services/leadsService'
import { LeadTable } from '@/components/LeadTable'
import { LeadFilters } from '@/components/LeadFilters'
import { Pagination } from '@/components/Pagination'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { ErrorMessage } from '@/components/ErrorMessage'
import { EmptyState } from '@/components/EmptyState'
import { useDebounce } from '@/hooks/useDebounce'
import { exportToCSV } from '@/utils'
import toast from 'react-hot-toast'

const LeadsListPage: React.FC = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [source, setSource] = useState('')
  const [sort, setSort] = useState<'latest' | 'oldest'>('latest')
  const [page, setPage] = useState(1)
  const [isExporting, setIsExporting] = useState(false)

  const debouncedSearch = useDebounce(search, 400)
  const isSearching = search !== debouncedSearch

  const params = {
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(status && { status }),
    ...(source && { source }),
    sort,
    page,
    limit: 10,
  }

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['leads', params],
    queryFn: () => leadsService.getLeads(params),
    staleTime: 30_000,
    placeholderData: (prev) => prev,
  })

  const handleClearAll = () => {
    setSearch('')
    setStatus('')
    setSource('')
    setSort('latest')
    setPage(1)
  }

  const handleExport = async () => {
    setIsExporting(true)
    try {
      const exportParams = {
        ...(debouncedSearch && { search: debouncedSearch }),
        ...(status && { status }),
        ...(source && { source }),
        sort,
      }
      const leads = await leadsService.exportLeads(exportParams)
      exportToCSV(leads)
      toast.success(`Exported ${leads.length} leads as CSV`)
    } catch {
      toast.error('Failed to export leads')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 animate-fade-in">
        <div>
          <h1 className="page-header">Leads</h1>
          {data && (
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {data.pagination.total} total leads
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => void handleExport()}
            disabled={isExporting}
            className="btn-secondary text-sm"
            id="export-csv-btn"
          >
            <Download className="w-4 h-4" />
            {isExporting ? 'Exporting...' : 'Export CSV'}
          </button>
          <Link to="/leads/new" className="btn-primary text-sm" id="add-lead-btn">
            <Plus className="w-4 h-4" />
            Add Lead
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-4 animate-slide-up">
        <LeadFilters
          search={search}
          onSearchChange={(v) => { setSearch(v); setPage(1) }}
          status={status}
          onStatusChange={(v) => { setStatus(v); setPage(1) }}
          source={source}
          onSourceChange={(v) => { setSource(v); setPage(1) }}
          sort={sort}
          onSortChange={(v) => { setSort(v as 'latest' | 'oldest'); setPage(1) }}
          isLoading={isLoading || isSearching}
          onClearAll={handleClearAll}
        />
      </div>

      {/* Content */}
      {isLoading && !data ? (
        <LoadingSpinner size="lg" className="py-24" />
      ) : isError ? (
        <ErrorMessage message="Failed to load leads." onRetry={() => void refetch()} />
      ) : (
        <div className="card animate-slide-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
          {data && data.leads.length > 0 ? (
            <>
              <LeadTable leads={data.leads} onRefresh={() => void refetch()} />
              <div className="px-4 divider">
                <Pagination
                  page={data.pagination.page}
                  totalPages={data.pagination.totalPages}
                  total={data.pagination.total}
                  limit={data.pagination.limit}
                  onPageChange={setPage}
                />
              </div>
            </>
          ) : (
            <EmptyState
              title="No leads found"
              description="Try adjusting your filters or add your first lead."
              action={
                <Link to="/leads/new" className="btn-primary text-sm">
                  <Plus className="w-4 h-4" />
                  Add First Lead
                </Link>
              }
            />
          )}
        </div>
      )}
    </div>
  )
}

export default LeadsListPage
