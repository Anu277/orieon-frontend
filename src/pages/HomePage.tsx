import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Hero from '../components/sections/Hero'
import Features from '../components/sections/Features'
import GpuHighlight from '../components/sections/GpuHighlight'
import HowItWorks from '../components/sections/HowItWorks'
import Languages from '../components/sections/Languages'
import GlobalPresence from '../components/sections/GlobalPresence'
import Pricing from '../components/sections/Pricing'
import Demo from '../components/sections/Demo'
import Testimonials from '../components/sections/Testimonials'
import Contact from '../components/sections/Contact'

function Divider() {
  return <div className="mx-auto max-w-7xl px-6"><div className="h-px bg-slate-100" /></div>
}

function Reveal({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function HomePage() {
  const location = useLocation()

  useEffect(() => {
    const scrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (!scrollTo) return
    const el = document.querySelector(scrollTo)
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
  }, [location.state])

  return (
    <div>
      {/* 1. Hook */}
      <section id="hero"><Hero /></section>
      <Divider />
      {/* 2. What does it do */}
      <Reveal id="features"><Features /></Reveal>
      <Divider />
      {/* 3. How does it work */}
      <Reveal id="how-it-works"><HowItWorks /></Reveal>
      <Divider />
      {/* 4. See it in action */}
      <Reveal id="demo"><Demo /></Reveal>
      {/* 5. Language coverage */}
      <Divider />
      <Reveal id="languages"><Languages /></Reveal>
      {/* 6. Technical depth */}
      <Reveal id="gpu"><GpuHighlight /></Reveal>
      {/* 7. Social proof */}
      <Reveal id="global"><GlobalPresence /></Reveal>
      {/* 7b. Testimonials */}
      <Reveal id="reviews"><Testimonials /></Reveal>
      {/* 8. Buy decision */}
      <Reveal id="pricing"><Pricing /></Reveal>
      <Divider />
      {/* 9. Get in touch */}
      <Reveal id="contact"><Contact /></Reveal>
    </div>
  )
}
