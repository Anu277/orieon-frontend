import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection as S } from "@/components/site/LegalPage";
export const Route=createFileRoute("/refund")({
  head:()=>({meta:[
    {title:"Refund Policy · Orieon"},
    {name:"description",content:"How Orieon reviews refund requests and handles payment-provider processing."},
    {property:"og:title",content:"Orieon Refund Policy"},
    {property:"og:description",content:"How refund requests and payment-provider processing are handled."},
    {property:"og:type",content:"website"},
    {property:"og:url",content:"https://orieon.in/refund"},
    {name:"twitter:card",content:"summary_large_image"},
  ],links:[{rel:"canonical",href:"https://orieon.in/refund"}]}),component:Refund});
function Refund(){return <LegalPage title="Refund policy" updated="Last updated · 3 November 2026" intro="How refund requests and payment-provider processing are handled.">
  <S title="Overview"><p>Refund requests are reviewed according to the checkout terms, the payment provider’s rules and applicable consumer law. Use any available trial and review the system requirements before purchasing.</p></S>
  <S title="Situations to report"><ul className="list-disc space-y-2 pl-5"><li>Payment completed but access was not delivered.</li><li>A duplicate or unauthorised charge occurred.</li><li>A critical technical problem could not be resolved.</li><li>The purchase otherwise qualifies for a refund under applicable law or the checkout terms.</li></ul></S>
  <S title="Payment-provider processing"><p>Approved refunds are sent through the payment provider used at checkout and return to the original payment method. Processing time depends on that provider and your financial institution.</p></S>
  <S title="Requesting a refund"><p>Email <a href="mailto:hello@orieon.in">hello@orieon.in</a> with the registered email, transaction or order number, and the reason for the request. Do not send card numbers, bank credentials or security codes.</p></S>
</LegalPage>}
