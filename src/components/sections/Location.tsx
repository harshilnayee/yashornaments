import {
  ADDRESS,
  PRIMARY_PHONE,
  getTelLink,
  getWhatsAppLink,
} from '../../data/constants'
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from '../icons/Icons'
import { SectionHeading } from '../ui/SectionHeading'

const locationMessage =
  'Hello Yash Ornaments, I would like to visit your showroom. Please share directions.'

export function Location() {
  return (
    <section id="location" className="bg-navy-950 section-dark section-padding">
      <div className="mx-auto max-w-6xl w-full">
        <div className="relative">
          <div className="absolute -left-8 top-1 text-vertical text-[10px] tracking-[0.3em] text-gold-500/30 uppercase hidden lg:block">
            Showroom
          </div>
          <SectionHeading
            dark
            label="Location"
            title="Visit Our Showroom"
            subtitle="In the heart of Ahmedabad's historic gold market."
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12 items-stretch mt-6">
          {/* Grayscale Map Wrapper with color hover fade */}
          <div className="relative overflow-hidden lg:col-span-7 bg-navy-800 border border-gold-500/10 shadow-[0_25px_60px_rgba(0,0,0,0.45)] min-h-[300px] sm:min-h-[360px] group">
            <iframe
              title="Yash Ornaments Location"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(ADDRESS.full)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              className="absolute inset-0 h-full w-full border-0 filter invert-[90%] hue-rotate-[180deg] contrast-[85%] hover:filter-none transition-all duration-[1000ms] ease-out"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Address & Minimal Actions Column */}
          <div className="flex flex-col justify-between lg:col-span-5 py-2">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <MapPinIcon className="h-4.5 w-4.5 text-gold-400" />
                <h4 className="text-[10px] font-semibold tracking-[0.2em] text-gold-400 uppercase">
                  Location details
                </h4>
              </div>
              <address className="not-italic space-y-1">
                {ADDRESS.lines.map((line) => (
                  <p key={line} className="text-[14px] leading-relaxed text-ivory-100/70 font-light">
                    {line}
                  </p>
                ))}
              </address>
            </div>

            <div className="mt-8 flex flex-col gap-2.5">
              <a
                href={ADDRESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-ivory-100/10 text-ivory-50 hover:border-gold-500 hover:text-gold-400 py-3.5 text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 active:scale-[0.98]"
              >
                <MapPinIcon className="h-3.5 w-3.5" />
                Open in Google Maps
              </a>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={getTelLink(PRIMARY_PHONE)}
                  className="flex items-center justify-center gap-2 border border-ivory-100/10 text-ivory-50 hover:border-gold-500 hover:text-gold-400 py-3.5 text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 active:scale-[0.98]"
                >
                  <PhoneIcon className="h-3.5 w-3.5" />
                  Call
                </a>
                <a
                  href={getWhatsAppLink(PRIMARY_PHONE, locationMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-ivory-50 text-navy-950 hover:bg-gold-500 hover:text-navy-950 py-3.5 text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
