import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { Navbar } from '@/components/Navbar'

export const ProtectedRoute: React.FC = () => {
  const { isAuthenticated } = useAuthStore()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0a0c14]">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export const PublicRoute: React.FC = () => {
  const { isAuthenticated } = useAuthStore()
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return <Outlet />
}
