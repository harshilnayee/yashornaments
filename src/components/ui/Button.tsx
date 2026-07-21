import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'gold' | 'outline' | 'whatsapp' | 'ghost'
  className?: string
  icon?: ReactNode
  external?: boolean
}

export function Button({
  href,
  children,
  variant = 'gold',
  className,
  icon,
  external = true,
}: ButtonProps) {
  const variants = {
    gold: 'border border-gold-500/20 bg-gold-500/5 text-gold-400 font-medium hover:bg-gold-500 hover:text-navy-950 transition-all duration-300',
    outline: 'border border-ink/10 text-ink bg-transparent hover:border-ink transition-all duration-300',
    whatsapp: 'bg-[#25D366] text-white hover:bg-emerald-600 transition-all duration-300',
    ghost: 'text-gold-400 hover:text-gold-300 transition-colors duration-300',
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-none px-5 py-3.5 text-[14px] uppercase tracking-wider active:scale-[0.98]',
        variants[variant],
        className,
      )}
    >
      {icon}
      {children}
    </a>
  )
}
