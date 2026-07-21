export type ProductMedia = {
  id: string
  type: 'image' | 'video'
  category: 'featured' | 'necklaces' | 'rings'
  src: string
  alt: string
  title: string
}

export const PRODUCTS: ProductMedia[] = [
  {
    id: 'vid-114024',
    type: 'video',
    category: 'featured',
    src: '/WhatsApp Video 2026-07-21 at 11.40.24 PM.mp4',
    alt: 'Yash Ornaments gold chain design preview',
    title: 'Exquisite Gold Chain',
  },
  {
    id: 'vid-114216',
    type: 'video',
    category: 'featured',
    src: '/WhatsApp Video 2026-07-21 at 11.42.16 PM.mp4',
    alt: 'Yash Ornaments custom designer necklace preview',
    title: 'Royal Bridal Choker',
  },
  {
    id: 'vid-114214',
    type: 'video',
    category: 'featured',
    src: '/WhatsApp Video 2026-07-21 at 11.42.14 PM.mp4',
    alt: 'Yash Ornaments premium gold bracelet preview',
    title: 'Elite Gold Bangle',
  },
  {
    id: 'vid-114213',
    type: 'video',
    category: 'featured',
    src: '/WhatsApp Video 2026-07-21 at 11.42.13 PM.mp4',
    alt: 'Yash Ornaments fine hand crafted jewellery',
    title: 'Artisan Bracelet Loop',
  },
  {
    id: 'vid-114209',
    type: 'video',
    category: 'featured',
    src: '/WhatsApp Video 2026-07-21 at 11.42.09 PM.mp4',
    alt: 'Yash Ornaments premium jewellery design',
    title: 'Heritage Gold Karas',
  },
  {
    id: 'vid-114208',
    type: 'video',
    category: 'featured',
    src: '/WhatsApp Video 2026-07-21 at 11.42.08 PM.mp4',
    alt: 'Yash Ornaments gold showroom selection loop',
    title: 'Prestige Gold Ring',
  },
  {
    id: 'necklace-shiva',
    type: 'image',
    category: 'necklaces',
    src: '/images/products/necklace-shiva.jpg',
    alt: 'Yash Ornaments gold shiva necklace',
    title: 'Shiva Signature Necklace',
  },
  {
    id: 'mangalsutra-butterfly',
    type: 'image',
    category: 'necklaces',
    src: '/images/products/mangalsutra-butterfly.jpg',
    alt: 'Yash Ornaments butterfly mangalsutra',
    title: 'Butterfly Gold Mangalsutra',
  },
  {
    id: 'mangalsutra-circle',
    type: 'image',
    category: 'necklaces',
    src: '/images/products/mangalsutra-circle.jpg',
    alt: 'Yash Ornaments circle mangalsutra',
    title: 'Circular Pendant Mangalsutra',
  },
  {
    id: 'mangalsutra-triangle',
    type: 'image',
    category: 'necklaces',
    src: '/images/products/mangalsutra-triangle.jpg',
    alt: 'Yash Ornaments triangle mangalsutra',
    title: 'Geometric Motif Mangalsutra',
  },
  {
    id: 'earrings-heart',
    type: 'image',
    category: 'rings',
    src: '/images/products/earrings-heart.jpg',
    alt: 'Yash Ornaments heart shaped earrings',
    title: 'Heart Filigree Earrings',
  },
  {
    id: 'rings-collection',
    type: 'image',
    category: 'rings',
    src: '/images/products/rings-collection.jpg',
    alt: 'Yash Ornaments designer rings collection',
    title: 'Signature Bands Selection',
  },
  {
    id: 'ring-hearts',
    type: 'image',
    category: 'rings',
    src: '/images/products/ring-hearts.jpg',
    alt: 'Yash Ornaments hearts designer gold ring',
    title: 'Loving Hearts Gold Ring',
  },
  {
    id: 'ring-ruby',
    type: 'image',
    category: 'rings',
    src: '/images/products/ring-ruby.jpg',
    alt: 'Yash Ornaments ruby gemstone gold ring',
    title: 'Ruby Solitaire Statement Ring',
  },
]

export const HERO_IMAGE = PRODUCTS[6].src

