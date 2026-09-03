import { useCountdown } from "../hooks/useCountdown";
import { config } from "../utils/config";
import { FloralDivider } from "./Ornament";

function TimeUnit({ value, label }) {
  return (
    <div style={{ textAlign: "center", minWidth: 64 }}>
      <div
        style={{
          fontFamily: "var(--font-primary)",
          fontSize: "clamp(2.5rem, 7vw, 3.5rem)",
          fontWeight: 300,
          color: "var(--brown)",
          lineHeight: 1,
          marginBottom: "6px",
        }}
      >
        {String(value).padStart(2, "0")}
      </div>
      <div
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "10px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--gold)",
        }}
      >
        {label}
      </div>
    </div>
  );
}

export function Countdown() {
  const t = useCountdown(config.countdownTarget);
  const isPast = Object.values(t).every((v) => v === 0);

  return (
    <div style={{marginTop: 'auto'}}>
      <h1
        style={{
          fontFamily: "var(--font-secondary)",
          fontSize: "clamp(2.8rem, 8vw, 7.5rem)",
          fontWeight: 300,
          lineHeight: 1.1,
          color: "var(--brown)",
          letterSpacing: "-0.01em",
          marginBottom: "0.5rem",
          textAlign: "center",
        }}
      >
        Save the Date
      </h1>

      {isPast ? (
        <p
          style={{
            fontFamily: "var(--font-primary)",
            fontSize: "1.5rem",
            fontStyle: "italic",
            color: "var(--text-muted)",
          }}
        >
          Alhamdulillah, hari yang dinantikan telah tiba ✨
        </p>
      ) : (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "clamp(16px, 4vw, 40px)",
            flexWrap: "wrap",
          }}
        >
          <TimeUnit value={t.days} label="Hari" />
          <span
            style={{
              color: "var(--gold)",
              fontSize: "1.5rem",
              fontWeight: 300,
              marginBottom: "24px",
            }}
          >
            :
          </span>
          <TimeUnit value={t.hours} label="Jam" />
          <span
            style={{
              color: "var(--gold)",
              fontSize: "1.5rem",
              fontWeight: 300,
              marginBottom: "24px",
            }}
          >
            :
          </span>
          <TimeUnit value={t.minutes} label="Menit" />
          <span
            style={{
              color: "var(--gold)",
              fontSize: "1.5rem",
              fontWeight: 300,
              marginBottom: "24px",
            }}
          >
            :
          </span>
          <TimeUnit value={t.seconds} label="Detik" />
        </div>
      )}
    </div>
  );
}
