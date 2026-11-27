import { Col, Row, Section } from './Layout'
import type { SiteSettings } from '@/lib/content'

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const { contact, legal } = settings

  return (
    <Section as="footer" className="site-footer">
      <Row className="site-footer__nav-row">
        <Col className="site-footer__brand">
          <div className="site-footer__logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={settings.logo} alt={settings.logoAlt} width={250} />
          </div>
        </Col>

        <Col className="site-footer__links">
          {settings.footerLinks.map((item) => (
            <div className="site-footer__item" key={item.href}>
              <a className="footer-link" href={item.href}>
                {item.label}
              </a>
            </div>
          ))}
        </Col>

        <Col className="site-footer__contact">
          <div className="site-footer__item">
            <a className="footer-link" href={contact.phoneHref}>
              {contact.phone}
            </a>
          </div>
          <div className="site-footer__item">
            <a className="footer-link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </div>
        </Col>
      </Row>

      <Row className="site-footer__legal-row">
        <Col className="site-footer__legal-col">
          <p className="site-footer__legal">
            {legal.copyright}{' '}
            <a href={legal.privacyHref}>{legal.privacyLabel}</a>
          </p>
        </Col>
      </Row>
    </Section>
  )
}
