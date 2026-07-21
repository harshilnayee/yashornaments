import { ADDRESS, BRAND, CONTACTS, SOCIAL, getTelLink, getWhatsAppLink } from '../../data/constants'
import { BUSINESS_HOURS } from '../../utils/businessHours'
import { FacebookIcon, InstagramIcon, MapPinIcon } from '../icons/Icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 relative px-6 py-24 text-ivory-100/60 sm:px-10 sm:py-28 border-t border-gold-500/10 flex flex-col justify-between">
      {/* Decorative top ambient line */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />

      <div className="mx-auto max-w-6xl">
        {/* Brand and socials row */}
        <div className="flex flex-col gap-8 border-b border-ivory-100/5 pb-12 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <img
              src="/images/logo.png"
              alt={BRAND.name}
              className="h-10 w-auto transition-transform duration-300 hover:scale-105"
              width={80}
              height={40}
              loading="lazy"
            />
            <p className="mt-4 font-display text-xl tracking-wide text-ivory-50">{BRAND.name}</p>
            <p className="mt-1 text-[13px] italic text-gold-300/80 font-medium tracking-wide">
              {BRAND.tagline}
            </p>
            <p className="mt-3 text-[11px] text-ivory-100/40 font-light">
              Open daily · {BUSINESS_HOURS.display}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center border border-ivory-100/10 text-ivory-100/50 hover:text-gold-400 hover:border-gold-400/40 hover:bg-navy-900 transition-all duration-300 active:scale-95"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center border border-ivory-100/10 text-ivory-100/50 hover:text-gold-400 hover:border-gold-400/40 hover:bg-navy-900 transition-all duration-300 active:scale-95"
              aria-label="Facebook"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Address and Contacts Column Grid */}
        <div className="grid gap-12 py-12 md:grid-cols-2 md:gap-16 lg:grid-cols-12">
          {/* Address Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 mb-4">
              <MapPinIcon className="h-4 w-4 text-gold-400/80" />
              <h4 className="text-[10px] font-semibold tracking-[0.2em] text-gold-400 uppercase">
                Showroom Address
              </h4>
            </div>
            
            <address className="not-italic space-y-1">
              {ADDRESS.lines.map((line) => (
                <p key={line} className="text-[13px] text-ivory-100/70 leading-relaxed font-body font-light">
                  {line}
                </p>
              ))}
            </address>

            <a
              href={ADDRESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 text-[11px] font-medium text-gold-400/80 hover:text-gold-300 transition-colors duration-300 group border-b border-gold-400/10 pb-0.5"
            >
              Locate on Google Maps
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Contact Departments Grid */}
          <div className="lg:col-span-7">
            <h4 className="text-[10px] font-semibold tracking-[0.2em] text-gold-400 uppercase mb-5">
              Contact Departments
            </h4>

            <div className="grid gap-6 sm:grid-cols-2">
              {CONTACTS.map((contact) => (
                <div key={contact.id} className="flex flex-col py-1">
                  <span className="text-[9px] font-semibold tracking-wider text-gold-400/60 uppercase">
                    {contact.department}
                  </span>
                  <a 
                    href={getTelLink(contact.phone)} 
                    className="mt-1 text-[14px] font-medium text-ivory-100 hover:text-gold-300 font-body transition-colors duration-300"
                  >
                    {contact.display}
                  </a>
                  <div className="mt-2.5 flex gap-4 text-[10px] uppercase tracking-wider font-semibold">
                    <a 
                      href={getTelLink(contact.phone)} 
                      className="text-ivory-100/40 hover:text-gold-400 transition-colors duration-300"
                      title={`Call ${contact.department}`}
                    >
                      Call
                    </a>
                    <a 
                      href={getWhatsAppLink(contact.phone, contact.whatsappMessage || '')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ivory-100/40 hover:text-gold-400 transition-colors duration-300"
                      title={`WhatsApp ${contact.department}`}
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-ivory-100/5 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[11px] text-ivory-100/35 text-center sm:text-left">
            &copy; {year} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex justify-center gap-5 text-[11px] text-ivory-100/30">
            <span>Premium Gold Jewellery</span>
            <span>·</span>
            <span>Manek Chowk, Ahmedabad</span>
          </div>
        </div>

        {/* Large Editorial Logo Signature */}
        <div className="mt-16 text-center select-none overflow-hidden pb-4">
          <p className="font-display text-[7vw] lg:text-[6vw] tracking-wider text-ivory-100/5 uppercase font-light leading-none">
            {BRAND.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
