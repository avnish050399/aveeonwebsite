import type { Product } from '../types/content'

// Keep the product catalogue in one data source for cards and enquiry selections.
export const products: Product[] = [
  {
    code: 'HD9X',
    name: 'Medium-Voltage Drives',
    category: 'MEDIUM-VOLTAGE',
    summary: 'For large motors driving process fans, pumps, mills, compressors and conveyors.',
    applications: ['Process fans', 'Pumps', 'Mills', 'Compressors', 'Conveyors'],
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85'
  },
  {
    code: 'MD880',
    name: 'AC Drives',
    category: 'SINGLE & MULTI-DRIVE SYSTEMS',
    summary: 'Single-drive and multi-drive systems, including sectional-drive applications in pulp and paper.',
    applications: ['Pulp & paper', 'Sectional drives', 'Process lines', 'Industrial machinery'],
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85'
  },
  {
    code: 'MD580',
    name: 'Engineering Drives',
    category: 'HIGH-PERFORMANCE CONTROL',
    summary: 'High-performance control for synchronous and asynchronous motors in industrial applications.',
    applications: ['Synchronous motors', 'Asynchronous motors', 'Industrial processes'],
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=85'
  },
  {
    code: 'MD290 / MD520',
    name: 'Cabinet Drives',
    category: 'HIGH-POWER CABINET OPTIONS',
    summary: 'High-power cabinet options for selected pump and process applications.',
    applications: ['Pump systems', 'Process applications', 'Industrial installations'],
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85'
  },
  {
    code: 'CS710',
    name: 'Crane Drives',
    category: 'CRANE & HOIST CONTROL',
    summary: 'Dedicated drive functions for overhead and gantry cranes and hoists.',
    applications: ['Overhead cranes', 'Gantry cranes', 'Hoists', 'Material handling'],
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85'
  }
]
