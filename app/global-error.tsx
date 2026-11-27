'use client'

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body>
        <link rel="stylesheet" href="/main.css" />
        <main className="section" style={{ padding: '80px 5%', textAlign: 'center' }}>
          <h1 className="approach__heading" style={{ textAlign: 'center' }}>
            Something went wrong.
          </h1>
          <p className="approach__body" style={{ textAlign: 'center' }}>
            Please try again, or email us at contact@mosaicmind.co.
          </p>
          <p style={{ marginTop: 30 }}>
            <button className="btn btn--dark" type="button" onClick={reset}>
              <span className="btn__label">Try again</span>
            </button>
          </p>
        </main>
      </body>
    </html>
  )
}
