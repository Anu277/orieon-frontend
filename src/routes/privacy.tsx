import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection as S } from "@/components/site/LegalPage";
export const Route=createFileRoute("/privacy")({
  head:()=>({meta:[
    {title:"Privacy Policy · Orieon"},
    {name:"description",content:"How Orieon handles local media processing, account information, device data, payments and service providers."},
    {property:"og:title",content:"Orieon Privacy Policy"},
    {property:"og:description",content:"What stays on your device, what the service needs and how your information is protected."},
    {property:"og:type",content:"website"},
    {property:"og:url",content:"https://orieon.in/privacy"},
    {name:"twitter:card",content:"summary_large_image"},
  ],links:[{rel:"canonical",href:"https://orieon.in/privacy"}]}),component:Privacy});
function Privacy(){return <LegalPage title="Privacy policy" updated="Last updated · 3 November 2026" intro="What stays on your device, what the service needs, and how your information is protected.">
  <S title="Local processing"><p>Your video and audio files, subtitles, translations, summaries, search indexes, model files, AI conversations, and playback preferences remain on your device. They are not uploaded for AI processing.</p></S>
  <S title="Account and device data"><p>Account services collect the information needed for authentication, recovery and licence delivery, including your email address. Device hardware and benchmark information may be used to bind licences, enforce device limits and recommend suitable local models.</p></S>
  <S title="Payments"><p>Payments are processed by the provider identified at checkout. Orieon retains the order, plan, amount, status and licence records needed to provide access, accounting and support, but does not receive complete payment credentials.</p></S>
  <S title="Service providers"><p>Orieon may use service providers for hosting, transactional email, payment processing, security and support. Only information needed to provide each service is shared. The active providers will be reflected in this policy when they change.</p></S>
  <S title="Your rights"><p>You may request access, correction, erasure, consent withdrawal, or grievance redressal under applicable Indian data-protection law. Email <a href="mailto:hello@orieon.in">hello@orieon.in</a>. Required financial records may be retained where law requires it.</p></S>
  <S title="Retention and security"><p>Account and device data is retained while the account is active. Security records, support requests, and issue reports are limited to operational retention periods. Reasonable technical controls and rate limits protect the service.</p></S>
  <S title="Children and jurisdiction"><p>Orieon is intended for adults aged 18 or older. This policy is governed by Indian law, with disputes subject to the courts at Huzurabad, Telangana.</p></S>
</LegalPage>}
