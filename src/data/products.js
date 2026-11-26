// ข้อมูลสินค้า (mock) — รูปอยู่ใน public/images/
export const products = [
  {
    id: 1,
    name: 'Blanche Éclat',
    notes: ['Floral', 'Musk', 'Amber'],
    price: 8990,
    liquid: '#e8b65a',
    theme: 'ivory',
    image: '/images/blanche-eclat.jpg',
  },
  {
    id: 2,
    name: 'Noir Absolu',
    notes: ['Amber', 'Leather', 'Vanilla'],
    price: 8990,
    liquid: '#1b1412',
    theme: 'noir',
    image: '/images/noir-absolu.jpg',
  },
  {
    id: 3,
    name: 'Rose Éternelle',
    notes: ['Rose', 'Peony', 'Musk'],
    price: 8990,
    liquid: '#e58a8f',
    theme: 'blush',
    image: '/images/rose-eternelle.jpg',
  },
  {
    id: 4,
    name: 'Ambre Divin',
    notes: ['Amber', 'Spices', 'Wood'],
    price: 8990,
    liquid: '#d99a3c',
    theme: 'amber',
    image: '/images/ambre-divin.jpg',
  },
  {
    id: 5,
    name: 'PIMJAI',
    notes: ['Amber', 'Spices', 'Wood'],
    price: 8990,
    liquid: '#d99a3c',
    theme: 'amber',
    image: '/images/ambre-divin.jpg',
  },  
];

export const heroSlides = [
  {
    eyebrow: 'A Fragrance Beyond Time',
    title: 'Lumière',
    subtitle: 'Parfum',
    tagline: 'Discover the essence of luxury',
    label: 'Rouge Rose',
    liquid: '#9c0f1a',
  },
  {
    eyebrow: 'The Night Collection',
    title: 'Noir',
    subtitle: 'Absolu',
    tagline: 'Mystery in every drop',
    label: 'Noir Absolu',
    liquid: '#1b1412',
  },
  {
    eyebrow: 'Golden Hour',
    title: 'Ambre',
    subtitle: 'Divin',
    tagline: 'Warmth that lingers',
    label: 'Ambre Divin',
    liquid: '#d99a3c',
  },
  {
    eyebrow: 'Golden Hour',
    title: 'Ambre',
    subtitle: 'Divin',
    tagline: 'Warmth that lingers',
    label: 'Ambre Divin',
    liquid: '#d99a3c',
  },
];

export const formatPrice = (n) => `฿ ${n.toLocaleString('en-US')}`;
