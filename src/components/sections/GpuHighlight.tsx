import { motion } from 'framer-motion'
import { Cpu, HelpCircle } from 'lucide-react'

export default function GpuHighlight() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          className="mb-14 text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge inline-flex gap-1.5 mb-4">
            <Cpu className="h-3.5 w-3.5" />
            GPU Acceleration
          </span>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Fast on{' '}
            <span className="text-[#76b900]">NVIDIA</span>
            {' '}and{' '}
            <span className="text-[#ed1c24]">AMD.</span>
          </h2>
          <p className="mt-4 text-[15px] text-slate-500 max-w-xl mx-auto">
            Both GPU families are auto-detected. No manual config. CPU fallback keeps every machine covered.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* NVIDIA */}
          <motion.div
            className="rounded-2xl border border-[#76b900]/20 bg-[#f6fbe8] p-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <div className="flex items-start justify-between">
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">CUDA</p>
              <span className="rounded-full border border-[#76b900]/30 bg-[#76b900]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#5a8c00]">
                CUDA Accelerated
              </span>
            </div>
            <h3 className="mt-2 text-3xl font-extrabold text-[#4a7800]">NVIDIA</h3>
            <p className="mt-4 text-[13px] leading-relaxed text-slate-600">
              Tensor Cores and CUDA streaming deliver maximum throughput on GeForce and RTX cards.
            </p>

            <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#76b900]/10 border border-[#76b900]/20 px-4 py-3">
              <span className="text-2xl font-extrabold tracking-tight text-[#4a7800]">0.08-0.20×</span>
              <span className="text-[11px] text-slate-500">RTF on RTX 3060+</span>
              <HelpCircle className="ml-auto h-4 w-4 text-slate-400 flex-shrink-0" />
            </div>

            <ul className="mt-5 space-y-2">
              {['GTX 10xx / 16xx series', 'RTX 20xx / 30xx / 40xx', '4 GB+ VRAM recommended'].map(item => (
                <li key={item} className="flex items-center gap-2 text-[13px] text-slate-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#76b900] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* AMD */}
          <motion.div
            className="rounded-2xl border border-[#ed1c24]/20 bg-[#fdf0f0] p-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <div className="flex items-start justify-between">
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">VULKAN</p>
              <span className="rounded-full border border-[#ed1c24]/30 bg-[#ed1c24]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#c01018]">
                Vulkan Accelerated
              </span>
            </div>
            <h3 className="mt-2 text-3xl font-extrabold text-[#c01018]">AMD</h3>
            <p className="mt-4 text-[13px] leading-relaxed text-slate-600">
              Vulkan compute shaders unlock GPU acceleration on RX 500 and RDNA cards without extra drivers.
            </p>

            <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#ed1c24]/10 border border-[#ed1c24]/20 px-4 py-3">
              <span className="text-2xl font-extrabold tracking-tight text-[#c01018]">0.25-0.50×</span>
              <span className="text-[11px] text-slate-500">RTF on RX 580+</span>
              <HelpCircle className="ml-auto h-4 w-4 text-slate-400 flex-shrink-0" />
            </div>

            <ul className="mt-5 space-y-2">
              {['RX 400 / 500 / Vega series', 'RX 5000 / 6000 / 7000 series', '4 GB+ VRAM recommended'].map(item => (
                <li key={item} className="flex items-center gap-2 text-[13px] text-slate-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ed1c24] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* CPU Fallback bar */}
        <motion.div
          className="mt-4 flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-4"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <span className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-slate-500 flex-shrink-0">
            CPU Fallback
          </span>
          <p className="text-[13px] text-slate-500">
            No GPU? No problem. Orieon runs on CPU across all machines. GPU just makes it significantly faster.
          </p>
        </motion.div>

      </div>
    </section>
  )
}
