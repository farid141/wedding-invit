import { useScrollReveal } from '../hooks/useScrollReveal'
import { FloralDivider } from './Ornament'
import coupleImage from "@/assets/couple.png"

export const AyatQuran = (second) => {
  const [ref, visible] = useScrollReveal();

  return (
    <section
      ref={ref}
      style={{
        padding: "5rem 2rem",
        background: `linear-gradient(180deg, var(--cream) 0%, var(--cream-dark) 100%)`,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(30px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
        minHeight: "100vh",
      }}
    >
      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <img
          src={coupleImage}
          style={{
            width: 250,
            borderRadius: "50%",
            border: "0.5px solid var(--gold-light)",
            margin: "5rem auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.5rem",
            fontFamily: "var(--font-primary)",
          }}
        />

        {/* Bismillah */}
        <p style={{
          fontFamily: 'var(--font-arab)',
          fontSize: '1.75rem',
          letterSpacing: '0.2em',
          color: 'var(--gold)',
          textTransform: 'uppercase',
          marginBottom: '2rem',
          opacity: 0.8,
        }}>
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ
        </p>

        <p
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "1.25rem",
            color: "var(--text-muted)",
            lineHeight: 1.8,
            marginBottom: "2rem",
            padding: "0 1rem",
          }}
        >
          "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu
          pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa
          tenteram kepadanya."
        </p>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "1.25rem",
            letterSpacing: "0.15em",
            color: "var(--gold)",
            marginBottom: "3rem",
          }}
        >
          — QS. Ar-Rum: 21
        </p>

        <FloralDivider style={{ marginBottom: "3rem" }} />
      </div>
    </section>
  );
};
