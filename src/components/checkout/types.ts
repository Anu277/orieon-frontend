export interface Plan {
  id: string
  name: string
  price: string
  amount: number
  amount_paise: number
  currency: string
  duration_days: number
  tier?: string
  popular?: boolean
  description?: string
  yearly_strike?: string
  yearly_savings?: string
}

export interface CheckoutData {
  already_subscribed?: boolean
  tier?: string
  expires_at?: string
  days_remaining?: number
  user_id: string
  email: string
  name: string
  device_id?: string
  provider: 'razorpay' | 'paddle'
  pub_key: string
  currency: string
  country_code?: string
  is_vpn?: boolean
  plans: Plan[]
  payment_method?: string
  payment_provider?: string
  session_expires_at?: string
}

export const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? '' : 'https://api.orieon.in'

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void }
  }
}
