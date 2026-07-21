import { useEffect, useRef, useState } from 'react'
import {
  BRAND,
  PRIMARY_PHONE,
  getTelLink,
  getWhatsAppLink,
} from '../../data/constants'
import { PhoneIcon, WhatsAppIcon } from '../icons/Icons'

const whatsappMessage =
  'Hello Yash Ornaments, I would like to inquire about your premium gold jewellery.'

const REEL_VIDEOS = [
  '/hero-video.mp4',
  '/WhatsApp Video 2026-07-21 at 11.40.24 PM.mp4',
  '/WhatsApp Video 2026-07-21 at 11.42.16 PM.mp4',
  '/WhatsApp Video 2026-07-21 at 11.42.14 PM.mp4',
  '/WhatsApp Video 2026-07-21 at 11.42.13 PM.mp4',
  '/WhatsApp Video 2026-07-21 at 11.42.09 PM.mp4',
  '/WhatsApp Video 2026-07-21 at 11.42.08 PM.mp4',
]

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [activePlayer, setActivePlayer] = useState<'A' | 'B'>('A')
  const [srcA, setSrcA] = useState(REEL_VIDEOS[0])
  const [srcB, setSrcB] = useState(REEL_VIDEOS[1])

  const transitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      const nextIndex = (currentIndex + 1) % REEL_VIDEOS.length
      const nextVideo = REEL_VIDEOS[nextIndex]

      if (activePlayer === 'A') {
        setSrcB(nextVideo)
        transitionTimeoutRef.current = setTimeout(() => {
          setActivePlayer('B')
          setCurrentIndex(nextIndex)
        }, 600)
      } else {
        setSrcA(nextVideo)
        transitionTimeoutRef.current = setTimeout(() => {
          setActivePlayer('A')
          setCurrentIndex(nextIndex)
        }, 600)
      }
    }, 4500) // Change video every 4.5 seconds

    return () => {
      clearTimeout(timer)
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current)
      }
    }
  }, [currentIndex, activePlayer])

  return (
    <section id="home" className="bg-ivory-50 section-padding !pt-32 pb-20">
      <div className="mx-auto max-w-6xl w-full">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16 items-center min-h-[70vh]">
          
          {/* Left Column - Typography & CTAs */}
          <div className="md:col-span-6 flex flex-col justify-center order-2 md:order-1">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-[1px] w-8 bg-gold-400/40" />
              <p className="text-[10px] font-semibold tracking-[0.3em] text-gold-500 uppercase">
                {BRAND.tagline}
              </p>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight text-ink">
              Where Tradition Meets <br />
              <span className="gold-shine-text font-normal">Golden Excellence</span>
            </h1>

            <p className="mt-6 max-w-lg text-[14px] leading-[1.8] text-ink-muted sm:text-[15px] font-light">
              {BRAND.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap gap-4 items-center">
              <a
                href={getWhatsAppLink(PRIMARY_PHONE, whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-ink text-ivory-50 hover:bg-gold-500 hover:text-navy-950 px-7 py-4 text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 active:scale-[0.98] shadow-sm"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                Enquire now
              </a>
              <a
                href={getTelLink(PRIMARY_PHONE)}
                className="flex items-center justify-center gap-2 border border-ink/10 text-ink bg-transparent hover:border-ink px-7 py-4 text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 active:scale-[0.98]"
              >
                <PhoneIcon className="h-3.5 w-3.5" />
                Call showroom
              </a>
            </div>
          </div>

          {/* Right Column - Cinematic Video Cross-fade Reel */}
          <div className="md:col-span-6 order-1 md:order-2">
            <div className="relative aspect-[4/5] md:aspect-[5/6] w-full overflow-hidden bg-navy-800 border border-gold-500/10 shadow-[0_25px_60px_rgba(28,27,24,0.06)] group">
              
              {/* Player A */}
              <video
                src={srcA}
                autoPlay
                muted
                loop
                playsInline
                className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                  activePlayer === 'A' ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              />

              {/* Player B */}
              <video
                src={srcB}
                autoPlay
                muted
                loop
                playsInline
                className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                  activePlayer === 'B' ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/20 via-transparent to-transparent z-20" />
              {/* Floating micro-label on the video */}
              <div className="absolute bottom-6 right-6 bg-ivory-50/10 backdrop-blur-md border border-ivory-100/10 px-3 py-1.5 text-[9px] uppercase tracking-widest text-ivory-50 font-medium z-20">
                Live Showroom Preview
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
