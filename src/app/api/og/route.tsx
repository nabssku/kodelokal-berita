import { ImageResponse } from "next/og";

export const dynamic = "force-dynamic";

const SIZE = { width: 1200, height: 630 };

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") ?? "Berita KodeLokal")
    .replace(/\s+/g, " ")
    .slice(0, 140);
  const kicker = (searchParams.get("kicker") ?? "Edisi digital").slice(0, 48);

  const titleSize = title.length > 88 ? 50 : title.length > 56 ? 58 : 68;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#fafbfd",
          padding: "56px 64px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 14,
            backgroundColor: "#ea6c1f",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -120,
            bottom: -160,
            width: 460,
            height: 460,
            borderRadius: 460,
            border: "2px solid #dce8f3",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -20,
            bottom: -60,
            width: 260,
            height: 260,
            borderRadius: 260,
            border: "2px solid #c2d7ea",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 20,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#c95511",
              fontFamily: "monospace",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                backgroundColor: "#ea6c1f",
                display: "flex",
              }}
            />
            <div style={{ display: "flex" }}>{kicker}</div>
          </div>

          <div
            style={{
              marginTop: 26,
              fontSize: titleSize,
              lineHeight: 1.1,
              letterSpacing: -1.8,
              fontWeight: 700,
              color: "#102a43",
              maxWidth: 940,
              display: "flex",
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "2px solid #102a43",
            paddingTop: 22,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: -0.6,
                color: "#102a43",
                display: "flex",
              }}
            >
              Berita KodeLokal
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 18,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: "#5c7591",
                fontFamily: "monospace",
                display: "flex",
              }}
            >
              berita.kodelokal.store
            </div>
          </div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#5c7591",
              fontFamily: "monospace",
              display: "flex",
            }}
          >
            Demo produk
          </div>
        </div>
      </div>
    ),
    {
      ...SIZE,
      headers: {
        "Cache-Control":
          "public, max-age=0, s-maxage=86400, stale-while-revalidate=86400",
      },
    },
  );
}