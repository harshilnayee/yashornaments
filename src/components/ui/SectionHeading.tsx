type SectionHeadingProps = {
  title: string
  subtitle?: string
  label?: string
  dark?: boolean
}

export function SectionHeading({ title, subtitle, label, dark = false }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-12">
      {label && (
        <p
          className={`text-[11px] font-medium tracking-[0.22em] uppercase ${dark ? 'text-gold-400' : 'text-gold-600'}`}
        >
          {label}
        </p>
      )}
      <h2
        className={`mt-2 font-display text-[1.75rem] leading-tight sm:text-3xl lg:text-4xl ${dark ? 'text-ivory-50' : 'text-ink'}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 max-w-lg text-[15px] leading-relaxed ${dark ? 'text-ivory-100/60' : 'text-ink-muted'}`}
        >
          {subtitle}
        </p>
      )}
      <div className={`gold-line mt-5 ${dark ? 'bg-gold-400' : ''}`} />
    </div>
  )
}
