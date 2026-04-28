import { google } from "googleapis";

const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY);
const auth = new google.auth.GoogleAuth({
  credentials,
  scopes: ["https://www.googleapis.com/auth/drive.readonly"],
});
const drive = google.drive({ version: "v3", auth });

const cache = new Map();
const MAX_CACHE_ENTRIES = 200;

function cacheHeaders(contentType) {
  return {
    "Content-Type": contentType,
    "Content-Disposition": "inline",
    "Cache-Control":
      "public, max-age=604800, s-maxage=604800, stale-while-revalidate=86400",
  };
}

export async function GET(request, { params }) {
  const { id } = await params;

  const cached = cache.get(id);
  if (cached) {
    return new Response(cached.buffer, {
      headers: cacheHeaders(cached.contentType),
    });
  }

  try {
    const res = await drive.files.get(
      { fileId: id, alt: "media" },
      { responseType: "stream" }
    );

    const contentType = res.headers["content-type"] || "image/jpeg";
    const chunks = [];
    for await (const chunk of res.data) {
      chunks.push(chunk);
    }
    const buffer = Buffer.concat(chunks);

    if (cache.size >= MAX_CACHE_ENTRIES) {
      const oldest = cache.keys().next().value;
      cache.delete(oldest);
    }
    cache.set(id, { buffer, contentType });

    return new Response(buffer, {
      headers: cacheHeaders(contentType),
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
