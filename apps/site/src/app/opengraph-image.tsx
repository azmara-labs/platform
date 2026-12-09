import { ImageResponse } from "next/og";

// The social card for every page: link previews on X, LinkedIn, Slack, Discord and Hacker News
// all read this. It is a file-based image so each page's own openGraph block (which replaces the
// layout's) still gets it. Colours are the dark palette from palette.css.

export const alt = "Azmara Platform: reactive, local-first, security-first";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const background = "#001a32";
const foreground = "#e8f6fa";
const muted = "#7c93a3";
const primary = "#00d9f2";
const border = "#123650";

const packages = ["core", "query", "db", "ui", "security", "policycore", "cli"];

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background,
        color: foreground,
        borderTop: `10px solid ${primary}`,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 30,
          letterSpacing: 6,
          color: primary,
        }}
      >
        AZMARA PLATFORM
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          <span>Reactive, local-first,</span>
          <span style={{ color: primary }}>security-first.</span>
        </div>
        <div
          style={{ display: "flex", fontSize: 34, lineHeight: 1.35, color: muted, maxWidth: 940 }}
        >
          A TypeScript runtime that treats security as architecture, not an afterthought.
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 12 }}>
          {packages.map((name) => (
            <div
              key={name}
              style={{
                display: "flex",
                padding: "8px 16px",
                border: `2px solid ${border}`,
                borderRadius: 8,
                fontSize: 24,
                color: foreground,
              }}
            >
              {`@azmr/${name}`}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: muted }}>platform.azmara.io</div>
      </div>
    </div>,
    size,
  );
}
