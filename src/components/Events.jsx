import { useScrollReveal } from "../hooks/useScrollReveal";
import { config } from "../utils/config";
import { Countdown } from "./Countdown";
import venuePhoto from "@/assets/venue.png";

function EventCard({ title, event, delay }) {
  return (
    <div
      style={{
        padding: "2.5rem",
        flex: 1,
        minWidth: 260,
        maxWidth: 360,
        textAlign: "center",
        position: "relative",
        animationDelay: `${delay}ms`,
      }}
    >
      {/* Corner accents */}
      {[
        { top: 8, left: 8 },
        { top: 8, right: 8, transform: "rotate(90deg)" },
        { bottom: 8, right: 8, transform: "rotate(180deg)" },
        { bottom: 8, left: 8, transform: "rotate(270deg)" },
      ].map((pos, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill="none"
          style={{
            position: "absolute",
            width: 14,
            height: 14,
            opacity: 0.5,
            ...pos,
          }}
        >
          <path d="M1 1 L1 8" stroke="#B8966A" strokeWidth="0.8" />
          <path d="M1 1 L8 1" stroke="#B8966A" strokeWidth="0.8" />
        </svg>
      ))}

      <img
        src={event.photo}
        style={{
          height: 125,
        }}
      />

      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "1.25rem",
          color: "var(--gold)",
        }}
      >
        {title}
      </p>

      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "1.25rem",
          letterSpacing: "0.1em",
          color: "var(--gold)",
        }}
      >
        {event.time}
      </p>
    </div>
  );
}

export function Events() {
  const [ref, visible] = useScrollReveal();

  return (
    <section
      ref={ref}
      style={{
        padding: "5rem 2rem",
        background: "var(--cream)",
        minHeight: "100vh",
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(30px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",

          // PERBAIKAN: Tambahkan ini agar container memiliki tinggi penuh
          // dan sisa ruang kosongnya bisa mendorong Countdown ke bawah
          minHeight: "calc(100vh - 10rem)", // 10rem didapat dari padding section (5rem top + 5rem bottom)
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "1rem",
            color: "var(--brown)",
            textAlign: "center",
            marginBottom: "0.5rem",
          }}
        >
          Dengan penuh rasa syukur atas rahmat dan ridho Allah SWT, kami
          mengundang Bapak/Ibu/Saudara/i
          <br /> untuk hadir dan memberikan doa restu pada rangkaian acara
          pernikahan kami
          <br /> yang akan diselenggarakan pada:
        </p>
        <h2
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "clamp(1.8rem, 5vw, 2rem)",
            fontWeight: 300,
            color: "var(--gold)",
            textAlign: "center",
            marginBlock: "1.25rem",
          }}
        >
          {config.dateDisplay}
        </h2>

        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <EventCard title="Akad Nikah" event={config.akad} delay={0} />
          <EventCard title="Resepsi" event={config.resepsi} delay={150} />
        </div>

        {/* Venue */}
        <div
          style={{
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <img src={venuePhoto} alt="Venue" style={{ width: 100 }} />
          <p
            style={{
              fontSize: "1.5rem",
              textAlign: "center",
              marginTop: "0.5rem",
            }}
          >
            {config.venueName}
          </p>
          <p
            style={{
              fontSize: "1.25rem",
              textAlign: "center",
              marginTop: "0.5rem",
            }}
          >
            {config.venueAddress}
          </p>

          <button
            onClick={()=> window.open(config.venueMaps, '_blank')}
            style={{
              marginTop: "1rem",
              padding: "14px 40px",
              background: "var(--gold)",
              border: "0.5px solid var(--gold)",
              color: "var(--white)",
              fontFamily: "var(--font-sans)",
              fontSize: "1.25rem",
              cursor: "pointer",
              transition: "all 0.3s ease",
              position: "relative",
              overflow: "hidden",
            }}
          >
            Lihat Google Maps
          </button>
        </div>

        <Countdown />
      </div>
    </section>
  );
}
