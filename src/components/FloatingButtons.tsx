import { PRIMARY_PHONE, getWhatsAppLink } from '../data/constants'
import { WhatsAppIcon } from './icons/Icons'

const whatsappMessage = 'Hello Yash Ornaments, I would like to inquire about your gold jewellery.'

export function FloatingButtons() {
  return (
    <a
      href={getWhatsAppLink(PRIMARY_PHONE, whatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-6 bottom-6 z-40 flex h-12 w-12 items-center justify-center bg-ink border border-gold-500/10 text-ivory-50 shadow-[0_10px_30px_rgba(28,27,24,0.15)] transition-all duration-300 hover:bg-gold-500 hover:text-navy-950 active:scale-95 sm:right-8 sm:bottom-8"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="h-5 w-5 text-[#25D366] transition-colors group-hover:text-navy-950" />
    </a>
  )
}
