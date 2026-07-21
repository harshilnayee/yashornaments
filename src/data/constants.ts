export const BRAND = {
  name: 'Yash Ornaments',
  tagline: 'Crafting Timeless Gold Elegance',
  altTagline: 'Where Tradition Meets Golden Excellence',
  headline: 'Premium Gold Jewellery Solutions',
  subheadline:
    'Trusted by customers and businesses for exceptional craftsmanship, quality, and service.',
} as const

export const PRIMARY_PHONE = '919664856004'
export const PRIMARY_PHONE_DISPLAY = '+91 96648 56004'

export const CONTACTS = [
  {
    id: 'main',
    department: 'Main Inquiry',
    phone: '919664856004',
    display: '+91 96648 56004',
    whatsappMessage: 'Hello Yash Ornaments, I would like to make a general inquiry.',
  },
  {
    id: 'order',
    department: 'Order Inquiry',
    phone: '916355548245',
    display: '+91 63555 48245',
    whatsappMessage: 'Hello Yash Ornaments, I have an order inquiry.',
  },
  {
    id: 'photos',
    department: 'Photos Inquiry',
    phone: '916355588737',
    display: '+91 63555 88737',
    whatsappMessage: 'Hello Yash Ornaments, I would like to inquire about product photos.',
  },
  {
    id: 'marketing',
    department: 'Marketing Inquiry',
    phone: '919265748660',
    display: '+91 92657 48660',
    whatsappMessage: 'Hello Yash Ornaments, I have a marketing inquiry.',
  },
  {
    id: 'accounts',
    department: 'Accounts Inquiry',
    phone: '919770000535',
    display: '+91 97700 00535',
    whatsappMessage: 'Hello Yash Ornaments, I have an accounts-related inquiry.',
  },
] as const

export const WHY_CHOOSE_US = [
  'Premium Customize Jewelry Manufacturer',
  'Time to Time Delivery',
  'Proper Order Understanding',
  'Quick Response',
  'Quality Assurance',
  'Customer First Approach',
] as const

export const ADDRESS = {
  lines: [
    '1400, Deyadi Ni Pole Road,',
    'Near Balahanuman Mandir Road,',
    'Manek Chowk,',
    'Old City, Astodia,',
    'Khadia,',
    'Ahmedabad,',
    'Gujarat 380001',
  ],
  full: '1400, Deyadi Ni Pole Road, Near Balahanuman Mandir Road, Manek Chowk, Old City, Astodia, Khadia, Ahmedabad, Gujarat 380001',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=1400+Deyadi+Ni+Pole+Road+Manek+Chowk+Ahmedabad+Gujarat+380001',
  embedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.5!2d72.585!3d23.025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDAxJzMwLjAiTiA3MsKwMzUnMDYuMCJF!5e0!3m2!1sen!2sin!4v1',
} as const

export const SOCIAL = {
  instagram: 'https://www.instagram.com/yashornaments_/',
  facebook: 'https://www.facebook.com/yashjewellery2021/',
} as const

export function getTelLink(phone: string) {
  return `tel:+${phone}`
}

export function getWhatsAppLink(phone: string, message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
