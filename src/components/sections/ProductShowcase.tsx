import { useEffect, useRef, useState } from 'react'
import { PRODUCTS } from '../../data/products'
import { PRIMARY_PHONE, getWhatsAppLink } from '../../data/constants'

type TabType = 'all' | 'featured' | 'necklaces' | 'rings'

export function ProductShowcase() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('all')
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (sectionRef.current) {
            observer.unobserve(sectionRef.current)
          }
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  const filteredProducts = PRODUCTS.filter(
    (product) => activeTab === 'all' || product.category === activeTab
  )

  const tabs: { value: TabType; label: string }[] = [
    { value: 'all', label: 'Show All' },
    { value: 'featured', label: 'Featured Videos' },
    { value: 'necklaces', label: 'Necklaces & Chains' },
    { value: 'rings', label: 'Rings & Accents' },
  ]

  return (
    <section id="craftsmanship" className="bg-navy-950 section-dark section-padding overflow-hidden">
      <div 
        ref={sectionRef}
        className={`mx-auto max-w-6xl transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        
        {/* Editorial Section Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-ivory-100/5 pb-10">
          <div className="relative">
            <div className="absolute -left-8 top-1 text-vertical text-[10px] tracking-[0.3em] text-gold-500/40 uppercase hidden lg:block">
              Exhibition
            </div>
            <p className="text-[10px] font-semibold tracking-[0.25em] text-gold-400 uppercase">
              Selected Collection
            </p>
            <h2 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-wide text-ivory-50">
              Fine Gold <br className="sm:hidden" />
              <span className="italic font-light text-gold-300">Craftsmanship</span>
            </h2>
          </div>
          <p className="max-w-xs text-left md:text-right text-[13px] leading-relaxed text-ivory-100/50 font-light">
            Bespoke, handcrafted ornaments curated for individuals and collectors. Designed to endure generations.
          </p>
        </div>

        {/* Minimalist Tab Filters */}
        <div className="mb-12 flex flex-wrap gap-x-8 gap-y-4 border-b border-ivory-100/5 pb-6 text-[11px] font-semibold uppercase tracking-wider">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`pb-2 relative transition-colors duration-300 ${
                activeTab === tab.value ? 'text-gold-400' : 'text-ivory-100/40 hover:text-ivory-50'
              }`}
            >
              {tab.label}
              {activeTab === tab.value && (
                <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold-400 transition-all duration-300" />
              )}
            </button>
          ))}
        </div>

        {/* Luxury Magazine Staggered Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, i) => {
            // Alternating aspect ratios for organic grid composition
            const aspectClass = 
              i % 3 === 0 ? 'aspect-[3/4]' :
              i % 3 === 1 ? 'aspect-[4/5]' :
              'aspect-square'

            const inquireMessage = `Hello Yash Ornaments, I would like to inquire about the piece "${product.title}" (${window.location.origin}${product.src}).`

            return (
              <figure
                key={product.id}
                className={`group m-0 relative overflow-hidden bg-navy-900 border border-ivory-100/5 shadow-[0_15px_40px_rgba(0,0,0,0.35)] ${aspectClass} transition-all duration-500`}
              >
                {/* Visual Label Counter */}
                <div className="absolute top-4 left-4 z-10 text-[9px] font-medium tracking-widest text-ivory-50/30">
                  0{i + 1}
                </div>

                {/* Media Element */}
                {product.type === 'video' ? (
                  <video
                    src={product.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <img
                    src={product.src}
                    alt={product.alt}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                    loading={i < 3 ? 'eager' : 'lazy'}
                  />
                )}

                {/* Glassmorphic Details Hover Panel */}
                <div className="absolute inset-0 bg-navy-950/80 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-center items-center p-6 text-center z-10">
                  <span className="text-[9px] font-semibold tracking-[0.25em] text-gold-400 uppercase">
                    {product.category === 'featured' ? 'Featured Video' : product.category === 'necklaces' ? 'Fine Necklace' : 'Prestige Ring'}
                  </span>
                  <div className="h-[1px] w-8 bg-gold-500/30 my-4" />
                  
                  <a
                    href={getWhatsAppLink(PRIMARY_PHONE, inquireMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold uppercase tracking-widest text-gold-400 hover:text-gold-300 transition-colors duration-300 inline-flex items-center gap-1.5 border border-gold-500/20 px-4 py-2 hover:bg-gold-500/5"
                  >
                    Inquire on WhatsApp <span className="text-xs">→</span>
                  </a>
                </div>

                {/* Golden Perimeter Indicator */}
                <div className="absolute inset-0 border border-transparent group-hover:border-gold-500/20 transition-all duration-500 pointer-events-none" />
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
