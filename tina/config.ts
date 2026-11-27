import { defineConfig } from 'tinacms'

const linkFields = [
  { type: 'string' as const, name: 'label', label: 'Label', required: true },
  { type: 'string' as const, name: 'href', label: 'Link', required: true },
]

/** Reused by all three content bands - every band has a button. */
const ctaFields = [
  { type: 'string' as const, name: 'ctaLabel', label: 'Button label' },
  { type: 'string' as const, name: 'ctaHref', label: 'Button link' },
]

export default defineConfig({
  branch: process.env.NEXT_PUBLIC_TINA_BRANCH || 'main',
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,

  build: { outputFolder: 'admin', publicFolder: 'public' },
  media: { tina: { mediaRoot: 'images', publicFolder: 'public' } },

  schema: {
    collections: [
      {
        name: 'settings',
        label: 'Site Settings',
        path: 'content/settings',
        format: 'json',
        // One document, shared by every page. Editors shouldn't be able to add
        // or remove it.
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { type: 'image', name: 'logo', label: 'Logo' },
          { type: 'string', name: 'logoAlt', label: 'Logo alt text' },
          {
            type: 'object', name: 'nav', label: 'Header navigation', list: true,
            ui: { itemProps: (item) => ({ label: item?.label }) },
            fields: linkFields,
          },
          {
            type: 'object', name: 'footerLinks', label: 'Footer links', list: true,
            ui: { itemProps: (item) => ({ label: item?.label }) },
            fields: linkFields,
          },
          {
            type: 'object', name: 'contact', label: 'Contact',
            fields: [
              { type: 'string', name: 'phone', label: 'Phone (displayed)' },
              { type: 'string', name: 'phoneHref', label: 'Phone (tel: link)' },
              { type: 'string', name: 'email', label: 'Email' },
            ],
          },
          {
            type: 'object', name: 'legal', label: 'Footer legal line',
            fields: [
              { type: 'string', name: 'copyright', label: 'Copyright text' },
              { type: 'string', name: 'privacyLabel', label: 'Privacy link label' },
              { type: 'string', name: 'privacyHref', label: 'Privacy link' },
            ],
          },
        ],
      },
      {
        name: 'page',
        label: 'Pages',
        path: 'content/pages',
        format: 'json',
        // The layout is fixed by design; editors change words and images only.
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { type: 'string', name: 'title', label: 'Browser title', required: true },
          { type: 'string', name: 'description', label: 'Meta description', ui: { component: 'textarea' } },
          {
            type: 'object', name: 'hero', label: 'Hero',
            fields: [
              { type: 'string', name: 'heading', label: 'Heading', ui: { component: 'textarea' } },
              { type: 'string', name: 'body', label: 'Body', ui: { component: 'textarea' } },
              { type: 'image', name: 'image', label: 'Panel image' },
              { type: 'string', name: 'imageAlt', label: 'Panel image alt text' },
              ...ctaFields,
            ],
          },
          {
            type: 'object', name: 'therapist', label: 'Therapist band',
            fields: [
              {
                type: 'string', name: 'headingLines', label: 'Heading (one line per row)',
                list: true,
              },
              {
                type: 'string', name: 'body', label: 'Body (one paragraph per item)',
                list: true, ui: { component: 'textarea' },
              },
              { type: 'image', name: 'photo', label: 'Portrait' },
              { type: 'string', name: 'photoAlt', label: 'Portrait alt text' },
              ...ctaFields,
            ],
          },
          {
            type: 'object', name: 'approach', label: 'Approach band',
            fields: [
              { type: 'string', name: 'heading', label: 'Heading', ui: { component: 'textarea' } },
              { type: 'string', name: 'body', label: 'Body', ui: { component: 'textarea' } },
              { type: 'image', name: 'image', label: 'Panel image' },
              { type: 'string', name: 'imageAlt', label: 'Panel image alt text' },
              ...ctaFields,
            ],
          },
        ],
      },
    ],
  },
})
