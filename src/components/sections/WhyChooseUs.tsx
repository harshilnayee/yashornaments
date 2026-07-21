import { WHY_CHOOSE_US } from '../../data/constants'
import { SectionHeading } from '../ui/SectionHeading'

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-ivory-50 section-light section-padding">
      <div className="mx-auto max-w-6xl relative w-full">
        <div className="absolute -left-8 top-1 text-vertical text-[10px] tracking-[0.3em] text-gold-500/30 uppercase hidden lg:block">
          Pillars
        </div>
        <SectionHeading label="Why Us" title="Built on Trust & Craft" />

        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item}
              className="group flex flex-col justify-between border-l border-gold-400/20 pl-5 py-2 transition-colors duration-500 hover:border-gold-500"
            >
              <p className="font-display text-lg sm:text-xl text-ink font-light leading-snug tracking-wide">
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
