import type { TinaMarkdownContent } from 'tinacms/dist/rich-text'

/**
 * Shapes the templates render against.
 *
 * Tina's generated types mark every field optional, which would push null
 * checks into every component. These mirror the collections in
 * `tina/config.ts` and are applied once, at each route's client boundary.
 */

export type Link = { label: string; href: string }

type Cta = { ctaLabel: string; ctaHref: string }

export type Therapist = Cta & {
  headingLines: string[]
  body: string[]
  photo: string
  photoAlt: string
}

export type SiteSettings = {
  logo: string
  logoAlt: string
  nav: Link[]
  footerLinks: Link[]
  contact: { phone: string; phoneHref: string; email: string }
  legal: { copyright: string; privacyLabel: string; privacyHref: string }
  therapist: Therapist
}

export type CardContent = {
  image?: string
  imageAlt?: string
  heading?: string
  body?: string
}

type Seo = { title: string; description: string }

export type HomeContent = Seo & {
  hero: Cta & { heading: string; body: string; image: string; imageAlt: string }
  approach: Cta & { heading: string; body: string; image: string; imageAlt: string }
}

export type AboutContent = Seo & {
  banner: { heading: string; body?: TinaMarkdownContent; image?: string }
  approach: Cta & { eyebrow: string; heading: string; cards: CardContent[] }
}

export type ServiceContent = Seo & {
  heading: string
  cards: CardContent[]
  cta: Cta & { heading: string; pattern?: string }
  faq: {
    eyebrow?: string
    heading: string
    items: { question?: string; answer?: string[] }[]
  }
}

export type ContactContent = Seo & {
  heading: string
  cards: CardContent[]
  cta: Cta & { heading: string; body: string }
}
