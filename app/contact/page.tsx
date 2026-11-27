import type { Metadata } from 'next'
import client from '@/tina/__generated__/client'
import ContactPage from './contact-page'

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await client.queries.contact({ relativePath: 'contact.json' })
  return { title: data.contact.title, description: data.contact.description ?? undefined }
}

export default async function Page() {
  const [page, settings] = await Promise.all([
    client.queries.contact({ relativePath: 'contact.json' }),
    client.queries.settings({ relativePath: 'site.json' }),
  ])
  return <ContactPage page={page} settings={settings} />
}
