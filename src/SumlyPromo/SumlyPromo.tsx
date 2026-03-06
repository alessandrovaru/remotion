import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";
import { PodcastWave } from "./PodcastWave";
import { ProcessingNode } from "./ProcessingNode";
import { InsightCard } from "./InsightCard";

/**
 * SUMLY Promo — 10s vertical video (1080×1920, 30fps)
 *
 * Seq 1 (0–90f  / 0–3s):  "Stop Drowning in Podcasts." + podcast wave
 * Seq 2 (90–180f / 3–6s):  Wave compresses → AI processing node
 * Seq 3 (180–300f / 6–10s): Insight card springs in + CTA
 */
export const SumlyPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Sequence opacities ────────────────────────────────────────────────────
  const seq1Opacity = interpolate(frame, [0, 12, 75, 90], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const seq2Opacity = interpolate(frame, [88, 104, 164, 180], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const seq3Opacity = interpolate(frame, [178, 196], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Seq 1 ─────────────────────────────────────────────────────────────────
  const title1Spring = spring({ frame, fps, config: { damping: 20, stiffness: 80 } });
  const title1Y = interpolate(title1Spring, [0, 1], [90, 0]);

  // ── Seq 2 ─────────────────────────────────────────────────────────────────
  // Wave collapses to a point: frames 90 → 148
  const waveCompress = interpolate(frame, [90, 148], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Node + texts emerge: frames 128 → 178
  const nodeProgress = interpolate(frame, [128, 178], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Seq 3 ─────────────────────────────────────────────────────────────────
  const title3Spring = spring({
    frame: Math.max(0, frame - 182),
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const title3Y = interpolate(title3Spring, [0, 1], [70, 0]);

  // Card bounces in — characteristic spring with slight overshoot
  const cardSpring = spring({
    frame: Math.max(0, frame - 190),
    fps,
    config: { damping: 11, stiffness: 85, mass: 1.2 },
  });

  // CTA fades in near end
  const ctaOpacity = interpolate(frame, [248, 268], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaY = interpolate(frame, [248, 268], [28, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ── Logo ─────────────────────────────────────────────────────────────────
  const logoOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#245968",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Background radial ambient glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 55% at 50% 28%, rgba(45,213,170,0.14) 0%, transparent 68%)",
          pointerEvents: "none",
        }}
      />

      {/* ── SUMLY wordmark (persistent) ─────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: 76,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: logoOpacity,
          zIndex: 20,
        }}
      >
        <span
          style={{
            fontFamily: '"Nunito Sans", sans-serif',
            fontWeight: 900,
            fontSize: 46,
            color: "#2DD5AA",
            letterSpacing: "0.22em",
          }}
        >
          SUMLY
        </span>
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          SEQUENCE 1 — "Stop Drowning in Podcasts."
      ════════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: seq1Opacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 68,
          paddingTop: 120,
        }}
      >
        {/* Headline */}
        <div
          style={{
            transform: `translateY(${title1Y}px)`,
            opacity: title1Spring,
            textAlign: "center",
            padding: "0 56px",
          }}
        >
          <h1
            style={{
              fontFamily: '"Nunito Sans", sans-serif',
              fontWeight: 900,
              fontSize: 98,
              lineHeight: 1.0,
              color: "white",
              margin: 0,
            }}
          >
            Stop
            <br />
            Drowning
            <br />
            <span style={{ color: "rgba(255,255,255,0.75)" }}>
              in Podcasts.
            </span>
          </h1>
        </div>

        {/* Podcast player + waveform */}
        <PodcastWave compress={0} />
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          SEQUENCE 2 — AI Processing
      ════════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: seq2Opacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Wave shrinks to a point in place */}
        <div
          style={{
            position: "absolute",
            width: "100%",
            display: "flex",
            justifyContent: "center",
            transform: `scale(${1 - waveCompress})`,
            opacity: 1 - waveCompress,
            transformOrigin: "center center",
          }}
        >
          <PodcastWave compress={0} />
        </div>

        {/* Node emerges from where the wave collapsed */}
        <ProcessingNode progress={nodeProgress} />
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          SEQUENCE 3 — "Start Growing from Them."
      ════════════════════════════════════════════════════════════════════ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: seq3Opacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 44,
          paddingTop: 110,
        }}
      >
        {/* Headline */}
        <div
          style={{
            transform: `translateY(${title3Y}px)`,
            opacity: title3Spring,
            textAlign: "center",
            padding: "0 56px",
          }}
        >
          <h2
            style={{
              fontFamily: '"Nunito Sans", sans-serif',
              fontWeight: 900,
              fontSize: 88,
              lineHeight: 1.05,
              color: "white",
              margin: 0,
            }}
          >
            Start Growing
            <br />
            <span style={{ color: "#2DD5AA" }}>from Them.</span>
          </h2>
        </div>

        {/* Insight card + badge */}
        <InsightCard springProgress={cardSpring} />

        {/* sumly.app CTA */}
        <div
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
            border: "2px solid rgba(45,213,170,0.55)",
            borderRadius: 100,
            padding: "18px 60px",
          }}
        >
          <span
            style={{
              fontFamily: '"Nunito Sans", sans-serif',
              fontWeight: 700,
              fontSize: 32,
              color: "#2DD5AA",
              letterSpacing: "0.03em",
            }}
          >
            sumly.app
          </span>
        </div>
      </div>
    </div>
  );
};
