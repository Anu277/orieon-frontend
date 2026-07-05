import { useEffect, useRef, useState, useMemo } from 'react'
import { motion, useInView } from 'framer-motion'
import { Globe2, Users, Eye, Map, Download } from 'lucide-react'
import * as THREE from 'three'
import Globe from 'react-globe.gl'
import { getStats, preloadSiteContent, type SiteStats } from '../../lib/siteContent'

const GLOBE_MATERIAL = new THREE.MeshPhongMaterial({
  color: new THREE.Color('#000000'),
  emissive: new THREE.Color('#000000'),
  shininess: 4,
})

// Module-level constant — never recreated, ring animation timer stays alive
const RING_LOCATIONS = [
  { lat: 38, lng: -100 }, { lat: 51, lng: 10 },  { lat: 22, lng: 79 },
  { lat: 35, lng: 104 },  { lat: 36, lng: 138 }, { lat: 54, lng: -2 },
  { lat: 46, lng: 2 },    { lat: -25, lng: 134 },{ lat: 1, lng: 104 },
  { lat: 36, lng: 128 },  { lat: 24, lng: 54 },  { lat: -14, lng: -51 },
]

const COUNTRY_COORDS: Record<string, [number, number]> = {
  US: [38, -100], CA: [60, -96], MX: [24, -102], BR: [-14, -51],
  AR: [-34, -64], CL: [-30, -71], CO: [4, -74],
  GB: [54, -2], FR: [46, 2], DE: [51, 10], IT: [42, 12],
  ES: [40, -4], NL: [52, 5], SE: [60, 18], PL: [52, 20],
  TR: [39, 35], UA: [49, 32], RU: [61, 105],
  IN: [22, 79], PK: [30, 69], BD: [24, 90],
  CN: [35, 104], JP: [36, 138], KR: [36, 128], TW: [24, 121],
  SG: [1, 104], MY: [4, 110], TH: [15, 101], ID: [-5, 118],
  VN: [14, 108], PH: [13, 122],
  NG: [10, 8], ZA: [-29, 25], KE: [0, 38], EG: [27, 30],
  SA: [24, 45], AE: [24, 54],
  AU: [-25, 134], NZ: [-42, 172],
}

function useCountUp(target: number, duration = 2000, trigger = false) {
  const [display, setDisplay] = useState(0)
  const raf = useRef<number | null>(null)
  const animated = useRef(false)

  useEffect(() => {
    if (!trigger || target === 0 || animated.current) return
    animated.current = true
    let start: number | null = null
    const step = (ts: number) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.floor(eased * target))
      if (p < 1) raf.current = requestAnimationFrame(step)
      else setDisplay(target)
    }
    raf.current = requestAnimationFrame(step)
    return () => { if (raf.current) cancelAnimationFrame(raf.current) }
  }, [target, trigger, duration])

  return display
}

export default function GlobalPresence() {
  const ref = useRef<HTMLDivElement>(null)
  const globeRef = useRef<any>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [stats, setStats] = useState<SiteStats | null>(null)
  const [globeSize, setGlobeSize] = useState(520)
  const [geoData, setGeoData] = useState<{ features: object[] }>({ features: [] })

  useEffect(() => {
    fetch('https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson')
      .then(r => r.json())
      .then(data => setGeoData(data))
      .catch(() => {})
  }, [])

  useEffect(() => {
    preloadSiteContent().then(() => setStats(getStats()))
  }, [])

  useEffect(() => {
    const update = () => setGlobeSize(Math.min(window.innerWidth * 0.85, window.innerWidth < 640 ? 320 : 520))
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  // Enable auto-rotation once globe mounts
  useEffect(() => {
    if (!inView || !globeRef.current) return
    const timer = setTimeout(() => {
      const controls = globeRef.current?.controls?.()
      if (controls) {
        controls.autoRotate = true
        controls.autoRotateSpeed = 0.6
        controls.enableZoom = false
      }
    }, 500)
    return () => clearTimeout(timer)
  }, [inView])

  const countryList = stats?.countries ?? []
  const totalUsers = stats?.users ?? 0
  const totalVisitors = stats?.unique_visitors ?? 0
  const totalCountries = countryList.length ?? 0
  const downloads = stats?.downloads ?? 0

  const users = useCountUp(totalUsers, 2200, inView)
  const visitors = useCountUp(totalVisitors, 2400, inView)
  const countries = useCountUp(totalCountries, 1800, inView)
  const dlCount = useCountUp(downloads, 2600, inView)

  const points = useMemo(() => {
    const src = countryList.length > 0
      ? countryList.map(c => ({ code: c.code, users: c.users }))
      : Object.keys(COUNTRY_COORDS).map(code => ({ code, users: 20 }))
    return src.flatMap(c => {
      const coords = COUNTRY_COORDS[c.code]
      if (!coords) return []
      const intensity = Math.min((c.users || 10) / 80, 1)
      return [{ lat: coords[0], lng: coords[1], size: 0.3 + intensity * 0.5, altitude: 0.02 + intensity * 0.1, color: `rgba(255,${Math.floor(60 + intensity * 40)},10,1)` }]
    })
  }, [countryList])

  const ringLocations = useMemo(() => {
    const src = countryList.length > 0
      ? [...countryList].sort((a, b) => b.users - a.users).slice(0, 14)
      : RING_LOCATIONS.map((r, i) => ({ code: '', lat: r.lat, lng: r.lng, users: 14 - i, visitors: 0 }))
    return src.flatMap(c => {
      if ('lat' in c) return [{ lat: (c as unknown as {lat:number;lng:number}).lat, lng: (c as unknown as {lat:number;lng:number}).lng }]
      const coords = COUNTRY_COORDS[(c as {code:string}).code]
      if (!coords) return []
      return [{ lat: coords[0], lng: coords[1] }]
    })
  }, [countryList])

  const arcs = useMemo(() => {
    const locs = ringLocations.slice(0, 10)
    return locs.map((src, i) => {
      const dst = locs[(i + Math.floor(locs.length / 3) + 1) % locs.length]
      return { startLat: src.lat, startLng: src.lng, endLat: dst.lat, endLng: dst.lng }
    })
  }, [ringLocations])


  const loaded = stats !== null
  const statItems = [
    { icon: Users, label: 'Users', value: loaded ? users.toLocaleString() : '—', suffix: loaded ? '+' : '' },
    { icon: Eye, label: 'Visitors', value: loaded ? visitors.toLocaleString() : '—', suffix: loaded ? '+' : '' },
    { icon: Map, label: 'Countries', value: loaded ? countries.toString() : '—', suffix: '' },
    { icon: Download, label: 'Downloads', value: loaded ? dlCount.toLocaleString() : '—', suffix: loaded ? '+' : '' },
  ]

  return (
    <section className="relative overflow-hidden bg-[#05091a] py-24" ref={ref}>

      {/* Dense dot grid fading around globe */}
      <div className="pointer-events-none absolute inset-0 z-0" style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,90,20,0.5) 1px, transparent 1px)',
        backgroundSize: '10px 10px',
        maskImage: 'radial-gradient(circle 280px at 62% 50%, black 0%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(circle 280px at 62% 50%, black 0%, transparent 100%)',
      }} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-8">

          {/* Left: text + live stats */}
          <div className="w-full lg:w-[40%]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="section-badge inline-flex items-center gap-2">
                <Globe2 className="h-3.5 w-3.5" />
                Global Presence
              </span>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Global reach.<br />
                <span className="text-slate-400">Used across<br />the world.</span>
              </h2>

              <p className="mt-4 text-[14px] leading-relaxed text-slate-400">
                From independent filmmakers to researchers, Orieon's offline-first approach resonates with privacy-conscious users worldwide.
              </p>

              {/* Live stat cards */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                {statItems.map(({ icon: Icon, label, value, suffix }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 14 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.04] p-4"
                  >
                    <Icon className="h-4 w-4 text-accent/80 mb-2" />
                    <p className="text-2xl font-bold text-white tabular-nums">
                      {value}<span className="text-accent">{suffix}</span>
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-400">{label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Live indicator */}
              <motion.div
                className="mt-5 flex items-center gap-2"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.7 }}
              >
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span className="text-[12px] font-semibold text-slate-300">
                  {stats?._cached_at
                    ? (() => {
                        const d = new Date(stats._cached_at * 1000)
                        const h = d.getHours().toString().padStart(2, '0')
                        const m = d.getMinutes() < 30 ? '00' : '30'
                        return `Updated at ${h}:${m}`
                      })()
                    : 'Live from API'}
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Globe */}
          <div className="relative flex flex-1 items-center justify-center">
            {/* Ground glow */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3" style={{
              width: '80%', height: '120px',
              background: 'radial-gradient(ellipse at center, rgba(200,50,0,0.55) 0%, rgba(150,30,0,0.25) 35%, transparent 70%)',
              filter: 'blur(18px)',
            }} />

            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: globeSize, height: globeSize }}
            >
              {inView && (
                <Globe
                  ref={globeRef}
                  width={globeSize}
                  height={globeSize}
                  backgroundColor="rgba(0,0,0,0)"
                  globeImageUrl=""
                  globeMaterial={GLOBE_MATERIAL}
                  atmosphereColor="#FF6A2A"
                  atmosphereAltitude={0.22}
                  hexPolygonsData={geoData.features}
                  hexPolygonResolution={3}
                  hexPolygonMargin={0.3}
                  hexPolygonColor={() => 'rgba(255, 90, 20, 0.75)'}
                  pointsData={points}
                  pointLat="lat"
                  pointLng="lng"
                  pointColor="color"
                  pointAltitude="altitude"
                  pointRadius="size"
                  pointsMerge={false}
                  ringsData={ringLocations}
                  ringLat="lat"
                  ringLng="lng"
                  ringColor={() => '#FF5010'}
                  ringMaxRadius={4}
                  ringPropagationSpeed={1.5}
                  ringRepeatPeriod={1000}
                  ringAltitude={0.01}
                  arcsData={arcs}
                  arcStartLat="startLat"
                  arcStartLng="startLng"
                  arcEndLat="endLat"
                  arcEndLng="endLng"
                  arcColor={() => 'rgba(255, 100, 30, 0.55)'}
                  arcAltitude={0.25}
                  arcStroke={0.4}
                  arcDashLength={0.4}
                  arcDashGap={0.2}
                  arcDashAnimateTime={3000}
                />
              )}
            </motion.div>
          </div> {/* end globe wrapper */}


        </div>
      </div>
    </section>
  )
}
