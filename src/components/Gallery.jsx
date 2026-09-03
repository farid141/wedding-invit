import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { FloralDivider } from './Ornament'

// Placeholder gradient photos — ganti dengan URL Cloudinary Anda
const placeholderPhotos = [
  { id: 1, gradient: 'linear-gradient(135deg, #D4B896 0%, #B8966A 100%)', label: 'Foto 1' },
  { id: 2, gradient: 'linear-gradient(135deg, #C4A882 0%, #A07850 100%)', label: 'Foto 2' },
  { id: 3, gradient: 'linear-gradient(135deg, #E8D4BC 0%, #C4A882 100%)', label: 'Foto 3' },
  { id: 4, gradient: 'linear-gradient(135deg, #B8966A 0%, #8A6A42 100%)', label: 'Foto 4' },
  { id: 5, gradient: 'linear-gradient(135deg, #D4B896 0%, #A07850 100%)', label: 'Foto 5' },
  { id: 6, gradient: 'linear-gradient(135deg, #C4A882 0%, #B8966A 100%)', label: 'Foto 6' },
]

// Ekspor array ini dan isi dengan URL gambar sungguhan:
// export const photos = [
//   { id: 1, url: 'https://res.cloudinary.com/...', label: 'Prewedding 1' },
//   ...
// ]

export function Gallery() {
  const [ref, visible] = useScrollReveal()
  const [lightbox, setLightbox] = useState(null)

  return (
    <section ref={ref} style={{
      padding: '5rem 2rem',
      background: 'var(--cream-dark)',
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(30px)',
      transition: 'opacity 0.8s ease, transform 0.8s ease',
    }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '10px',
          letterSpacing: '0.25em',
          color: 'var(--gold)',
          textTransform: 'uppercase',
          textAlign: 'center',
          marginBottom: '0.5rem',
        }}>
          Galeri
        </p>
        <h2 style={{
          fontFamily: 'var(--font-primary)',
          fontSize: 'clamp(1.8rem, 5vw, 2.5rem)',
          fontWeight: 300,
          color: 'var(--brown)',
          textAlign: 'center',
          marginBottom: '0.75rem',
        }}>
          Momen Kami
        </h2>
        <FloralDivider style={{ marginBottom: '2.5rem' }} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
        }}>
          {placeholderPhotos.map((photo, i) => (
            <div
              key={photo.id}
              onClick={() => setLightbox(photo)}
              style={{
                aspectRatio: i === 0 || i === 3 ? '1/1.3' : '1/1',
                background: photo.url ? `url(${photo.url}) center/cover` : photo.gradient,
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.3s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'none'}
            >
              {/* Placeholder text */}
              {!photo.url && (
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.5)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '10px',
                  letterSpacing: '0.15em',
                }}>
                  {photo.label}
                </div>
              )}
            </div>
          ))}
        </div>

        <p style={{
          textAlign: 'center',
          fontFamily: 'var(--font-primary)',
          fontSize: '0.8rem',
          fontStyle: 'italic',
          color: 'var(--text-muted)',
          marginTop: '1rem',
        }}>
          Ganti placeholder dengan foto prewedding di <code style={{ fontStyle: 'normal', fontSize: '0.75rem' }}>src/components/Gallery.jsx</code>
        </p>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(30, 18, 10, 0.92)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000,
            cursor: 'pointer',
            animation: 'fadeIn 0.3s ease',
          }}
        >
          <div style={{
            width: 'min(90vw, 500px)',
            aspectRatio: '3/4',
            background: lightbox.url ? `url(${lightbox.url}) center/cover` : lightbox.gradient,
            borderRadius: 2,
          }} />
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: 'absolute', top: 20, right: 20,
              background: 'transparent',
              border: '0.5px solid rgba(255,255,255,0.3)',
              color: 'white',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              padding: '8px 14px',
            }}
          >
            Tutup
          </button>
        </div>
      )}
    </section>
  )
}
