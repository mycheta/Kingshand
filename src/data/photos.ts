// Every photo on the site, by slot. Until a file named <slot>.jpg exists in
// src/assets/photos, the page shows the Unsplash original from `id`.
export interface PhotoMeta { id: string; alt: string; pos?: string }

export const photos = {
  hero: { id: '1702301266409-ed1bfe210971', alt: 'Two colleagues smiling as they work on a laptop together', pos: '50% 40%' },
  websites: { id: '1585076641399-5c06d1b3365f', alt: 'A laptop on a tidy desk with a plant beside it', pos: '50% 50%' },
  maintenance: { id: '1617529497471-9218633199c0', alt: 'Code open on a laptop screen on a desk', pos: '50% 50%' },
  apps: { id: '1544725121-be3bf52e2dc8', alt: 'Hands holding a smartphone showing an app', pos: '50% 50%' },
  social: { id: '1746014602051-7df113ffcd6e', alt: 'A phone on a desk beside a cup of coffee', pos: '50% 50%' },
  assistants: { id: '1758519288197-69c459bd55d1', alt: 'A man on a phone call at his desk', pos: '50% 40%' },
  ads: { id: '1460925895917-afdab827c52f', alt: 'A laptop showing campaign performance charts on a glass desk', pos: '50% 50%' },
  marketers: { id: '1542744173-05336fcc7ad4', alt: 'Someone reviewing marketing reports on a laptop', pos: '50% 50%' },
  team: { id: '1556565681-306458ef93cd', alt: 'A team gathered around a table working together', pos: '50% 50%' },
  care: { id: '1758873271687-ec6b5bc28fe8', alt: 'Colleagues talking through a project at a table', pos: '50% 50%' },
  contact: { id: '1758874383719-7c801adb7e5c', alt: 'A smiling man on a phone call', pos: '50% 40%' },
} satisfies Record<string, PhotoMeta>;

export type PhotoSlot = keyof typeof photos;
