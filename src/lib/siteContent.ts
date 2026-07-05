const API_BASE = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? ''
  : 'https://api.orieon.in'

export interface PlanData {
  name: string
  amount: number
  currency: string
  description: string
  features: string
  duration_days: number
  is_popular: boolean
}

export interface CountryCount {
  code: string
  users: number
  visitors: number
}

export interface SiteStats {
  users: number
  pro_members: number
  unique_visitors: number
  total_visits: number
  downloads: number
  languages: number
  countries: CountryCount[]
  _cached_at?: number
}

let _content: Record<string, string> | null = null
let _plans: PlanData[] | null = null
let _stats: SiteStats | null = null
let _loading: Promise<void> | null = null
let _loaded = false

const DEFAULTS: Record<string, string> = {
  'hero.badge': 'V3.0 Intelligence',
  'hero.subtitle': "The world's first AI-native video player that indexes every word, visual, and moment.",
  'pricing.title': 'Simple, transparent pricing.',
  'pricing.subtitle': 'Start free. Upgrade when you need more power.',
  'pricing.footer': 'All plans include offline processing. No data ever leaves your device.',
  'demo.title': 'Subtitles, Instantly.',
  'demo.subtitle': 'Transcribe, translate, and search any video — completely offline. Powered by local AI, no cloud required.',
  'download.note': 'Free to start · Pro trial included · Works offline after setup',
}

async function fetchContent() {
  try {
    const [contentRes, statsRes] = await Promise.allSettled([
      fetch(`${API_BASE}/api/site-content`, { signal: AbortSignal.timeout(8000) }),
      fetch(`${API_BASE}/api/stats`, { signal: AbortSignal.timeout(8000) }),
    ])

    if (contentRes.status === 'fulfilled' && contentRes.value.ok) {
      const data = await contentRes.value.json()
      _content = data.content || data
      _plans = data.plans || null
      _loaded = true
    }

    if (statsRes.status === 'fulfilled' && statsRes.value.ok) {
      _stats = await statsRes.value.json()
    }
  } catch {
    // API unreachable — use defaults
  }

  fetch(`${API_BASE}/api/visit`, { method: 'POST' }).catch(() => {})
}

export function preloadSiteContent() {
  if (!_loading) _loading = fetchContent()
  return _loading
}

export function content(key: string): string {
  return _content?.[key] ?? DEFAULTS[key] ?? ''
}

export function contentList(key: string): string[] {
  const val = content(key)
  return val ? val.split('|').map(s => s.trim()).filter(Boolean) : []
}

export function getPlans(): PlanData[] {
  return _plans ?? []
}

export function getStats(): SiteStats | null {
  return _stats
}

export function isLoaded(): boolean {
  return _loaded
}
