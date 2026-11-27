import { defineConfig, type Collection, type TinaField } from 'tinacms'

const link = [
  { type: 'string' as const, name: 'label', label: 'Label', required: true },
  { type: 'string' as const, name: 'href', label: 'Link', required: true },
]

const cta = [
  { type: 'string' as const, name: 'ctaLabel', label: 'Button label' },
  { type: 'string' as const, name: 'ctaHref', label: 'Button link' },
]

const seo = [
  { type: 'string' as const, name: 'title', label: 'Browser title', required: true },
  {
    type: 'string' as const, name: 'description', label: 'Meta description',
    ui: { component: 'textarea' as const },
  },
]

/** A card: picture, short heading, short body. Used on all three inner pages. */
const card = (imageLabel: string): TinaField => ({
  type: 'object' as const,
  name: 'cards',
  label: 'Cards',
  list: true,
  ui: { itemProps: (item: { heading?: string }) => ({ label: item?.heading }) },
  fields: [
    { type: 'image' as const, name: 'image', label: imageLabel },
    { type: 'string' as const, name: 'imageAlt', label: 'Image alt text' },
    { type: 'string' as const, name: 'heading', label: 'Heading' },
    { type: 'string' as const, name: 'body', label: 'Body', ui: { component: 'textarea' as const } },
  ],
})

/**
 * One collection per page. Each is a single document with a fixed shape, so the
 * editor changes words and pictures and the layout can't drift. `match` scopes
 * each collection to its own file inside content/pages.
 */
const page = (name: string, label: string, fields: TinaField[]): Collection => ({
  name,
  label,
  path: 'content/pages',
  format: 'json',
  match: { include: name },
  ui: { allowedActions: { create: false, delete: false } },
  fields: [...seo, ...fields],
})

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
        ui: { allowedActions: { create: false, delete: false } },
        fields: [
          { type: 'image', name: 'logo', label: 'Logo' },
          { type: 'string', name: 'logoAlt', label: 'Logo alt text' },
          {
            type: 'object', name: 'nav', label: 'Header navigation', list: true,
            ui: { itemProps: (item) => ({ label: item?.label }) }, fields: link,
          },
          {
            type: 'object', name: 'footerLinks', label: 'Footer links', list: true,
            ui: { itemProps: (item) => ({ label: item?.label }) }, fields: link,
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
          {
            // Shared so the bio is written once and shown on Home and About.
            type: 'object', name: 'therapist', label: 'Therapist bio (Home and About)',
            fields: [
              { type: 'string', name: 'headingLines', label: 'Heading (one line per row)', list: true },
              {
                type: 'string', name: 'body', label: 'Body (one paragraph per item)',
                list: true, ui: { component: 'textarea' },
              },
              { type: 'image', name: 'photo', label: 'Portrait' },
              { type: 'string', name: 'photoAlt', label: 'Portrait alt text' },
              ...cta,
            ],
          },
        ],
      },

      page('home', 'Home Page', [
        {
          type: 'object', name: 'hero', label: 'Hero',
          fields: [
            { type: 'string', name: 'heading', label: 'Heading', ui: { component: 'textarea' } },
            { type: 'string', name: 'body', label: 'Body', ui: { component: 'textarea' } },
            { type: 'image', name: 'image', label: 'Panel image' },
            { type: 'string', name: 'imageAlt', label: 'Panel image alt text' },
            ...cta,
          ],
        },
        {
          type: 'object', name: 'approach', label: 'Approach band',
          fields: [
            { type: 'string', name: 'heading', label: 'Heading', ui: { component: 'textarea' } },
            { type: 'string', name: 'body', label: 'Body', ui: { component: 'textarea' } },
            { type: 'image', name: 'image', label: 'Panel image' },
            { type: 'string', name: 'imageAlt', label: 'Panel image alt text' },
            ...cta,
          ],
        },
      ]),

      page('about', 'About Page', [
        {
          type: 'object', name: 'banner', label: 'Page banner',
          fields: [
            { type: 'string', name: 'heading', label: 'Heading' },
            { type: 'rich-text', name: 'body', label: 'Body' },
            { type: 'image', name: 'image', label: 'Background image' },
          ],
        },
        {
          type: 'object', name: 'approach', label: 'My Approach',
          fields: [
            { type: 'string', name: 'eyebrow', label: 'Small label above the heading' },
            { type: 'string', name: 'heading', label: 'Heading' },
            card('Icon'),
            ...cta,
          ],
        },
      ]),

      page('service', 'Services Page', [
        { type: 'string', name: 'heading', label: 'Page heading' },
        card('Photo'),
        {
          type: 'object', name: 'cta', label: 'Call to action band',
          fields: [
            { type: 'string', name: 'heading', label: 'Heading', ui: { component: 'textarea' } },
            { type: 'image', name: 'pattern', label: 'Background pattern' },
            ...cta,
          ],
        },
        {
          type: 'object', name: 'faq', label: 'Frequently asked questions',
          fields: [
            { type: 'string', name: 'eyebrow', label: 'Small label above the heading' },
            { type: 'string', name: 'heading', label: 'Heading' },
            {
              type: 'object', name: 'items', label: 'Questions', list: true,
              ui: { itemProps: (item: { question?: string }) => ({ label: item?.question }) },
              fields: [
                { type: 'string', name: 'question', label: 'Question' },
                {
                  type: 'string', name: 'answer', label: 'Answer (one paragraph per item)',
                  list: true, ui: { component: 'textarea' },
                },
              ],
            },
          ],
        },
      ]),

      page('contact', 'Contact Page', [
        { type: 'string', name: 'heading', label: 'Page heading' },
        card('Icon'),
        {
          type: 'object', name: 'cta', label: 'Call to action band',
          fields: [
            { type: 'string', name: 'heading', label: 'Heading', ui: { component: 'textarea' } },
            { type: 'string', name: 'body', label: 'Body', ui: { component: 'textarea' } },
            ...cta,
          ],
        },
      ]),
    ],
  },
})
