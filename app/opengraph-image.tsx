import { ImageResponse } from "next/og";

export const alt =
  "Accommodation Occupancy & Revenue Calculator — powered by PulseHub";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0b0f",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "18px",
              background: "#1a1b1f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffc107",
              fontSize: "48px",
              fontWeight: 700,
            }}
          >
            P
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#ffffff", fontSize: "30px", fontWeight: 700 }}>
              Accommodation Ops Tools
            </span>
            <span
              style={{
                color: "#ffc107",
                fontSize: "17px",
                letterSpacing: "4px",
                fontWeight: 600,
              }}
            >
              POWERED BY PULSEHUB
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <span
            style={{
              color: "#ffffff",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: "960px",
            }}
          >
            Occupancy &amp; Revenue Calculator for HMO &amp; Co-Living
          </span>
          <span style={{ color: "#b5b6bb", fontSize: "30px", maxWidth: "900px" }}>
            Free instant revenue, vacancy loss, and utility split calculator for
            room-based operators.
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            color: "#ffc107",
            fontSize: "26px",
            fontWeight: 600,
          }}
        >
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "9999px",
              background: "#ffc107",
            }}
          />
          Free · No sign-up · Instant results
        </div>
      </div>
    ),
    { ...size },
  );
}
