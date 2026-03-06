import React from "react";
import { useCurrentFrame } from "remotion";

interface Props {
  compress: number; // 0 = full size, 1 = fully compressed
}

const BARS = [
  42, 68, 85, 58, 92, 74, 96, 62, 80, 48, 73, 88, 52, 97, 82,
  66, 89, 45, 72, 96, 81, 57, 90, 63, 98, 74, 44, 79, 54, 87,
  60, 94, 42, 70, 84, 50, 77, 61, 93, 67,
];

export const PodcastWave: React.FC<Props> = ({ compress }) => {
  const frame = useCurrentFrame();
  const scale = 1 - compress;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 28,
        width: "100%",
        padding: "0 56px",
        transform: `scale(${scale})`,
        opacity: scale,
        transformOrigin: "center center",
      }}
    >
      {/* Player card */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          background: "rgba(255,255,255,0.08)",
          borderRadius: 24,
          padding: "24px 32px",
          width: "100%",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        {/* Play button */}
        <div
          style={{
            width: 58,
            height: 58,
            borderRadius: "50%",
            background: "#2DD5AA",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            boxShadow: "0 0 22px rgba(45,213,170,0.45)",
          }}
        >
          <div
            style={{
              width: 0,
              height: 0,
              borderStyle: "solid",
              borderWidth: "11px 0 11px 20px",
              borderColor: "transparent transparent transparent #245968",
              marginLeft: 5,
            }}
          />
        </div>

        <div>
          <div
            style={{
              color: "white",
              fontFamily: "Roboto, sans-serif",
              fontWeight: 500,
              fontSize: 28,
              lineHeight: 1.2,
            }}
          >
            The Tim Ferriss Show
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.5)",
              fontFamily: "Roboto, sans-serif",
              fontSize: 20,
              marginTop: 5,
            }}
          >
            Ep. 512 · 2h 15min
          </div>
        </div>
      </div>

      {/* Waveform bars */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          width: "100%",
          height: 120,
        }}
      >
        {BARS.map((base, i) => {
          const animated =
            base +
            Math.sin(frame * 0.13 + i * 0.5) * 14 +
            Math.sin(frame * 0.08 + i * 0.3) * 9;
          const isPlayed = i < BARS.length * 0.38;

          return (
            <div
              key={i}
              style={{
                width: 8,
                height: Math.max(6, animated),
                borderRadius: 5,
                backgroundColor: isPlayed
                  ? "#2DD5AA"
                  : "rgba(45,213,170,0.35)",
                flexShrink: 0,
              }}
            />
          );
        })}
      </div>

      {/* Progress bar + timestamps */}
      <div style={{ width: "100%" }}>
        <div
          style={{
            background: "rgba(255,255,255,0.12)",
            borderRadius: 6,
            height: 5,
          }}
        >
          <div
            style={{
              background: "#2DD5AA",
              width: "38%",
              height: "100%",
              borderRadius: 6,
            }}
          />
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 10,
            fontFamily: "Roboto, sans-serif",
            fontSize: 18,
            color: "rgba(255,255,255,0.45)",
          }}
        >
          <span>51:24</span>
          <span>-1:23:36</span>
        </div>
      </div>
    </div>
  );
};
