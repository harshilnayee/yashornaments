import { BRAND } from '../../data/constants'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <section id="about" className="bg-navy-900 section-dark section-padding">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:gap-16 items-start w-full">
        {/* Left header column */}
        <div className="lg:col-span-5 relative">
          <div className="absolute -left-8 top-1 text-vertical text-[10px] tracking-[0.3em] text-gold-500/30 uppercase hidden lg:block">
            Heritage
          </div>
          <SectionHeading
            dark
            label="About Us"
            title={`${BRAND.name}`}
            subtitle="A trusted name in Ahmedabad's jewellery quarter, serving buyers and businesses with integrity."
          />
        </div>

        {/* Right content column */}
        <div className="lg:col-span-7 border-l border-gold-400/20 pl-6 sm:pl-10 lg:pl-12 py-1">
          <p className="text-[14px] leading-[1.8] text-ivory-100/70 sm:text-[15px] font-light">
            {BRAND.name} is dedicated to delivering premium gold jewellery solutions with a
            commitment to quality, trust, craftsmanship, and customer satisfaction. Combining
            traditional values with modern excellence, we serve customers and businesses with
            professionalism and reliability.
          </p>
          <p className="mt-8 font-display text-lg italic text-gold-300 sm:text-xl font-light tracking-wide leading-relaxed">
            &ldquo;{BRAND.altTagline}&rdquo;
          </p>
        </div>
      </div>
    </section>
  )
}
