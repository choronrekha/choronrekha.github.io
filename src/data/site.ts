/** Site-wide settings. Owners: change values here only. */
export const site = {
  name: 'Choronrekha',
  nameBn: 'চরণরেখা',
  descriptor: 'Footwear',
  description:
    'Choronrekha (চরণরেখা) is a Bangladeshi footwear brand: leather shoes, sandals, women’s footwear and sneakers. Cash on delivery across Bangladesh.',
  /**
   * WhatsApp number that receives orders, digits only with country code. This is the business
   * number given by the owner on 2026-12-26 (01540-590610). While empty, order links open
   * WhatsApp and let the customer pick the chat to send to.
   */
  whatsapp: '8801540590610',
  facebook: '', // TODO(owner): Facebook page URL
  email: '', // TODO(owner): contact email
  delivery: {
    dhaka: { label: 'Inside Dhaka', fee: 70, days: '1-2 days' },
    outside: { label: 'Outside Dhaka', fee: 130, days: '2-4 days' },
  },
  exchangeDays: 7,
  maxQtyPerLine: 5,
} as const;

export type DeliveryZone = keyof typeof site.delivery;

/** WhatsApp link with an optional pre-filled message. */
export function waLink(text = ''): string {
  const q = text ? `?text=${encodeURIComponent(text)}` : '';
  return site.whatsapp ? `https://wa.me/${site.whatsapp}${q}` : `https://wa.me/${q}`;
}
