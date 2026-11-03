import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection as S } from "@/components/site/LegalPage";
export const Route=createFileRoute("/eula")({
  head:()=>({meta:[
    {title:"End User Licence Agreement · Orieon"},
    {name:"description",content:"The licence terms that apply when installing and using the Orieon desktop application."},
    {property:"og:title",content:"Orieon End User Licence Agreement"},
    {property:"og:description",content:"The licence granted when you install and use the Orieon desktop application."},
    {property:"og:type",content:"website"},
    {property:"og:url",content:"https://orieon.in/eula"},
    {name:"twitter:card",content:"summary_large_image"},
  ],links:[{rel:"canonical",href:"https://orieon.in/eula"}]}),component:Eula});
function Eula(){return <LegalPage title="EULA" updated="End User Licence Agreement · 3 November 2026" intro="The licence granted when you install and use the Orieon desktop application.">
  <S title="Licence grant"><p>You receive a limited, non-exclusive, non-transferable, revocable right to install and use Orieon on up to five devices you own or control for personal, educational, and commercial video work.</p></S>
  <S title="Restrictions"><p>You may not sell, rent, distribute, decompile, reverse engineer, extract proprietary code, tamper with validation, create cracked builds, or share activation codes and account credentials.</p></S>
  <S title="Ownership"><p>Orieon’s name, logo, UI, source code, binaries, backend, and integration layer remain the intellectual property of Anurag Bheemani. Generated transcripts and translations belong to you.</p></S>
  <S title="Privacy"><p>Media and AI content processing remains local. Account, device, benchmark, and activation information may be transmitted for authentication and licence validation as explained in the Privacy Policy.</p></S>
  <S title="Updates and termination"><p>Updates may change features or requirements. This agreement terminates if its terms are breached; after termination you must stop using and uninstall the software.</p></S>
  <S title="No warranty"><p>The software is provided as-is without guaranteed transcription accuracy, uninterrupted availability, or compatibility with every device and format.</p></S>
  <S title="Contact"><p>Questions about this agreement can be sent to <a href="mailto:hello@orieon.in">hello@orieon.in</a>.</p></S>
</LegalPage>}
