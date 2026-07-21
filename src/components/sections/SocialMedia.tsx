import { SOCIAL } from '../../data/constants'
import { FacebookIcon, InstagramIcon } from '../icons/Icons'
import { SectionHeading } from '../ui/SectionHeading'

export function SocialMedia() {
  return (
    <section id="social" className="section-light section-padding">
      <div className="mx-auto max-w-3xl">
        <SectionHeading label="Connect" title="Follow Our Journey" />

        <div className="grid gap-px bg-ivory-300 sm:grid-cols-2">
          <a
            href={SOCIAL.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-ivory-50 px-6 py-6 transition-colors hover:bg-ivory-100"
          >
            <InstagramIcon className="h-5 w-5 text-ink" />
            <div>
              <p className="font-display text-lg text-ink">Instagram</p>
              <p className="text-[13px] text-ink-muted">@yashornaments_</p>
            </div>
          </a>
          <a
            href={SOCIAL.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-ivory-50 px-6 py-6 transition-colors hover:bg-ivory-100"
          >
            <FacebookIcon className="h-5 w-5 text-ink" />
            <div>
              <p className="font-display text-lg text-ink">Facebook</p>
              <p className="text-[13px] text-ink-muted">Yash Jewellery</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
