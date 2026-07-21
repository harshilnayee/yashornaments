import { useEffect, useState } from 'react'
import { FloatingButtons } from './components/FloatingButtons'
import { SiteHeader } from './components/SiteHeader'
import { About } from './components/sections/About'
import { Footer } from './components/sections/Footer'
import { Hero } from './components/sections/Hero'
import { Location } from './components/sections/Location'
import { ProductShowcase } from './components/sections/ProductShowcase'
import { QuickContact } from './components/sections/QuickContact'
import { WhyChooseUs } from './components/sections/WhyChooseUs'

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight <= 0) return
      setScrollProgress((window.scrollY / totalHeight) * 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"], img, video, iframe')) {
        setIsHovered(true)
      } else {
        setIsHovered(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  return (
    <>
      {/* Floating custom cursor follower */}
      <div
        className="pointer-events-none fixed z-[999] hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-500/40 transition-transform duration-100 ease-out md:block"
        style={{
          left: `${mousePos.x}px`,
          top: `${mousePos.y}px`,
          transform: `translate(-50%, -50%) scale(${isHovered ? 1.7 : 1})`,
          backgroundColor: isHovered ? 'rgba(197, 160, 89, 0.06)' : 'transparent',
        }}
      />

      <SiteHeader />

      {/* Main Stacking Container */}
      <div className="w-full">
        <Hero />
        <QuickContact />
        <WhyChooseUs />
        <ProductShowcase />
        <About />
        <Location />
        <Footer />
      </div>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-[99] h-[2px] bg-ivory-200/20">
        <div
          className="h-full bg-gold-400 transition-all duration-100 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <FloatingButtons />
    </>
  )
}
