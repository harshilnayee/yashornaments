import { BRAND, PRIMARY_PHONE, SOCIAL, ADDRESS, getTelLink, getWhatsAppLink } from '../data/constants'
import { BUSINESS_HOURS, isBusinessOpen } from '../utils/businessHours'
import { PhoneIcon, WhatsAppIcon, InstagramIcon, FacebookIcon, MapPinIcon } from './icons/Icons'

const whatsappMessage = 'Hello Yash Ornaments, I would like to inquire about your gold jewellery.'

export function SiteHeader() {
  const open = isBusinessOpen()

  return (
    <div className="fixed top-4 left-0 right-0 z-50 mx-4 sm:mx-8 lg:mx-10">
      <header className="bg-ivory-50/70 backdrop-blur-md text-ink border border-ivory-200/30 shadow-[0_8px_32px_rgba(28,27,24,0.03)] px-6 py-4.5">
        {/* Brand and Actions Row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          
          {/* Logo & Brand Details */}
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt=""
              className="h-10 w-10 shrink-0 object-contain transition-transform duration-300 hover:scale-105"
              width={48}
              height={48}
              fetchPriority="high"
            />
            <div className="min-w-0">
              <p className="font-display text-xl tracking-wider text-ink sm:text-2xl leading-none">
                {BRAND.name}
              </p>
              <p className="mt-1.5 text-[9px] font-medium tracking-[0.2em] text-gold-500 uppercase sm:text-[10px]">
                Premium Gold Jewellery · Manek Chowk, Ahmedabad
              </p>
            </div>
          </div>

          {/* Actions & Socials */}
          <div className="flex items-center justify-between sm:justify-end gap-5">
            {/* Status Pill */}
            <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-ink-muted uppercase">
              <span className={`h-1.5 w-1.5 rounded-full ${open ? 'bg-emerald-400' : 'bg-gold-500'}`} />
              <span>{open ? 'Open now' : 'Closed'}</span>
            </div>

            {/* Separator */}
            <span className="hidden h-3 w-px bg-ivory-200/60 sm:block" aria-hidden="true" />

            {/* Social & Contact Actions */}
            <div className="flex items-center gap-2.5">
              <a
                href={getTelLink(PRIMARY_PHONE)}
                className="flex h-8 w-8 items-center justify-center text-ink/75 hover:text-gold-500 transition-colors duration-300 active:scale-90"
                aria-label="Call Yash Ornaments"
              >
                <PhoneIcon className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center text-ink/75 hover:text-gold-500 transition-colors duration-300 active:scale-90"
                aria-label="Follow Yash Ornaments on Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center text-ink/75 hover:text-gold-500 transition-colors duration-300 active:scale-90"
                aria-label="Follow Yash Ornaments on Facebook"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={ADDRESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-8 w-8 sm:w-auto items-center justify-center gap-1.5 border border-gold-500/30 text-gold-600 bg-transparent hover:bg-gold-500 hover:text-navy-950 transition-all duration-300 sm:px-3.5 text-[10px] font-semibold uppercase tracking-wider active:scale-95"
              >
                <MapPinIcon className="h-4 w-4 sm:h-3.5 sm:w-3.5 text-gold-500 transition-colors" />
                <span className="hidden sm:inline">Location</span>
              </a>
              <a
                href={getWhatsAppLink(PRIMARY_PHONE, whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-8 w-8 sm:w-auto items-center justify-center gap-1.5 border border-ink text-ink bg-transparent hover:bg-ink hover:text-ivory-50 transition-all duration-300 sm:px-3.5 text-[10px] font-semibold uppercase tracking-wider active:scale-95"
              >
                <WhatsAppIcon className="h-4 w-4 sm:h-3 sm:w-3 text-[#25D366] transition-colors" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            </div>
          </div>

        </div>
      </header>
    </div>
  )
}
