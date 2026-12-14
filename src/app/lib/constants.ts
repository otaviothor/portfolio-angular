import { Language } from '../services/language.service';

export const SITE_LINKS = {
  cv: {
    en: 'https://otaviothor.notion.site/Ot-vio-Silva-2e4f0535cd19809e914edc99100a9626/',
    pt: 'https://otaviothor.notion.site/Ot-vio-Silva-ed03a816dd5d498395f8a415976de0cb/',
  },
  work: 'https://omni.com.br/',
  headerLabels: {
    pt: { home: 'sobre', cv: 'cv' },
    en: { home: 'about', cv: 'cv' },
  } satisfies Record<Language, { home: string; cv: string }>,
  socialLinks: [
    { title: 'Email', href: 'mailto:otaviosilva2632@gmail.com', color: '#BB001B', icon: 'mail' },
    { title: 'LinkedIn', href: 'https://linkedin.com/in/otaviosilva02/', color: '#0077b5', icon: 'linkedin' },
    { title: 'GitHub', href: 'https://github.com/otaviothor/', color: '#777', icon: 'github' },
  ],
} as const;
