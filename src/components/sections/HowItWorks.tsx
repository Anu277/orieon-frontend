import { motion } from 'framer-motion'
import {
  Handle,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { Database, FileText, Languages, MessageSquare, Play, Plus, Search, Volume2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type StepData = {
  icon: LucideIcon
  step: string
  title: string
  desc: string
  primary?: boolean
}

function FlowStep({ data }: NodeProps<Node<StepData>>) {
  const Icon = data.icon

  return (
    <div className={`relative w-[218px] rounded-xl border p-4 shadow-sm ${data.primary ? 'border-accent/35 bg-orange-50' : 'border-slate-200 bg-white'}`}>
      <Handle type="target" position={Position.Top} className="!h-1.5 !w-1.5 !border-0 !bg-slate-300" />
      <Handle type="source" position={Position.Bottom} className="!h-1.5 !w-1.5 !border-0 !bg-slate-300" />
      <span className="absolute right-4 top-4 font-mono text-[10px] text-slate-300">{data.step}</span>
      <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${data.primary ? 'bg-accent/10' : 'bg-slate-100'}`}>
        <Icon className={`h-4 w-4 ${data.primary ? 'text-accent' : 'text-slate-500'}`} />
      </div>
      <h3 className="mt-3 text-[14px] font-semibold text-slate-900">{data.title}</h3>
      <p className="mt-1 text-[12px] leading-relaxed text-slate-500">{data.desc}</p>
    </div>
  )
}

const nodes: Node<StepData>[] = [
  { id: 'import', position: { x: 351, y: 0 }, data: { icon: Plus, step: '01', title: 'Import Video', desc: 'Drag & drop any video: MP4, MKV, AVI, MOV, WebM and more.' }, type: 'step' },
  { id: 'audio', position: { x: 351, y: 190 }, data: { icon: Volume2, step: '02', title: 'Audio Extraction', desc: 'FFmpeg extracts high-quality 16kHz mono audio chunks locally.' }, type: 'step' },
  { id: 'transcription', position: { x: 351, y: 380 }, data: { icon: FileText, step: '03', title: 'AI Transcription', desc: 'Whisper AI generates word-accurate subtitles in 100+ languages.', primary: true }, type: 'step' },
  { id: 'translate', position: { x: 20, y: 610 }, data: { icon: Languages, step: '04', title: 'Translate', desc: 'Xeonova translates to 21 languages, all offline.' }, type: 'step' },
  { id: 'index', position: { x: 351, y: 610 }, data: { icon: Database, step: '05', title: 'Build Index', desc: 'Creates searchable vector embeddings from your transcript.' }, type: 'step' },
  { id: 'playback', position: { x: 682, y: 610 }, data: { icon: Play, step: '06', title: 'Smart Playback', desc: 'Synced subtitles with adaptive speed, font & position.' }, type: 'step' },
  { id: 'orin', position: { x: 185, y: 820 }, data: { icon: MessageSquare, step: '07', title: 'Orin AI', desc: 'Ask questions about your video, find specific moments.', primary: true }, type: 'step' },
  { id: 'summary', position: { x: 517, y: 820 }, data: { icon: Search, step: '08', title: 'Summary', desc: 'Key points, topics & timestamps extracted automatically.', primary: true }, type: 'step' },
]

const edgeStyle = { stroke: '#cbd5e1', strokeWidth: 1.5 }
const edges: Edge[] = [
  { id: 'import-audio', source: 'import', target: 'audio', animated: true, style: edgeStyle },
  { id: 'audio-transcription', source: 'audio', target: 'transcription', animated: true, style: edgeStyle },
  { id: 'transcription-translate', source: 'transcription', target: 'translate', animated: true, style: edgeStyle },
  { id: 'transcription-index', source: 'transcription', target: 'index', animated: true, style: edgeStyle },
  { id: 'transcription-playback', source: 'transcription', target: 'playback', animated: true, style: edgeStyle },
  { id: 'index-orin', source: 'index', target: 'orin', animated: true, style: edgeStyle },
  { id: 'index-summary', source: 'index', target: 'summary', animated: true, style: edgeStyle },
]

const nodeTypes = { step: FlowStep }

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div className="text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <span className="section-badge inline-flex">Under the Hood</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">From drop to subtitles <span className="text-accent">in seconds</span></h2>
          <p className="mt-3 text-[15px] text-slate-500">Every step runs locally. No cloud, no waiting, no privacy trade-offs.</p>
        </motion.div>

        <motion.div className="relative mt-10 h-[860px] sm:h-[1000px]" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
          <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} fitView fitViewOptions={{ padding: 0.08, maxZoom: 1 }} minZoom={0.55} maxZoom={1} nodesDraggable={false} nodesConnectable={false} elementsSelectable={false} panOnDrag={false} zoomOnScroll={false} zoomOnPinch={false} zoomOnDoubleClick={false} panOnScroll={false} preventScrolling={false} proOptions={{ hideAttribution: true }} />
          <div className="absolute inset-0 z-10" style={{ touchAction: 'pan-y' }} />
        </motion.div>
      </div>
    </section>
  )
}
