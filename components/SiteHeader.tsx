'use client'

import { useState } from 'react'
import { Col, Row, Section } from './Layout'
import type { SiteSettings } from '@/lib/content'

function MenuIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" fill="none"
         stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true" fill="none"
         stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  )
}

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Section as="header" className="site-header">
        <Row className="site-header__row">
          <Col className="site-header__col">
            <nav className="nav">
              <div className="nav__brand">
                <a className="nav__logo" href="/">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={settings.logo} alt={settings.logoAlt} width={240} />
                </a>
              </div>

              <button
                className="nav__toggle"
                type="button"
                aria-label="Open menu"
                aria-expanded={open}
                onClick={() => setOpen(true)}
              >
                <MenuIcon />
              </button>

              <ul className="nav__list">
                {settings.nav.map((item) => (
                  <li className="nav__item" key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </Col>
        </Row>
      </Section>

      <div
        className="nav-drawer"
        data-open={open}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
      >
        <div className="nav-drawer__panel" onClick={(e) => e.stopPropagation()}>
          <button
            className="nav-drawer__close"
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <CloseIcon />
          </button>
          <ul className="nav-drawer__list">
            {settings.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
