import LegalLayout, { Section } from '../components/LegalLayout'
import { ExternalLink } from 'lucide-react'

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-[#FF4D00]/80 hover:text-[#FF4D00] underline underline-offset-2 transition-colors"
    >
      {children}
      <ExternalLink className="w-3 h-3 shrink-0" />
    </a>
  )
}

const thirdParty = [
  {
    name: 'Whisper.cpp',
    license: 'MIT License',
    owner: 'ggerganov',
    licenseUrl: 'https://github.com/ggerganov/whisper.cpp/blob/master/LICENSE',
    repoUrl: 'https://github.com/ggerganov/whisper.cpp',
    note: 'Speech-to-text transcription engine.',
  },
  {
    name: 'OpenAI Whisper (model weights)',
    license: 'MIT License',
    owner: 'OpenAI',
    licenseUrl: 'https://github.com/openai/whisper/blob/main/LICENSE',
    repoUrl: 'https://github.com/openai/whisper',
    note: 'Pre-trained Whisper model weights used for transcription.',
  },
  {
    name: 'MarianMT (Helsinki-NLP)',
    license: 'MIT License',
    owner: 'Helsinki-NLP',
    licenseUrl: 'https://github.com/Helsinki-NLP/Opus-MT/blob/master/LICENSE',
    repoUrl: 'https://github.com/Helsinki-NLP/Opus-MT',
    note: 'Neural machine translation models used for subtitle translation.',
  },
  {
    name: 'llama.cpp',
    license: 'MIT License',
    owner: 'ggerganov',
    licenseUrl: 'https://github.com/ggerganov/llama.cpp/blob/master/LICENSE',
    repoUrl: 'https://github.com/ggerganov/llama.cpp',
    note: 'LLM inference engine powering Orin AI.',
  },
  {
    name: 'Qwen 2.5 (model weights)',
    license: 'Apache 2.0',
    owner: 'Alibaba / Qwen Team',
    licenseUrl: 'https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct/blob/main/LICENSE',
    repoUrl: 'https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct',
    note: 'LLM weights used for Orin AI chat and summarisation.',
  },
  {
    name: 'ONNX Runtime',
    license: 'MIT License',
    owner: 'Microsoft',
    licenseUrl: 'https://github.com/microsoft/onnxruntime/blob/main/LICENSE',
    repoUrl: 'https://github.com/microsoft/onnxruntime',
    note: 'Cross-platform ML inference runtime for translation models.',
  },
  {
    name: 'FFmpeg',
    license: 'LGPL 2.1+',
    owner: 'FFmpeg Project',
    licenseUrl: 'https://ffmpeg.org/legal.html',
    repoUrl: 'https://ffmpeg.org',
    note: 'Audio/video processing and format conversion.',
  },
  {
    name: 'Tauri',
    license: 'MIT / Apache 2.0',
    owner: 'Tauri Programme',
    licenseUrl: 'https://github.com/tauri-apps/tauri/blob/dev/LICENSE_MIT',
    repoUrl: 'https://tauri.app',
    note: 'Desktop application framework.',
  },
]

export default function LicensePage() {
  return (
    <LegalLayout title="Software License" date="Last updated: April 2026">

      <Section title="Governing law & copyright">
        <p>
          Orieon is an original work protected under the{' '}
          <ExtLink href="https://www.indiacode.nic.in/handle/123456789/1367">
            Indian Copyright Act, 1957
          </ExtLink>{' '}
          (Act No. 14 of 1957). Copyright subsists automatically upon creation of an original work, no registration is required.
          All rights vest exclusively in Anurag Bheemani.
        </p>
        <p>
          Additionally, this software constitutes a protectable work under the{' '}
          <ExtLink href="https://www.indiacode.nic.in/handle/123456789/1999">
            Information Technology Act, 2000
          </ExtLink>{' '}
          and the{' '}
          <ExtLink href="https://www.indiacode.nic.in/handle/123456789/1993">
            Trade Marks Act, 1999
          </ExtLink>{' '}
          with respect to branding and marks.
        </p>
      </Section>

      <Section title="License grant">
        <p>Orieon grants you a limited, non-exclusive, non-transferable, revocable license to use the software for personal and commercial purposes on devices you own or control.</p>
      </Section>

      <Section title="Restrictions">
        <p>You may not redistribute, resell, sublicense, or share the software with third parties. You may not reverse engineer, decompile, or disassemble any part of the software, modify or create derivative works from it, remove or alter any proprietary notices, use it to build a competing product or service, or circumvent any technical limitations or access controls.</p>
      </Section>

      <Section title="Ownership">
        <p>
          Orieon is proprietary software. All intellectual property rights, including source code, design, UI, branding,
          integration layer, backend, and documentation, remain the exclusive property of Anurag Bheemani.
          The fact that Orieon is offered free of charge does not grant any ownership, redistribution, or modification rights.
        </p>
        <p className="text-[13px] text-slate-400 italic">
          Note: Orieon utilises certain third-party AI models (Whisper, MarianMT, Qwen, etc.) which are independently
          licensed under their respective open-source licences listed below. This proprietary notice applies solely
          to Orieon's original code, UI, and integration, not to those underlying models.
        </p>
      </Section>

      <Section title="Open-source components & third-party licenses">
        <p className="mb-4">The following open-source components are used in Orieon. Each is governed by its own license, which is unaffected by this agreement.</p>
        <div className="space-y-3">
          {thirdParty.map(lib => (
            <div key={lib.name} className="rounded-xl border border-white/[0.05] bg-white/[0.02] p-4 space-y-1">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-[13px] font-semibold text-slate-700">
                    <ExtLink href={lib.repoUrl}>{lib.name}</ExtLink>
                  </p>
                  <p className="text-[12px] text-slate-400 mt-0.5">{lib.note}</p>
                </div>
                <ExtLink href={lib.licenseUrl}>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FF4D00]/10 border border-[#FF4D00]/20">
                    {lib.license}
                  </span>
                </ExtLink>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Pricing changes">
        <p>Orieon reserves the right to introduce paid tiers, change pricing, or modify feature availability at any time. Users will be notified of material changes in advance. Free-tier access may be limited, modified, or discontinued at our discretion.</p>
      </Section>

      <Section title="Termination">
        <p>This license is effective until terminated. We may terminate your license at any time if you breach these terms. Upon termination you must cease all use and delete all copies of the software.</p>
      </Section>

      <Section title="No warranty">
        <p>The software is provided as-is without warranties of any kind, express or implied. Orieon does not warrant that the software will be uninterrupted, error-free, or free of harmful components. In no event shall Orieon be liable for any indirect, incidental, special, or consequential damages arising from the use or inability to use the software.</p>
      </Section>

    </LegalLayout>
  )
}


