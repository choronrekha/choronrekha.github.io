/**
 * All page copy. Exports and where they are used:
 * - home: src/pages/index.astro (hero, category tiles, new rail, story band, ordering steps, sandals rail)
 * - story: src/pages/our-story.astro
 * - sizeGuide: src/pages/size-guide.astro
 * - delivery: src/pages/delivery-exchange.astro (fees and days come from site.ts, not from here)
 * - contact: src/pages/contact.astro
 * - notFound: src/pages/404.astro
 * - footer: src/components/Footer.astro
 * - checkout: src/pages/checkout.astro (form labels, helper text, messages, validation errors)
 */

export const home = {
  hero: {
    bn: 'প্রতিটি পদক্ষেপে আপনার রেখা',
    bnMeaning: 'Your line in every step.',
    headline: 'Shoes for the way you walk.',
    sub: 'Leather, sandals and sneakers for Bangladesh heat and monsoon. Fair prices, cash on delivery, help on WhatsApp.',
    cta: 'Shop the collection',
  },
  categories: {
    men: { label: 'Men', blurb: 'Derbies, loafers and boots' },
    women: { label: 'Women', blurb: 'Flats, mules and block heels' },
    sandals: { label: 'Sandals', blurb: 'Chappals, kolhapuris and slides' },
    sneakers: { label: 'Sneakers', blurb: 'Leather, knit, canvas and suede' },
  },
  newRail: { title: 'New in the shop' },
  story: {
    bn: 'আপনার চলার রেখা',
    bnMeaning: 'The line of your walking.',
    headline: 'A new brand, started by a few friends.',
    body: 'We wanted comfortable shoes at fair prices, sold directly, with a real person answering on WhatsApp. We are new, so we keep our promises small and keep them.',
    link: 'Read our story',
  },
  ordering: {
    title: 'How ordering works',
    steps: [
      {
        title: 'Choose your size',
        body: 'Pick a size, add the shoe to your bag and place the order.',
      },
      {
        title: 'We confirm on WhatsApp',
        body: 'Your order opens in WhatsApp. We reply to confirm the details.',
      },
      {
        title: 'Pay when it arrives',
        body: 'Pay cash to the rider. If the size is wrong, exchange it within 7 days.',
      },
    ],
  },
  sandalsRail: {
    title: 'Sandals for hot days',
    sub: 'Light, open and easy to slip on.',
  },
} as const;

export const story = {
  title: 'Our story',
  intro:
    'Choronrekha is a new Bangladeshi footwear brand. A few of us started it because we wanted better shoes for ourselves.',
  bn: 'চরণরেখা',
  bnMeaning: 'Choronrekha: the line your feet draw.',
  sections: [
    {
      heading: 'What the name means',
      body: 'চরণ means feet. রেখা means line. Together it is the line your steps draw. Every walk to work, every wedding, every rainy-day dash leaves one.',
    },
    {
      heading: 'Why we started',
      body: 'We wanted good, comfortable shoes at fair prices. So we sell directly, without a middleman, and answer your questions on WhatsApp ourselves. We are new. We are still learning, and we would like to hear what you think.',
    },
    {
      heading: 'How we pick what we sell',
      body: 'Comfort comes first. We look for materials that handle heat and monsoon, and sizes that run true. If a shoe does not pass that, it does not go in the shop.',
    },
    {
      heading: 'What we promise',
      body: 'Honest photos and honest sizes. Cash on delivery. An easy size exchange if the fit is wrong. If something goes wrong, message us and we will sort it out.',
    },
  ],
} as const;

export const sizeGuide = {
  title: 'Size guide',
  intro:
    'Our shoes run true to size. Measure your foot, find the row below, and pick the EU size.',
  howToMeasure: {
    title: 'How to measure your foot',
    steps: [
      'Stand with your heel against a wall, on a sheet of paper.',
      'Mark the tip of your longest toe.',
      'Measure from the wall to the mark, in centimetres.',
      'Do this in the evening, when feet are at their largest, and measure both feet.',
    ],
  },
  tableTitle: 'Size chart',
  columns: ['EU', 'UK', 'US men', 'US women', 'Foot length (cm)'],
  rows: [
    { eu: '36', uk: '3.5', usMen: '4.5', usWomen: '6', cm: '22.5' },
    { eu: '37', uk: '4', usMen: '5', usWomen: '6.5', cm: '23.2' },
    { eu: '38', uk: '5', usMen: '6', usWomen: '7.5', cm: '23.8' },
    { eu: '39', uk: '6', usMen: '6.5', usWomen: '8', cm: '24.5' },
    { eu: '40', uk: '6.5', usMen: '7', usWomen: '8.5', cm: '25.2' },
    { eu: '41', uk: '7.5', usMen: '8', usWomen: '9.5', cm: '25.8' },
    { eu: '42', uk: '8', usMen: '9', usWomen: '10.5', cm: '26.5' },
    { eu: '43', uk: '9', usMen: '10', usWomen: '11.5', cm: '27.2' },
    { eu: '44', uk: '9.5', usMen: '10.5', usWomen: '12', cm: '27.8' },
    { eu: '45', uk: '10.5', usMen: '11.5', usWomen: '13', cm: '28.5' },
  ],
  tips: [
    'Between two sizes? Take the larger one.',
    'Loafers, mules and flats can feel snug at first. Leather gives after a few wears.',
    'Wide feet: choose the larger size, and adjust the straps on sandals.',
    'Not sure? Message us on WhatsApp with your foot length and we will help.',
  ],
} as const;

export const delivery = {
  title: 'Delivery and exchange',
  intro: 'How your order reaches you, how you pay, and what to do if the size is wrong.',
  sections: [
    {
      heading: 'Delivery zones and times',
      body: 'We deliver across Bangladesh. Inside Dhaka is faster and cheaper. Outside Dhaka takes a little longer. See the delivery charges above.',
    },
    {
      heading: 'Cash on delivery',
      body: 'You pay when the shoes arrive. No advance, no card. Keep the exact amount ready if you can.',
    },
    {
      heading: 'Size exchange',
      body: 'If the size is wrong, tell us within 7 days of delivery. The shoes must be unworn and in the box. You pay the return delivery.',
    },
    {
      heading: 'Faulty items',
      body: 'If a shoe arrives with a fault, message us with a photo. We exchange it and pay the return delivery.',
    },
  ],
  feesTitle: 'Delivery charges',
  faqTitle: 'Common questions',
  faq: [
    {
      q: 'Can I check the shoes before paying?',
      // TODO(owner): confirm
      a: 'Yes. The rider waits while you open the box and check the size. Then you pay.',
    },
    {
      q: 'How long does delivery take?',
      a: 'Inside Dhaka usually takes 1 to 2 days. Outside Dhaka takes a bit longer. The days are listed in the delivery charges above.',
    },
    {
      q: 'Do you deliver outside Dhaka?',
      a: 'Yes, to every district we can reach by courier. Choose Outside Dhaka at checkout.',
    },
    {
      q: 'Can I change the size?',
      // TODO(owner): confirm
      a: 'Yes, within 7 days of delivery, if the shoes are unworn and in the box. Message us on WhatsApp to start.',
    },
    {
      q: 'What if the shoe is faulty?',
      // TODO(owner): confirm
      a: 'Send us a photo on WhatsApp. We will exchange it and cover the return delivery.',
    },
    {
      q: 'Can I pay with bKash?',
      a: 'Not yet online. Ask us on WhatsApp if you would like to pay another way.',
    },
  ],
} as const;

export const contact = {
  title: 'Contact us',
  // TODO(owner): confirm hours
  intro:
    'We answer on WhatsApp, usually within a few hours. Hours are 10am to 9pm every day, and Friday mornings we are off.',
  hours: '10am to 9pm, every day except Friday morning',
  whatsapp: { label: 'WhatsApp', note: 'The fastest way to reach us.' },
  facebook: { label: 'Facebook' },
  email: { label: 'Email' },
} as const;

export const notFound = {
  title: 'This page is not here',
  body: 'The link may be old, or the shoe may have sold out. Head back to the shop and have a look.',
} as const;

export const footer = {
  statement: 'Honest shoes for Bangladeshi feet. Fair prices, cash on delivery.',
} as const;

export const checkout = {
  title: 'Checkout',
  emptyBag: 'Your bag is empty. Add a pair to place an order.',
  emptyBagCta: 'Shop the collection',
  fields: {
    name: { label: 'Full name' },
    phone: {
      label: 'Phone number',
      helper: 'We call or WhatsApp this number to confirm.',
    },
    district: { label: 'District' },
    area: { label: 'Area or thana' },
    address: {
      label: 'Full address',
      helper: 'House, road, landmark.',
    },
    zone: {
      label: 'Delivery zone',
      options: { dhaka: 'Inside Dhaka', outside: 'Outside Dhaka' },
    },
    note: { label: 'Note (optional)', helper: 'Anything we should know about your order.' },
  },
  submit: 'Place order on WhatsApp',
  paymentNote: 'Pay cash when the shoes arrive.',
  success:
    'Your order is ready in WhatsApp. Press send there to place it. We will confirm within a few hours.',
  errors: {
    required: 'This field is required.',
    phone: 'Enter a Bangladeshi mobile number, like 01712 345678.',
  },
} as const;
