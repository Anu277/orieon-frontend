import LegalLayout, { Section } from '../components/LegalLayout'

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" date="Last updated: July 2026">

      <Section title="Seller identity">
        <p>Orieon is operated by Anurag, an individual based in India (not yet a registered company). For any queries regarding this service, contact <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a>.</p>
      </Section>

      <Section title="Acceptance">
        <p>By checking "I agree to the Terms of Service and Privacy Policy" and creating an account, you agree to these terms. If you do not agree, do not use the software. Accounts can only be created from within the Orieon desktop app, we record the date, time, and version of these terms you accepted.</p>
      </Section>

      <Section title="Account">
        <p>You must create an account to use Orieon. You are responsible for providing accurate information, keeping your password secure, and all activity that occurs under your account. Accounts that violate these terms may be suspended or terminated. For conduct-related violations (see Acceptable Use), any refund owed on an active paid plan is pro-rated for unused days as described in our <a href="/refund" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">Refund Policy</a>; a banned account cannot be reactivated or used to purchase again.</p>
      </Section>

      <Section title="Pricing & plans">
        <p>Orieon offers a free tier with core playback features. Pro plans unlock AI features (transcription, translation, summarisation, search). We may offer a free trial period for Pro features, the duration and availability of any trial is shown on the pricing page at time of signup and may change. If pricing changes materially, existing paying subscribers will be notified in advance and given fair transition options. All payments are final except where required by law or as described in our Refund Policy.</p>
      </Section>

      <Section title="Free trial">
        <p>Where a free trial is offered, you get full access to Pro features for the stated trial period before payment is required. At the end of the trial, your account reverts to the free tier unless you subscribe. We reserve the right to modify, shorten, or end the trial offer at any time for new signups, existing trial users are not affected mid-trial.</p>
      </Section>

      <Section title="Device binding & limits">
        <p>Your license is bound to your device's hardware fingerprint. Each account may register up to 5 devices. Licenses are non-transferable between accounts. If you replace a device, contact us to release a slot. Attempting to circumvent device limits will result in account suspension.</p>
      </Section>

      <Section title="Activation codes">
        <p>Pro licenses are delivered via single-use activation codes tied to your account. Activation codes may not be resold, shared, or transferred. Codes generated from fraudulent payments will be revoked.</p>
      </Section>

      <Section title="Acceptable use">
        <p>You may use Orieon for personal and commercial purposes. You must not:</p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>Reverse engineer, decompile, or disassemble the software</li>
          <li>Redistribute, resell, or sublicense Orieon or any part of it</li>
          <li>Tamper with or bypass licensing, activation, or security mechanisms</li>
          <li>Use the software for any illegal purpose</li>
          <li>Share account credentials or activation codes</li>
          <li>Attempt to access other users' data</li>
          <li>Create fake or cracked builds of Orieon</li>
          <li>Submit reviews or issue reports containing hate speech, harassment, threats, spam, or explicit/inappropriate screenshots</li>
          <li>Include passwords, license keys, or other sensitive personal data in screenshots you submit to us</li>
        </ul>
      </Section>

      <Section title="Security & tamper detection">
        <p>Orieon includes integrity and tamper detection mechanisms. Tampering with the application binary, forging license keys, or attempting to bypass security mechanisms may result in immediate account suspension, license revocation without refund, and your device fingerprint being permanently flagged.</p>
      </Section>

      <Section title="Intellectual property">
        <p>Orieon is proprietary software protected under the Indian Copyright Act, 1957. All rights reserved. The AI models bundled with Orieon, Whisper, MarianMT, Qwen, ONNX Runtime, are open-source and subject to their respective licenses (see the <a href="/license" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">License page</a>). Content you create with Orieon, such as subtitles and translations, belongs to you.</p>
        <p>Any video clips, images, film footage, or other third-party media shown in screenshots, demos, or promotional material on this website or in the application are used purely for illustrative and demonstration purposes. All such content remains the property of its respective copyright owners. Orieon does not claim ownership of, is not affiliated with, and does not endorse or represent any of the third-party works depicted.</p>
      </Section>

      <Section title="Support">
        <p>We aim to respond to support requests within a reasonable time. Support messages and issue reports are retained for up to 60 days and then purged. Pro subscribers receive priority support.</p>
      </Section>

      <Section title="Disclaimer">
        <p>Orieon is provided as-is without warranty of any kind. We do not guarantee specific transcription or translation accuracy, uninterrupted availability, or compatibility with all hardware or video formats. Accuracy varies by language, audio quality, and hardware. Check the system requirements page before purchasing.</p>
      </Section>

      <Section title="Limitation of liability">
        <p>To the maximum extent permitted by applicable law, Orieon and its creators shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of the software.</p>
      </Section>

      <Section title="Governing law & jurisdiction">
        <p>These terms are governed by the laws of India. Any disputes arising from these terms or your use of Orieon are subject to the exclusive jurisdiction of the courts at Huzurabad, Telangana.</p>
      </Section>

      <Section title="Grievance Officer">
        <p>For complaints or grievances regarding these terms, contact our Grievance Officer, Anurag, at <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a>. See our <a href="/privacy" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">Privacy Policy</a> for details on data-related grievances.</p>
      </Section>

      <Section title="Changes">
        <p>We may update these terms as the product evolves. Significant changes will be communicated via in-app notification. Continued use after changes constitutes acceptance.</p>
      </Section>

      <Section title="Contact">
        <p><a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a></p>
      </Section>

    </LegalLayout>
  )
}

