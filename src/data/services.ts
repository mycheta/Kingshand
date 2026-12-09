export type Tone = 'mist' | 'royal' | 'gold' | 'night' | 'paper';

export interface Service {
  id: string;
  name: string;
  price: string;
  /** Naira price, where there is one. Without it the pound price always shows. */
  priceNgn?: string;
  per: string;
  tone: Tone;
  short: string;
  long: string;
  items: string[];
  cta: string;
  fit: string;
}

export const services: Service[] = [
  {
    id: 'websites', name: 'Website development', price: '£150', per: '', tone: 'mist',
    short: 'Mobile-friendly business websites with service pages and enquiry forms.',
    long: 'We design and build mobile-friendly business websites with service pages and enquiry forms.',
    items: ['Mobile-friendly design', 'Service pages', 'Enquiry forms'],
    cta: 'Ask for a website',
    fit: 'you need a proper home online where customers can see what you do and get in touch.',
  },
  {
    id: 'maintenance', name: 'Website management and maintenance', price: '£80', per: 'per year', tone: 'royal',
    short: 'We maintain your website and make updates.',
    long: 'We maintain websites and make updates. We agree on what’s covered and how often updates are made before work begins.',
    items: ['Maintenance', 'Updates', 'Cover agreed up front'],
    cta: 'Hand over your site',
    fit: 'you have a website and would rather not be the person looking after it.',
  },
  {
    id: 'apps', name: 'Mobile and web app development', price: '', per: '', tone: 'gold',
    short: 'Mobile apps and browser-based tools, with help submitting to the app stores.',
    long: 'We build mobile apps and browser-based tools for businesses. We also help submit mobile apps to Google Play and the Apple App Store, subject to each store’s approval.',
    items: ['Mobile apps', 'Browser-based tools', 'Store submission help'],
    cta: 'Request a quote',
    fit: 'your business has a job that a purpose-built app or tool could do better.',
  },
  {
    id: 'social', name: 'Social media management', price: '£300', priceNgn: '₦300,000', per: 'per month', tone: 'night',
    short: 'Planning, design, video, publishing, account management and reporting.',
    long: 'Our dedicated team can handle your social media from the first idea to the performance report.',
    items: ['Content planning', 'Graphic design', 'Video creation', 'Publishing', 'Account management', 'Performance reporting'],
    cta: 'Hand over your socials',
    fit: 'you want to show up consistently without spending your evenings making posts.',
  },
  {
    id: 'assistants', name: 'Managed virtual assistant services', price: '£350', priceNgn: '₦250,000', per: 'per month', tone: 'paper',
    short: 'Emails, schedules, customer enquiries and agreed admin, with management oversight.',
    long: 'Our virtual assistants can manage your day-to-day admin. A dedicated management team oversees their work and gives your business a point of contact.',
    items: ['Emails', 'Schedules', 'Customer enquiries', 'Other agreed admin', 'Managed and overseen'],
    cta: 'Get an assistant',
    fit: 'admin is eating the hours you should be spending on the business itself.',
  },
];
