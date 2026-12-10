import { ImageResponse } from "next/og";


export const alt = "Finish Media - Talent Management, Events, Promotions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function Mark() {
  return (
    <div style={{ width: 96, height: 96, position: "relative", display: "flex" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 96,
          height: 26,
          borderRadius: 6,
          background: "linear-gradient(135deg,#F5A623,#F24E1E)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 26,
          width: 14,
          height: 70,
          borderRadius: 6,
          background: "linear-gradient(180deg,#F5A623,#F24E1E)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 44,
          width: 62,
          height: 22,
          borderRadius: 6,
          background: "linear-gradient(135deg,#F24E1E,#FF2D55)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 4,
          bottom: 0,
          width: 22,
          height: 22,
          borderRadius: 999,
          background: "#FF2D55",
        }}
      />
    </div>
  );
}

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#1a1a1a",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(242,78,30,0.35), transparent 45%), radial-gradient(circle at 8% 92%, rgba(255,45,85,0.28), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Mark />
          <div
            style={{
              display: "flex",
              fontSize: 40,
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            Finish
            <span style={{ color: "#F24E1E" }}>Media</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              fontSize: 62,
              lineHeight: 1.1,
              fontWeight: 700,
              color: "#ffffff",
              maxWidth: 900,
            }}
          >
            Your Number 1 Talent Management Platform
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 27,
              color: "rgba(255,255,255,0.7)",
              maxWidth: 840,
            }}
          >
            Musicians, Dancers, Actors, Models and Creative artists - represented,
            produced and promoted worldwide.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 22,
            letterSpacing: "0.18em",
            color: "#F5A623",
          }}
        >
          <div
            style={{
              width: 48,
              height: 3,
              background: "linear-gradient(90deg,#F5A623,#FF2D55)",
            }}
          />
          TALENT MANAGEMENT - EVENTS - PROMOTIONS
        </div>
      </div>
    ),
    { ...size }
  );
}
