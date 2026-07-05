import LegalLayout, { Section } from '../components/LegalLayout'

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" date="Last updated: May 2026">

      <Section title="Overview">
        <p>Orieon is a desktop video player with AI-powered transcription, translation, and search. All AI processing runs locally on your machine, no video, audio, or subtitle content is ever sent to any server. This policy explains what data we do collect, why, and how we protect it.</p>
      </Section>

      <Section title="What stays on your device">
        <p>Your video and audio files, generated subtitles, translations, summaries, AI search indexes, model files, conversation history with Orin AI, and playback preferences never leave your machine. None of this is transmitted to any server at any time.</p>
      </Section>

      <Section title="Account data we collect">
        <p>When you create an account we collect your email address for authentication, password recovery, and license delivery. Your password is stored as a bcrypt hash, we cannot read it. We also determine your country from your IP address at signup for regional pricing and analytics, we do not store your full IP address permanently.</p>
      </Section>

      <Section title="Device & hardware data we collect">
        <p>To bind your license and optimise AI model selection, we collect a hardware fingerprint derived from your BIOS serial, machine GUID, CPU identifier, and GPU identifier. We also store your CPU model and core count, GPU name and VRAM, total RAM, device manufacturer, device model name, and OS version. This is used solely to bind licenses to your device (up to 5 devices per account) and to restore benchmark results on reinstall so you do not need to re-run the performance test.</p>
      </Section>

      <Section title="Performance benchmark data">
        <p>On first run, Orieon benchmarks your hardware to determine the best AI model settings. The result, including CPU model, GPU name, GPU VRAM, total RAM, device manufacturer, device model, transcription speed (RTF), and translation speed, is saved to your device record in our database. Only your best benchmark result is kept per device. This data is used to understand the hardware range our users have, improve default model recommendations, and restore settings on reinstall without re-running the test.</p>
      </Section>

      <Section title="Usage data we collect">
        <p>We log app start events (timestamp and app version) to track active users, login timestamps for session management and security monitoring, and site visit events (page loads) for analytics. Site visits are deduplicated by IP and day, we do not build per-user browsing profiles.</p>
      </Section>

      <Section title="Payment data">
        <p>Payments are processed by Razorpay (India) or Paddle (international). We never see or store your card number, CVV, UPI PIN, or bank details. We store only the order ID and payment ID, the plan selected and amount paid, payment status, and the activation code generated from your payment. For international purchases, Paddle acts as the Merchant of Record and handles tax compliance in your country. Activation codes are single-use and tied to your account.</p>
      </Section>

      <Section title="User-submitted data">
        <p>Reviews and feedback are tied to your device ID rather than your email for anonymity. Issue reports include a bug description, optional context, and optionally a screenshot, along with your device ID for debugging purposes. Screenshots attached to issue reports are stored in our cloud storage (Cloudflare R2) and are not publicly accessible.</p>
      </Section>

      <Section title="Security monitoring">
        <p>To protect against abuse we log failed login attempts, rate limit violations, tamper detection events, and license validation failures. This data is used solely for security purposes and is never shared with third parties.</p>
      </Section>

      <Section title="Third-party services">
        <p>We use the following third-party services:</p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li><strong className="text-slate-600">Razorpay</strong>, payment processing (India)</li>
          <li><strong className="text-slate-600">Paddle</strong>, payment processing and tax compliance (international)</li>
          <li><strong className="text-slate-600">Resend</strong>, transactional email delivery</li>
          <li><strong className="text-slate-600">Neon</strong>, managed PostgreSQL database hosting</li>
          <li><strong className="text-slate-600">Cloudflare</strong>, CDN, DDoS protection, and file storage for issue report attachments</li>
          <li><strong className="text-slate-600">ip-api.com</strong>, country-level geolocation at signup and site visit only. No personal data beyond your IP is sent, and it is not retained.</li>
        </ul>
      </Section>

      <Section title="Data retention">
        <p>Account and device data is retained while your account is active. Security alerts are kept for 90 days then purged. Support messages and issue reports are purged after 60 days. Benchmark data is retained indefinitely to avoid re-running tests on reinstall. Payment records are retained indefinitely for legal and tax compliance.</p>
      </Section>

      <Section title="Your rights">
        <p>You can request deletion of your account and all associated data at any time by emailing us. On deletion, your account, devices, licenses, benchmark data, and any attached files are permanently removed. Payment records are retained for legal compliance but anonymised. To remove local data, uninstall Orieon and delete the <code className="text-[#FF4D00]/80 bg-white/[0.05] px-1.5 py-0.5 rounded text-[13px]">%APPDATA%\Orieon</code> folder.</p>
      </Section>

      <Section title="Children">
        <p>Orieon is not intended for users under 13 years of age. We do not knowingly collect data from children.</p>
      </Section>

      <Section title="Changes">
        <p>We may update this policy as features evolve. Significant changes will be communicated via in-app notification.</p>
      </Section>

      <Section title="Contact">
        <p>Privacy questions or data deletion requests: <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a></p>
      </Section>

    </LegalLayout>
  )
}


