import React from "react";

interface Props {
  springProgress: number; // 0 to 1, spring value from parent
}

export const InsightCard: React.FC<Props> = ({ springProgress }) => {
  const badgeProgress = Math.max(0, (springProgress - 0.55) / 0.45);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 28,
        width: "100%",
        padding: "0 48px",
        transform: `translateY(${(1 - springProgress) * 140}px) scale(${0.82 + 0.18 * springProgress})`,
        opacity: springProgress,
      }}
    >
      {/* Main card */}
      <div
        style={{
          background: "rgba(255,255,255,0.08)",
          borderRadius: 32,
          padding: "42px",
          width: "100%",
          border: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        {/* Card label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 26,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: "#2DD5AA",
              boxShadow: "0 0 10px #2DD5AA",
            }}
          />
          <span
            style={{
              fontFamily: "Roboto, sans-serif",
              fontWeight: 500,
              fontSize: 20,
              color: "#2DD5AA",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            Personalized Insight
          </span>
        </div>

        {/* Insight text */}
        <p
          style={{
            fontFamily: "Roboto, sans-serif",
            fontSize: 30,
            lineHeight: 1.6,
            color: "white",
            margin: 0,
            fontWeight: 300,
          }}
        >
          "As an entrepreneur, your key takeaway:{" "}
          <span style={{ fontWeight: 500, color: "#2DD5AA" }}>
            Systems beat motivation
          </span>{" "}
          — build routines that work without willpower."
        </p>

        {/* Source divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginTop: 28,
          }}
        >
          <div
            style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }}
          />
          <span
            style={{
              fontFamily: "Roboto, sans-serif",
              fontSize: 18,
              color: "rgba(255,255,255,0.35)",
            }}
          >
            The Tim Ferriss Show · Ep. 512
          </span>
        </div>
      </div>

      {/* Time saved badge */}
      <div
        style={{
          background: "#2DD5AA",
          borderRadius: 100,
          padding: "20px 56px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          opacity: badgeProgress,
          transform: `translateY(${(1 - badgeProgress) * 24}px) scale(${0.88 + 0.12 * badgeProgress})`,
          boxShadow:
            "0 0 32px rgba(45,213,170,0.6), 0 8px 32px rgba(0,0,0,0.3)",
        }}
      >
        <span style={{ fontSize: 34 }}>⚡</span>
        <span
          style={{
            fontFamily: '"Nunito Sans", sans-serif',
            fontWeight: 800,
            fontSize: 30,
            color: "#245968",
            letterSpacing: "-0.01em",
          }}
        >
          Time saved: +2 hours
        </span>
      </div>
    </div>
  );
};
