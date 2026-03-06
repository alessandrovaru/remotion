import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface Props {
  progress: number; // 0 to 1, drives node + text entrances
}

export const ProcessingNode: React.FC<Props> = ({ progress }) => {
  const frame = useCurrentFrame();

  const nodeOpacity = interpolate(progress, [0, 0.25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const nodeScale = interpolate(progress, [0, 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const text1Opacity = interpolate(progress, [0.32, 0.52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const text2Opacity = interpolate(progress, [0.58, 0.78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = 1 + 0.12 * Math.sin(frame * 0.18);
  const glowOpacity = 0.35 + 0.2 * Math.sin(frame * 0.14);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 56,
      }}
    >
      {/* Glowing node */}
      <div
        style={{
          position: "relative",
          width: 140,
          height: 140,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: nodeOpacity,
          transform: `scale(${nodeScale})`,
        }}
      >
        {/* Outer blur glow */}
        <div
          style={{
            position: "absolute",
            width: 140 * pulse * 1.6,
            height: 140 * pulse * 1.6,
            borderRadius: "50%",
            backgroundColor: "#2DD5AA",
            opacity: glowOpacity * 0.3,
            filter: "blur(28px)",
          }}
        />
        {/* Ring */}
        <div
          style={{
            position: "absolute",
            width: 120 * pulse,
            height: 120 * pulse,
            borderRadius: "50%",
            border: "2px solid rgba(45,213,170,0.5)",
          }}
        />
        {/* Core */}
        <div
          style={{
            position: "relative",
            width: 82,
            height: 82,
            borderRadius: "50%",
            backgroundColor: "#2DD5AA",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow:
              "0 0 40px #2DD5AA, 0 0 80px rgba(45,213,170,0.5)",
          }}
        >
          {/* Spark icon */}
          <svg
            width="34"
            height="34"
            viewBox="0 0 32 32"
            fill="none"
          >
            <path
              d="M18 3L8 18H16L14 29L24 14H16L18 3Z"
              fill="#245968"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Processing texts */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
        }}
      >
        <div
          style={{
            opacity: text1Opacity,
            display: "flex",
            alignItems: "center",
            gap: 14,
            transform: `translateY(${(1 - text1Opacity) * 20}px)`,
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
              fontWeight: 400,
              fontSize: 32,
              color: "rgba(255,255,255,0.8)",
            }}
          >
            AI extracting signal...
          </span>
        </div>

        <div
          style={{
            opacity: text2Opacity,
            display: "flex",
            alignItems: "center",
            gap: 14,
            transform: `translateY(${(1 - text2Opacity) * 20}px)`,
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
              fontWeight: 400,
              fontSize: 32,
              color: "rgba(255,255,255,0.8)",
            }}
          >
            Aligning with your profile...
          </span>
        </div>
      </div>
    </div>
  );
};
