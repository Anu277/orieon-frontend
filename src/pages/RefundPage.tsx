import LegalLayout, { Section } from '../components/LegalLayout'

export default function RefundPage() {
  return (
    <LegalLayout title="Refund Policy" date="Last updated: July 2026">

      <Section title="Seller identity">
        <p>Orieon is sold by Anurag, an individual based in India (not yet a registered company). Contact for billing and refund queries: <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a>.</p>
      </Section>

      <Section title="Overview">
        <p>Orieon is a digital software product. Due to the nature of digital goods, all sales are generally final. However, we handle refund requests fairly and on a case-by-case basis. Where a free trial is available, we strongly encourage you to use it before subscribing, if you tried the product during a trial period, refund eligibility is more limited.</p>
      </Section>

      <Section title="Eligibility for refunds">
        <p>You may be eligible for a refund if:</p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>You were charged but did not receive access to your subscription</li>
          <li>You experienced a critical technical issue that we were unable to resolve within a reasonable time</li>
          <li>You were charged more than once for the same subscription period (duplicate charge)</li>
          <li>You request a refund within 7 days of your first purchase</li>
          <li>The account holder was under 18 years of age at the time of purchase. Under Indian law a minor cannot enter into a binding contract, so any payment made by a minor is refunded in full regardless of usage or how much time has passed, once we are able to verify the account holder's age</li>
        </ul>
      </Section>

      <Section title="Non-refundable situations">
        <p>Refunds will not be issued if:</p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>You changed your mind more than 7 days after purchase</li>
          <li>Your device does not meet the minimum system requirements (check the <a href="/downloads#requirements" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">requirements page</a> before purchasing)</li>
          <li>More than 30 days have passed since the purchase date</li>
          <li>Your account was suspended for tampering, license forgery, piracy, or bypassing security mechanisms, see "Account bans" below</li>
        </ul>
      </Section>

      <Section title="Account bans">
        <p>If your account is suspended for a conduct violation, such as abusive or spam content in reviews and issue reports, sharing credentials, or other breaches of our Terms of Service, any active paid plan is refunded on a pro-rated basis for unused days. For example, if you used 15 days of a 30-day plan before the ban, the remaining 15 unused days are refunded, roughly 50% of what you paid. A banned account cannot be reactivated or used to purchase again.</p>
        <p className="mt-3">This pro-rating does not apply to bans resulting from tampering with the application, forging or cracking licenses, or otherwise bypassing security mechanisms, those result in immediate suspension with no refund, per our <a href="/terms" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">Terms of Service</a>.</p>
      </Section>

      <Section title="International purchases (Paddle)">
        <p>Purchases made via Paddle (outside India) are subject to Paddle's refund policy as the Merchant of Record. Paddle handles tax compliance and payment processing for international customers. Refund requests for Paddle transactions should be directed to us at <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a> and we will coordinate with Paddle on your behalf.</p>
      </Section>

      <Section title="How to request a refund">
        <p>To request a refund, contact us at <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a> with:</p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>Your registered email address</li>
          <li>Your payment transaction ID or order number</li>
          <li>A clear description of the reason for your request</li>
        </ul>
        <p className="mt-3">Meeting the eligibility criteria above does not guarantee an automatic refund. Every request is reviewed individually based on the reason provided, and we may ask follow-up questions before making a decision. We aim to respond to all refund requests within 3 business days, though a final decision may take longer if we need more information from you.</p>
      </Section>

      <Section title="Processing">
        <p>Approved refunds are processed back to the original payment method. Processing time depends on your bank or payment provider and typically takes 5–10 business days to appear on your statement.</p>
      </Section>

      <Section title="Governing law & jurisdiction">
        <p>This policy is governed by the laws of India, including the Consumer Protection Act, 2019 and Consumer Protection (E-Commerce) Rules, 2020. Any disputes are subject to the exclusive jurisdiction of the courts at Huzurabad, Telangana.</p>
      </Section>

      <Section title="Contact">
        <p>For any billing questions: <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a></p>
      </Section>

    </LegalLayout>
  )
}

