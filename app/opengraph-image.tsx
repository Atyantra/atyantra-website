import { ImageResponse } from "next/og";

export const alt = "Atyantra. Our first product is jNI: it finds why a network is broken and shows the evidence.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "#e8edf3",
          color: "#0b0e14",
        }}
      >
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: "0.3em" }}>ATYANTRA</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, letterSpacing: "-0.03em", maxWidth: 980 }}>
            Find out why the network is broken, with the evidence.
          </div>
          <div style={{ marginTop: 28, fontSize: 30, opacity: 0.75 }}>
            jNI, network troubleshooting AI by Atyantra
          </div>
        </div>
      </div>
    ),
    size,
  );
}
