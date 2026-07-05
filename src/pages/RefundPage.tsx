import LegalLayout, { Section } from '../components/LegalLayout'

export default function RefundPage() {
  return (
    <LegalLayout title="Refund Policy" date="Last updated: May 2026">

      <Section title="Overview">
        <p>Orieon is a digital software product. Due to the nature of digital goods, all sales are generally final. However, we handle refund requests fairly and on a case-by-case basis. Where a free trial is available, we strongly encourage you to use it before subscribing, if you tried the product during a trial period, refund eligibility is more limited.</p>
      </Section>

      <Section title="Eligibility for refunds">
        <p>You may be eligible for a refund if:</p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>You were charged but did not receive access to your subscription</li>
          <li>You experienced a critical technical issue that we were unable to resolve within a reasonable time</li>
          <li>You were charged more than once for the same subscription period (duplicate charge)</li>
          <li>You request a refund within 7 days of your first purchase and have not used Pro features after the trial ended</li>
        </ul>
      </Section>

      <Section title="Non-refundable situations">
        <p>Refunds will not be issued if:</p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>You used Pro features during a free trial before subscribing and then changed your mind</li>
          <li>You changed your mind after actively using the product post-purchase</li>
          <li>Your device does not meet the minimum system requirements (check the <a href="/downloads#requirements" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">requirements page</a> before purchasing)</li>
          <li>Your account was suspended due to a violation of our Terms of Service</li>
          <li>More than 30 days have passed since the purchase date</li>
        </ul>
      </Section>

      <Section title="International purchases (Paddle)">
        <p>Purchases made via Paddle (outside India) are subject to Paddle's refund policy as the Merchant of Record. Paddle handles tax compliance and payment processing for international customers. Refund requests for Paddle transactions should be directed to us at <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a> and we will coordinate with Paddle on your behalf.</p>
      </Section>

      <Section title="How to request a refund">
        <p>To request a refund, contact us at <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a> with:</p>
        <ul className="list-disc list-inside space-y-1 mt-2">
          <li>Your registered email address</li>
          <li>Your payment transaction ID or order number</li>
          <li>A brief description of the reason for your request</li>
        </ul>
        <p className="mt-3">We aim to respond to all refund requests within 3 business days.</p>
      </Section>

      <Section title="Processing">
        <p>Approved refunds are processed back to the original payment method. Processing time depends on your bank or payment provider and typically takes 5–10 business days to appear on your statement.</p>
      </Section>

      <Section title="Contact">
        <p>For any billing questions: <a href="mailto:hello@orieon.in" className="text-[#FF4D00] hover:text-[#FF6A20] transition-colors">hello@orieon.in</a></p>
      </Section>

    </LegalLayout>
  )
}

