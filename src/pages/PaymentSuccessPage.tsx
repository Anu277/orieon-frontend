import { CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PaymentSuccessPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 bg-white px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
        <CheckCircle className="h-8 w-8 text-emerald-600" />
      </div>
      <h1 className="text-2xl font-bold text-slate-900">Payment Successful!</h1>
      <p className="max-w-sm text-slate-500">Thank you for upgrading to Orieon Pro. Your account has been activated.</p>
      <Link to="/downloads" className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-600">
        Download Orieon
      </Link>
    </div>
  )
}
