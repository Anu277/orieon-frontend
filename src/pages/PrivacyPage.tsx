import LegalLayout, { Section } from '../components/LegalLayout'

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" date="Last updated: July 2026">

      <Section title="Overview">
        <p>Orieon is a desktop video player with AI-powered transcription, translation, and search. All AI processing runs locally on your machine, no video, audio, or subtitle content is ever sent to any server. This policy explains what data we do collect, why, and how we protect it, and describes your rights under India's Digital Personal Data Protection Act, 2023 (DPDPA) and the Information Technology Act, 2000.</p>
      </Section>

      <Section title="Who we are">
        <p>Orieon is operated by an individual developer based in India (not yet a registered company). For the purposes of data protection law, this individual is the "Data Fiduciary" responsible for your personal data.</p>
      </Section>

      <Section title="Consent">
        <p>By checking "I agree to the Terms of Service and Privacy Policy" during account creation in the Orieon desktop app, you give specific, informed consent to the collection and processing of your personal data as described in this policy. We record the date, time, and policy version you consented to. You may withdraw consent at any time by requesting account deletion (see "Your rights" below), though withdrawing consent will end your ability to use account-based features.</p>
      </Section>

      <Section title="What stays on your device">
        <p>Your video and audio files, generated subtitles, translations, summaries, AI search indexes, model files, conversation history with Orin AI, and playback preferences never leave your machine. None of this is transmitted to any server at any time.</p>
      </Section>

      <Section title="Account data we collect">
        <p>When you create an account we collect your email address for authentication, password recovery, and license delivery. Your password is stored as a bcrypt hash, we cannot read it. We also determine your country from your IP address at signup for regional pricing and analytics, we do not store your full IP address permanently. You may choose an avatar from our built-in preset collection, this selection (a URL referencing the preset image) is stored on your account; we do not support uploading a personal photo.</p>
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
        <p>Reviews and feedback are tied to your device ID rather than your email for anonymity. When you submit an issue report, the app automatically attaches recent app log excerpts from your device (containing diagnostic information such as app actions and errors, not your video/audio content) along with your bug description, optional context, optionally a screenshot, and your device ID, all for debugging purposes only. Log excerpts and screenshots attached to issue reports are stored in our cloud storage (Cloudflare R2) and are not publicly accessible.</p>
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

      <Section title="Cross-border data transfer">
        <p>Some of our service providers store or process data outside India: Neon (database hosting) and Cloudflare (CDN and file storage) may store data on servers located outside India depending on their infrastructure. Razorpay processes India payments domestically; Paddle, our international Merchant of Record, processes payments outside India as required to fulfil international orders. We only share the minimum data necessary with these providers to operate the service described in this policy.</p>
      </Section>

      <Section title="Data retention">
        <p>Account and device data is retained while your account is active. Security alerts are kept for 90 days then purged. Support messages and issue reports are purged after 60 days. Benchmark data is retained indefinitely to avoid re-running tests on reinstall. Payment records are retained for as long as required under applicable Indian tax and financial record-keeping law, even after account deletion, but are anonymised where the law permits.</p>
      </Section>

      <Section title="Your rights">
        <p>Under the DPDPA, you have the right to:</p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li><strong className="text-slate-600">Access</strong> a summary of the personal data we hold about you</li>
          <li><strong className="text-slate-600">Correction</strong> of inaccurate or incomplete personal data</li>
          <li><strong className="text-slate-600">Erasure</strong> of your personal data once it is no longer needed for the purpose it was collected</li>
          <li><strong className="text-slate-600">Withdraw consent</strong> at any time, without affecting the lawfulness of processing before withdrawal</li>
          <li><strong className="text-slate-600">Grievance redressal</strong> through our Grievance Officer (see below) before approaching the Data Protection Board of India</li>
          <li><strong className="text-slate-600">Nominate</strong> another individual to exercise these rights on your behalf in the event of your death or incapacity</li>
        </ul>
        <p className="mt-3">To exercise any of these rights, or to request deletion of your account and all associated data, email us. On deletion, your account, devices, licenses, benchmark data, and any attached files are permanently removed. Payment records are retained only as required by law, and anonymised where possible. To remove local data, uninstall Orieon and delete the <code className="text-[#FF4D00]/80 bg-white/[0.05] px-1.5 py-0.5 rounded text-[13px]">%APPDATA%\Orieon</code> folder.</p>
      </Section>

      <Section title="Grievance Officer">
        <p>In accordance with the Information Technology Act, 2000 and the DPDPA, the Grievance Officer for Orieon is:</p>
        <p className="mt-2">
          <strong className="text-slate-600">Name:</strong> Anurag<br />
          <strong className="text-slate-600">Email:</strong> <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a>
        </p>
        <p className="mt-3">We aim to acknowledge grievances within 48 hours and resolve them within 30 days, in line with statutory timelines.</p>
      </Section>

      <Section title="Children">
        <p>Orieon is not intended for users under 18 years of age, in line with the DPDPA's definition of a child. We do not knowingly collect data from children. We do not currently collect date of birth or otherwise verify age at signup, by creating an account you are representing that you are 18 or older. If we become aware that an account belongs to someone under 18, that account and its data will be deleted.</p>
      </Section>

      <Section title="Governing law">
        <p>This policy is governed by the laws of India. Any disputes relating to this policy are subject to the exclusive jurisdiction of the courts at Huzurabad, Telangana.</p>
      </Section>

      <Section title="Changes">
        <p>We may update this policy as features evolve. Significant changes will be communicated via in-app notification, and the "Last updated" date at the top of this page will change. Where a change materially affects how we use your data, we will ask for fresh consent where required by law.</p>
      </Section>

      <Section title="Contact">
        <p>Privacy questions or data deletion requests: <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a></p>
      </Section>

    </LegalLayout>
  )
}


