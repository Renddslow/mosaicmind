/**
 * Shapes the templates render against.
 *
 * Tina's generated types mark every field optional, which would push null
 * checks into every component. These mirror the schema in `tina/config.ts`
 * and are applied once, at the boundary in `app/home-page.tsx`.
 */

export type Link = { label: string; href: string }

export type SiteSettings = {
  logo: string
  logoAlt: string
  nav: Link[]
  footerLinks: Link[]
  contact: { phone: string; phoneHref: string; email: string }
  legal: { copyright: string; privacyLabel: string; privacyHref: string }
}

type Cta = { ctaLabel: string; ctaHref: string }

export type HomeContent = {
  title: string
  description: string
  hero: Cta & { heading: string; body: string; image: string; imageAlt: string }
  therapist: Cta & {
    headingLines: string[]
    body: string[]
    photo: string
    photoAlt: string
  }
  approach: Cta & { heading: string; body: string; image: string; imageAlt: string }
}
