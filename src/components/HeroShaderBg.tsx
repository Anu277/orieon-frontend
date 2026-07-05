import { Dithering } from '@paper-design/shaders-react'

/**
 * Animated dithering shader used as a subtle background accent behind the hero.
 * Kept light + orange-tinted (not the dark blue demo) so the site's light theme
 * and dark hero text stay intact. Top-weighted + white masks so the grain sits
 * behind the headline and fades out before the carousel.
 */
export default function HeroShaderBg() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[70%] overflow-hidden" aria-hidden="true">
      {/* colorBack = page white so it blends seamlessly; colorFront = brand accent
          so the dither reads as soft orange grain. offsetX 0 keeps it centered. */}
      <div className="absolute inset-0 opacity-[0.4]">
        <Dithering
          style={{ width: '100%', height: '100%' }}
          colorBack="#ffffff"
          colorFront="#FF5A1F"
          shape="simplex"
          type="8x8"
          size={1}
          speed={0.5}
          scale={2.1}
          offsetX={0}
        />
      </div>

      {/* Soft white veil behind the headline so text stays crisp, grain still
          visible around the edges. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_58%_at_50%_36%,rgba(255,255,255,0.78)_0%,rgba(255,255,255,0.28)_55%,transparent_100%)]" />

      {/* Hard fade to white at the bottom so nothing spills onto the carousel. */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-white" />
    </div>
  )
}
