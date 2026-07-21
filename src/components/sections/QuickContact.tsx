import { CONTACTS, getTelLink, getWhatsAppLink } from '../../data/constants'
import { PhoneIcon, WhatsAppIcon } from '../icons/Icons'
import { SectionHeading } from '../ui/SectionHeading'

export function QuickContact() {
  return (
    <section id="contact" className="bg-ivory-100 section-light section-padding">
      <div className="mx-auto max-w-6xl w-full">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          
          {/* Left Column - Sticky Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <SectionHeading
              label="Inquiries"
              title="Speak With Our Team"
              subtitle="Choose the department that fits your enquiry. One tap to call or message."
            />
          </div>

          {/* Right Column - Elegant Numbered Rows */}
          <div className="lg:col-span-8 divide-y divide-ivory-200/40 border-t border-ivory-200/50">
            {CONTACTS.map((contact, idx) => (
              <div
                key={contact.id}
                className="group py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-colors duration-300 hover:bg-gold-50/5"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display text-lg text-gold-400/60 font-light mt-1">
                    0{idx + 1}
                  </span>
                  <div>
                    <span className="text-[10px] font-semibold tracking-wider text-gold-500 uppercase">
                      {contact.department}
                    </span>
                    <p className="mt-1 font-display text-xl text-ink font-light tracking-wide">
                      {contact.display}
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 sm:shrink-0 pl-8 sm:pl-0">
                  <a
                    href={getTelLink(contact.phone)}
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-ink/75 hover:text-gold-500 transition-all duration-300 active:scale-95"
                  >
                    <PhoneIcon className="h-3.5 w-3.5 text-gold-500/70" />
                    <span>Call</span>
                  </a>
                  <a
                    href={getWhatsAppLink(contact.phone, contact.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-ink/75 hover:text-gold-500 transition-all duration-300 active:scale-95"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
