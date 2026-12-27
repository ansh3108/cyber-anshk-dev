import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "Ansh Kumar — full-stack builder, hardware hacker, engineer. anshk.tech";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#FFF3DC";
const SURFACE = "#FFFCF2";
const INK = "#191713";
const VOID = "#17120C";
const BRIGHT = "#FFF8EC";
const GRAPE = "#9333EA";
const ACID = "#B8F34A";
const FLAMINGO = "#FF4FA0";
const SUN = "#FFD02E";
const NEON = "#38BDF8";

export default async function Image() {
  const [archivoBlack, spaceMonoRegular, spaceMonoBold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/ArchivoBlack-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/SpaceMono-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/SpaceMono-Bold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: PAPER,
          color: INK,
          fontFamily: "Space Mono",
          padding: "44px 56px 40px",
          position: "relative",
        }}
      >
        {/* Decorative corner accents */}
        <div
          style={{
            position: "absolute",
            top: -70,
            left: -70,
            width: 190,
            height: 190,
            display: "flex",
            background: ACID,
            border: `5px solid ${INK}`,
            transform: "rotate(18deg)",
          }}
        />
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              background: GRAPE,
              color: BRIGHT,
              border: `4px solid ${INK}`,
              boxShadow: `6px 6px 0 0 ${INK}`,
              padding: "8px 18px",
              fontFamily: "Archivo Black",
              fontSize: 25,
              letterSpacing: 0.5,
              textTransform: "uppercase",
              transform: "rotate(-1.5deg)",
            }}
          >
            anshk.tech
          </div>
          <div
            style={{
              display: "flex",
              background: SURFACE,
              border: `4px solid ${INK}`,
              boxShadow: `5px 5px 0 0 ${INK}`,
              padding: "7px 16px",
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: 2.5,
              textTransform: "uppercase",
              transform: "rotate(1deg)",
            }}
          >
            [ Portfolio • 2026 ]
          </div>
        </div>

        {/* Main */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flex: 1,
            position: "relative",
            gap: 28,
          }}
        >
          {/* Left: name */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                background: SUN,
                color: VOID,
                border: `4px solid ${INK}`,
                boxShadow: `5px 5px 0 0 ${INK}`,
                padding: "5px 14px",
                fontSize: 19,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                transform: "rotate(-2deg)",
                marginBottom: 18,
              }}
            >
              Hi, I&apos;m
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontFamily: "Archivo Black",
                fontSize: 150,
                lineHeight: 0.9,
                letterSpacing: -3,
                textTransform: "uppercase",
              }}
            >
              <span>Ansh</span>
              <div style={{ display: "flex" }}>
                <span>Kumar</span>
                <span style={{ color: GRAPE, marginLeft: -18 }}>.</span>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 22,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              Full-stack builder • hardware hacker • engineer
            </div>
          </div>

          {/* Right: terminal collage */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              width: 390,
              height: 340,
              flexShrink: 0,
            }}
          >
            {/* Backing block */}
            <div
              style={{
                position: "absolute",
                width: 300,
                height: 280,
                display: "flex",
                background: SUN,
                border: `5px solid ${INK}`,
                boxShadow: `10px 10px 0 0 ${INK}`,
                transform: "rotate(6deg)",
              }}
            />

            {/* Terminal card */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                width: 356,
                background: SURFACE,
                border: `5px solid ${INK}`,
                boxShadow: `10px 10px 0 0 ${INK}`,
                transform: "rotate(-2deg)",
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  background: INK,
                  color: BRIGHT,
                  borderBottom: `5px solid ${INK}`,
                  padding: "9px 14px",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    background: FLAMINGO,
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    background: SUN,
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    background: ACID,
                  }}
                />
                <span style={{ display: "flex", marginLeft: 8 }}>
                  ansh@bengaluru: ~
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "16px 18px 18px",
                  gap: 7,
                  fontSize: 16,
                  lineHeight: 1.25,
                }}
              >
                <span style={{ display: "flex", color: GRAPE, fontWeight: 700 }}>
                  &gt; whoami
                </span>
                <span
                  style={{
                    display: "flex",
                    fontSize: 21,
                    fontWeight: 700,
                    textTransform: "uppercase",
                  }}
                >
                  ansh kumar
                </span>
                <span style={{ display: "flex", color: GRAPE, fontWeight: 700 }}>
                  &gt; stack
                </span>
                <span style={{ display: "flex" }}>
                  rust · ts · react · solana
                </span>
                <span style={{ display: "flex", color: GRAPE, fontWeight: 700 }}>
                  &gt; status
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      display: "flex",
                      background: ACID,
                      color: VOID,
                      border: `3px solid ${INK}`,
                      padding: "1px 9px",
                      fontSize: 14,
                      fontWeight: 700,
                      textTransform: "uppercase",
                    }}
                  >
                    shipping
                  </span>
                  <span
                    style={{
                      display: "flex",
                      width: 14,
                      height: 18,
                      background: INK,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Stickers */}
            <div
              style={{
                position: "absolute",
                top: -6,
                right: -8,
                display: "flex",
                background: NEON,
                color: VOID,
                border: `4px solid ${INK}`,
                boxShadow: `5px 5px 0 0 ${INK}`,
                padding: "6px 12px",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                transform: "rotate(7deg)",
              }}
            >
              Open Source
            </div>
            <div
              style={{
                position: "absolute",
                bottom: -2,
                left: 6,
                display: "flex",
                background: FLAMINGO,
                color: BRIGHT,
                border: `4px solid ${INK}`,
                boxShadow: `5px 5px 0 0 ${INK}`,
                padding: "6px 12px",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                transform: "rotate(-5deg)",
              }}
            >
              Shipping since 2022
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Bengaluru, IN • Rust / TypeScript / Hardware
          </div>
          <div
            style={{
              display: "flex",
              background: INK,
              color: PAPER,
              padding: "4px 11px",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 1.5,
              textTransform: "uppercase",
            }}
          >
            github.com/ansh3108
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Archivo Black",
          data: archivoBlack,
          style: "normal",
          weight: 400,
        },
        {
          name: "Space Mono",
          data: spaceMonoRegular,
          style: "normal",
          weight: 400,
        },
        {
          name: "Space Mono",
          data: spaceMonoBold,
          style: "normal",
          weight: 700,
        },
      ],
    }
  );
}
