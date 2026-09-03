import { useScrollReveal } from "../hooks/useScrollReveal";
import { config } from "../utils/config";

function PersonCard({ person, align }) {
  return (
    <div style={{ textAlign: "center", flex: 1, minWidth: 200, maxWidth: 280 }}>
      <img
        src={person.photo}
        style={{
          width: 250,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.5rem",
          fontFamily: "var(--font-primary)",
        }}
      />

      <h3
        style={{
          fontFamily: "var(--font-secondary)",
          fontSize: "3rem",
          fontWeight: 400,
          color: "var(--gold)",
          marginBottom: "6px",
        }}
      >
        {person.firstName}
        <br />
        {person.lastName}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-primary)",
          fontSize: "1.25rem",
          color: "var(--text-muted)",
          lineHeight: 1.6,
        }}
      >
        {person.position}
        <br />
        {person.parents}
      </p>
    </div>
  );
}

export function Couple() {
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
        {/* Bismillah */}
        <p
          style={{
            fontFamily: "var(--font-arab)",
            fontSize: "2.5rem",
            letterSpacing: "0.2em",
            color: "var(--gold)",
            textTransform: "uppercase",
            marginBottom: "2rem",
            opacity: 0.8,
          }}
        >
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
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
          Assalamu’alaikum Warrahmatullahi Wabarakatuh
        </p>
        <p
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "1rem",
            color: "var(--text-muted)",
            lineHeight: 1.8,
            marginBottom: "2rem",
            padding: "0 1rem",
          }}
        >
          Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud
          <br/>
          menyelenggarakan acara pernikahan putra-putri kami:
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: "2rem",
            flexWrap: "wrap",
          }}
        >
          <PersonCard person={config.bride} />
          <div
            style={{
              fontFamily: "var(--font-primary)",
              fontSize: "2.5rem",
              fontStyle: "italic",
              color: "var(--gold)",
              alignSelf: "center",
              padding: "0 0.5rem",
              marginTop: "-1rem",
            }}
          >
            <span style={{ fontFamily: "var(--font-secondary)" }}>&amp;</span>
          </div>
          <PersonCard person={config.groom} />
        </div>
      </div>
    </section>
  );
}
