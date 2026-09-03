import { useScrollReveal } from '../hooks/useScrollReveal'
import { config } from '../utils/config'
import { FloralDivider } from './Ornament'

function PersonCard({ person, align }) {
  return (
    <div style={{ textAlign: 'center', flex: 1, minWidth: 200, maxWidth: 280 }}>
      <div style={{
        width: 80, height: 80,
        borderRadius: '50%',
        border: '0.5px solid var(--gold-light)',
        margin: '0 auto 1.25rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--cream-dark)',
        color: 'var(--gold)',
        fontSize: '1.5rem',
        fontFamily: 'var(--font-primary)',
      }}>
        {person.firstName}
      </div>
      <h3 style={{
        fontFamily: 'var(--font-primary)',
        fontSize: '1.4rem',
        fontWeight: 400,
        color: 'var(--brown)',
        marginBottom: '6px',
      }}>
        {person.lastName}
      </h3>
      <p style={{
        fontFamily: 'var(--font-primary)',
        fontSize: '0.85rem',
        color: 'var(--text-muted)',
        fontStyle: 'italic',
        lineHeight: 1.6,
      }}>
        Putri dari<br />{person.parents}
      </p>
    </div>
  )
}

export function Couple() {
  const [ref, visible] = useScrollReveal()

  return (
    <section ref={ref} style={{
      padding: '5rem 2rem',
      background: `linear-gradient(180deg, var(--cream) 0%, var(--cream-dark) 100%)`,
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : 'translateY(30px)',
      transition: 'opacity 0.8s ease, transform 0.8s ease',
      minHeight: '100vh',
    }}>
      <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
        <p style={{
          fontFamily: 'var(--font-primary)',
          fontSize: '1rem',
          fontStyle: 'italic',
          color: 'var(--text-muted)',
          lineHeight: 1.8,
          marginBottom: '2rem',
          padding: '0 1rem',
        }}>
          "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya."
        </p>
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '10px',
          letterSpacing: '0.15em',
          color: 'var(--gold)',
          marginBottom: '3rem',
        }}>
          — QS. Ar-Rum: 21
        </p>

        <FloralDivider style={{ marginBottom: '3rem' }} />

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: '2rem',
          flexWrap: 'wrap',
        }}>
          <PersonCard person={config.bride} />
          <div style={{
            fontFamily: 'var(--font-primary)',
            fontSize: '2.5rem',
            fontStyle: 'italic',
            color: 'var(--gold)',
            alignSelf: 'center',
            padding: '0 0.5rem',
            marginTop: '-1rem',
          }}>
            &amp;
          </div>
          <PersonCard person={config.groom} />
        </div>
      </div>
    </section>
  )
}
