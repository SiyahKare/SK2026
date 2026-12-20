import type { Product, ProductStatus } from '../types';
import { productOffers } from './productOffers.ts';

function normalize(value: string) {
  return value.toLowerCase().normalize('NFC')
    .replace(/i\u0307/g, 'i').replace(/ı/g, 'i')
    .replace(/ğ/g, 'g').replace(/ş/g, 's').replace(/ç/g, 'c')
    .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ё/g, 'е');
}

export function indexCatalog(products: Product[]) {
  return products.map(product => {
    const offers = productOffers[product.slug] ?? [];
    const text = normalize([
      product.name, product.slug, ...product.stack,
      ...Object.values(product.description), ...Object.values(product.longDescription),
      ...Object.values(product.features).flat(),
      ...offers.flatMap(offer => [...Object.values(offer.title), ...Object.values(offer.scope)])
    ].join(' '));
    return { product, text };
  });
}

export function searchCatalog(index: ReturnType<typeof indexCatalog>, query: string, status: ProductStatus | 'all') {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return index.filter(({ product, text }) =>
    (status === 'all' || product.status === status) && terms.every(term => text.includes(term))
  ).map(entry => entry.product);
}
