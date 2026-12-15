import { money } from './money';

export interface Question { q: string; a: string }
export interface QuestionGroup { title: string; items: Question[] }

export const faq: QuestionGroup[] = [
  {
    title: 'Prices and scope',
    items: [
      { q: 'How much does a website cost?', a: 'Website development is £150. That covers designing and building a mobile-friendly business website with service pages and enquiry forms.' },
      { q: 'What does website maintenance cost, and what’s included?', a: 'It is £80 per year. We maintain your website and make updates. We agree with you what’s covered and how often updates are made before work begins.' },
      { q: 'How much is an app?', a: 'Apps are quoted individually. <a href="/contact/?service=apps">Tell us what it needs to do</a> and request a quote.' },
      { q: 'How much are paid ads and digital marketers?', a: 'Both are quoted individually. Tell us about your <a href="/contact/?service=ads">advertising</a> or the <a href="/contact/?service=marketers">marketer you need</a> and request a quote.' },
      { q: 'Is ad spend included in your fee?', a: 'No. Ad spend is separate from our management fee, and you pay it straight to Meta, TikTok or LinkedIn.' },
      { q: 'What are the monthly services?', a: `Social media management is ${money('£300', '₦300,000')} per month. Managed virtual assistant services are ${money('£350', '₦350,000')} per month.` },
    ],
  },
  {
    title: 'The work',
    items: [
      { q: 'Will my app definitely appear on Google Play and the App Store?', a: 'We will help you submit it, but each store decides whether to approve it. However, we have a 98% success rate.' },
      { q: 'What can a virtual assistant do for me?', a: 'Manage emails, schedules, customer enquiries and other administrative tasks that we agree with you.' },
      { q: 'What does social media management include?', a: 'Our team can handle content planning, graphic design, video creation, publishing, account management and performance reporting.' },
      { q: 'How is paid advertising different from social media management?', a: 'Social media management covers your everyday posts and accounts. Paid advertising management covers the campaigns you pay the platforms to show.' },
    ],
  },
  {
    title: 'Trust and safety',
    items: [
      { q: 'Where are you based?', a: 'We’re UK-based and insured. Kingshand is a trading business of Custoris Ltd.' },
      { q: 'How do you screen your people?', a: 'Screening includes detailed identity checks, three character reference checks, DBS checks for UK-based personnel where applicable, and Police Character Certificates for Nigerian personnel.' },
      { q: 'Who do I speak to about my virtual assistant?', a: 'A dedicated management team oversees your assistant’s work and gives your business a point of contact.' },
    ],
  },
];
