import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { config } from "../utils/config";
import { FloralDivider } from "./Ornament";
import giftPhoto from "@/assets/gift.png";

function RekeningCard({ rek }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(rek.number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      style={{
        background: "var(--white)",
        border: "0.5px solid var(--border)",
        padding: "1.75rem",
        flex: 1,
        minWidth: 220,
        maxWidth: 300,
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "1.5rem",
          letterSpacing: "0.2em",
          color: "var(--gold)",
          textTransform: "uppercase",
          marginBottom: "0.75rem",
        }}
      >
        {rek.bank}
      </p>
      <p
        style={{
          fontFamily: "var(--font-primary)",
          fontSize: "1.5rem",
          fontWeight: 300,
          color: "var(--brown)",
          letterSpacing: "0.1em",
          marginBottom: "6px",
        }}
      >
        {rek.number}
      </p>
      <p
        style={{
          fontFamily: "var(--font-primary)",
          fontSize: "1rem",
          fontStyle: "italic",
          color: "var(--text-muted)",
          marginBottom: "1.25rem",
        }}
      >
        a.n. {rek.name}
      </p>
      <button
        onClick={copy}
        style={{
          padding: "8px 24px",
          background: "transparent",
          border: `0.5px solid ${copied ? "var(--gold)" : "var(--border)"}`,
          color: copied ? "var(--gold)" : "var(--text-muted)",
          fontFamily: "var(--font-sans)",
          fontSize: "1rem",
          cursor: "pointer",
          transition: "all 0.2s ease",
          width: "100%",
        }}
      >
        {copied ? "✓ Tersalin" : "Salin Nomor"}
      </button>
    </div>
  );
}

export function Amplop() {
  const [ref, visible] = useScrollReveal();

  return (
    <section
      ref={ref}
      style={{
        minHeight: "100vh",
        padding: "5rem 2rem",
        background: `linear-gradient(160deg, var(--cream-dark) 0%, var(--cream) 100%)`,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(30px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
      }}
    >
      <div
        style={{
          height: "100%",
          maxWidth: 700,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-secondary)",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            fontWeight: 300,
            color: "var(--brown)",
            marginBottom: "0.75rem",
          }}
        >
          Wedding Gift
        </h2>
        <FloralDivider style={{ marginBottom: "1rem" }} />

        <p
          style={{
            fontFamily: "var(--font-primary)",
            color: "var(--text-muted)",
            fontSize: "1.25rem",
            marginBottom: "2.5rem",
            maxWidth: 400,
            margin: "0 auto 2.5rem",
          }}
        >
          Doa restu Anda adalah hadiah terindah bagi kami. Namun jika Anda ingin
          memberikan hadiah, kami dengan rendah hati menerimanya melalui:
        </p>

        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          {config.rekening.map((rek, i) => (
            <RekeningCard key={i} rek={rek} />
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          <img
            src={giftPhoto}
            style={{ width: 100, margin: "0 auto 1.5rem", display: "block" }}
          />
          <p
            style={{
              fontFamily: "var(--font-primary)",
              color: "var(--text-muted)",
              fontSize: "2rem",
              marginBottom: "2.5rem",
              maxWidth: 400,
              margin: "0 auto 2.5rem",
            }}
          >
            Kirim Hadiah
          </p>
          <p
            style={{
              fontFamily: "var(--font-primary)",
              color: "var(--text-muted)",
              fontSize: "1.5rem",
              marginBottom: "1rem",
              maxWidth: 400,
              margin: "0 auto 2.5rem",
            }}
          >
            {config.giftPerson}
          </p>
          <p
            style={{
              fontFamily: "var(--font-primary)",
              color: "var(--text-muted)",
              fontSize: "1.25rem",
              maxWidth: 400,
              margin: "0 auto 2.5rem",
            }}
          >
            {config.giftAddress}
          </p>
          <p
            style={{
              fontFamily: "var(--font-primary)",
              color: "var(--text-muted)",
              fontSize: "1.25rem",
              maxWidth: 400,
              margin: "0 auto 2.5rem",
              fontStyle: "italic",
            }}
          >
            {config.giftAddressHint}
          </p>
        </div>
      </div>
    </section>
  );
}
