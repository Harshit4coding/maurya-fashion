/**
 * Maurya Fashion — Women's Wear Reseller & Retail Catalog
 *
 * Each product object contains:
 * - id: Unique product identifier (used for #hash share links)
 * - name: Display title
 * - category: 'Kurtis & Ethnic' | 'Sarees' | 'Western & Co-ords' | 'Dresses'
 * - isTodaysDrop: Boolean flag for "Today's Drop" filter & badge
 * - dateAdded: ISO date string (YYYY-MM-DD)
 * - price: Price in INR (number)
 * - sizes: Available garment sizes
 * - status: Inventory status ('In Stock' | 'Low Stock')
 * - description: Fabric & craft description
 * - images: [frontImagePath, backImagePath]
 */
const PRODUCTS = [
  {
    id: 'mf-01',
    name: 'Zari Handloom Chanderi Kurti Set',
    category: 'Kurtis & Ethnic',
    isTodaysDrop: true,
    dateAdded: '2026-12-17',
    price: 2499,
    sizes: ['S', 'M', 'L', 'XL'],
    status: 'In Stock',
    description: 'Breathable Chanderi silk-cotton straight kurti paired with tailored palazzo trousers.',
    images: ['images/item-1-front.webp', 'images/item-1-back.webp']
  },
  {
    id: 'mf-02',
    name: 'Banarasi Organza Tissue Saree',
    category: 'Sarees',
    isTodaysDrop: true,
    dateAdded: '2026-12-17',
    price: 3899,
    sizes: ['Free Size'],
    status: 'Low Stock',
    description: 'Lightweight woven silk-organza saree with subtle zari border and unstitched blouse piece.',
    images: ['images/item-2-front.webp', 'images/item-2-back.webp']
  },
  {
    id: 'mf-03',
    name: 'Noor Linen Relaxed Co-ord Set',
    category: 'Western & Co-ords',
    isTodaysDrop: false,
    dateAdded: '2026-12-15',
    price: 2199,
    sizes: ['S', 'M', 'L', 'XL'],
    status: 'In Stock',
    description: 'Two-piece European flax linen cropped vest and high-waisted wide-leg pants.',
    images: ['images/item-3-front.webp', 'images/item-3-back.webp']
  },
  {
    id: 'mf-04',
    name: 'Aurelia Draped Silk Midi Dress',
    category: 'Dresses',
    isTodaysDrop: false,
    dateAdded: '2026-12-14',
    price: 2799,
    sizes: ['S', 'M', 'L', 'XL'],
    status: 'In Stock',
    description: 'Fluid satin-back crepe midi dress with sculptural bias drape and side slit.',
    images: ['images/item-4-front.webp', 'images/item-4-back.webp']
  },
  {
    id: 'mf-05',
    name: 'Sable Pleated Organza Anarkali',
    category: 'Kurtis & Ethnic',
    isTodaysDrop: true,
    dateAdded: '2026-12-17',
    price: 3499,
    sizes: ['S', 'M', 'L', 'XL'],
    status: 'Low Stock',
    description: 'Sheer silk-organza overlay with tonal resham embroidery and matching dupatta.',
    images: ['images/item-5-front.webp', 'images/item-5-back.webp']
  },
  {
    id: 'mf-06',
    name: 'Meera Ivory Tiered Maxi Dress',
    category: 'Dresses',
    isTodaysDrop: false,
    dateAdded: '2026-12-12',
    price: 2599,
    sizes: ['S', 'M', 'L', 'XL'],
    status: 'In Stock',
    description: 'Lightweight mulmul-lined tiered maxi dress with delicate pintuck bodice.',
    images: ['images/item-6-front.webp', 'images/item-6-back.webp']
  }
];
