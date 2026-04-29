import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  const fontData = await fetch(
    "https://fonts.gstatic.com/s/handjet/v19/oY1n8eXHq7zlaj6CJHuhjQ.woff"
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "black",
          borderRadius: "6px",
        }}
      >
        <span
          style={{
            fontFamily: "Handjet",
            fontWeight: 800,
            fontSize: 22,
            color: "white",
            letterSpacing: "-0.5px",
            lineHeight: 1,
          }}
        >
          OK
        </span>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Handjet",
          data: fontData,
          weight: 800,
          style: "normal",
        },
      ],
    }
  );
}
