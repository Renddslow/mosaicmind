import { TinaMarkdown } from 'tinacms/dist/rich-text'
import type { TinaMarkdownContent } from 'tinacms/dist/rich-text'
import { Col, Row, Section } from './Layout'

/** Full-bleed title band with a photo washed back behind the type. */
export function PageBanner({
  heading,
  body,
  image,
}: {
  heading: string
  body?: TinaMarkdownContent
  image?: string
}) {
  return (
    <Section className="banner">
      {image && (
        <div className="banner__image" style={{ backgroundImage: `url(${image})` }} aria-hidden />
      )}
      <Row>
        <Col className="banner__col">
          <h1 className="banner__heading">{heading}</h1>
          {body && (
            <div className="banner__body">
              <TinaMarkdown content={body} />
            </div>
          )}
        </Col>
      </Row>
    </Section>
  )
}
