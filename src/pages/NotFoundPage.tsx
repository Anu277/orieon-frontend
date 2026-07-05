import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-white px-4 text-center">
      <p className="text-6xl font-bold text-slate-200">404</p>
      <h1 className="text-2xl font-bold text-slate-900">Page not found</h1>
      <p className="text-slate-500">This page doesn't exist or has been moved.</p>
      <Link to="/" className="mt-2 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
        <ArrowLeft className="h-4 w-4" /> Back to home
      </Link>
    </div>
  )
}
