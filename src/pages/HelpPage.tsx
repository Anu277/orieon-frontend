import LegalLayout, { Section } from '../components/LegalLayout'

export default function HelpPage() {
  return (
    <LegalLayout title="Help Center" subtitle="Answers to common questions about Orieon.">
      <Section title="Getting Started">
        <p>Download Orieon from the <a href="/downloads" className="text-accent hover:underline">Downloads page</a>. Create a free account, install the app, and you're ready to import your first video.</p>
      </Section>
      <Section title="How do I transcribe a video?">
        <p>Open Orieon, click "Import Video" or drag & drop any video file. Select a Whisper model (Small is recommended for first-time use), then click Transcribe. Subtitles appear in seconds.</p>
      </Section>
      <Section title="Does Orieon work without internet?">
        <p>Yes. Once models are downloaded, everything runs fully offline. No video, audio, or transcript data ever leaves your device.</p>
      </Section>
      <Section title="Which video formats are supported?">
        <p>MP4, MKV, AVI, MOV, WebM, FLV, and most other common formats via FFmpeg.</p>
      </Section>
      <Section title="How do I activate Pro?">
        <p>Visit the Pricing section on the homepage, choose a plan, and complete checkout. Your license activates automatically on the email you used to sign up.</p>
      </Section>
      <Section title="Still need help?">
        <p>Email us at <a href="mailto:hello@orieon.in" className="text-accent hover:underline">hello@orieon.in</a> or use the <a href="/contact" className="text-accent hover:underline">Contact page</a>.</p>
      </Section>
    </LegalLayout>
  )
}
