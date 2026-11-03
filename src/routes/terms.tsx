import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection as S } from "@/components/site/LegalPage";
export const Route=createFileRoute("/terms")({
  head:()=>({meta:[
    {title:"Terms of Service · Orieon"},
    {name:"description",content:"Terms governing Orieon accounts, plans, licences, device limits and acceptable use."},
    {property:"og:title",content:"Orieon Terms of Service"},
    {property:"og:description",content:"Terms governing accounts, plans, licences and acceptable use of Orieon."},
    {property:"og:type",content:"website"},
    {property:"og:url",content:"https://orieon.in/terms"},
    {name:"twitter:card",content:"summary_large_image"},
  ],links:[{rel:"canonical",href:"https://orieon.in/terms"}]}),component:Terms});
function Terms(){return <LegalPage title="Terms of service" updated="Last updated · 3 November 2026" intro="The terms governing accounts, plans, licences, and acceptable use of Orieon.">
  <S title="Acceptance and accounts"><p>Creating an account and accepting these terms forms an agreement with Anurag Bheemani, operating Orieon. Keep credentials secure, provide accurate information, and remain responsible for activity under your account.</p></S>
  <S title="Plans, trials, and licences"><p>The free tier includes core playback. Paid plans unlock AI features. Trial duration and regional pricing are shown at signup. Licences and activation codes are tied to an account and may not be transferred, shared, or resold.</p></S>
  <S title="Device limits"><p>Licences use a hardware fingerprint and may register up to five devices per account. Contact support when replacing hardware. Attempts to circumvent these limits may lead to suspension.</p></S>
  <S title="Acceptable use"><p>You may use Orieon personally or commercially, but may not reverse engineer, redistribute, resell, forge licences, bypass security, access another user’s data, or use the product for unlawful activity.</p></S>
  <S title="Intellectual property"><p>Orieon’s original code, design, binaries, backend, and integrations are proprietary. Outputs you create remain yours. Bundled open-source models and libraries retain their respective licences.</p></S>
  <S title="Warranty and liability"><p>The software is provided as-is. Accuracy varies with language, audio quality, and hardware. To the extent permitted by law, indirect or consequential damages are excluded.</p></S>
  <S title="Governing law"><p>These terms are governed by Indian law and the courts at Huzurabad, Telangana. Questions and grievances can be sent to <a href="mailto:hello@orieon.in">hello@orieon.in</a>.</p></S>
</LegalPage>}
