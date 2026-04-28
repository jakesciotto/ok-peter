import { google } from "googleapis";
import { cacheLife } from "next/cache";

function isConfigured() {
  const key = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
  if (!key || !folderId || folderId.startsWith("PLACEHOLDER")) return false;
  try {
    const parsed = JSON.parse(key);
    return Boolean(parsed.client_email && parsed.private_key);
  } catch {
    return false;
  }
}

function getAuth() {
  const credentials = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY);
  return new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  });
}

function getDrive() {
  return google.drive({ version: "v3", auth: getAuth() });
}

function cleanName(name) {
  return name.replace(/^C:\\/, "");
}

function slugify(name) {
  return cleanName(name).toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export async function getProjects() {
  "use cache";
  cacheLife("hours");

  if (!isConfigured()) {
    return [];
  }

  try {
    const drive = getDrive();
    const rootFolderId = process.env.GOOGLE_DRIVE_FOLDER_ID;

    const res = await drive.files.list({
      q: `'${rootFolderId}' in parents and mimeType = 'application/vnd.google-apps.folder' and trashed = false`,
      fields: "files(id, name, modifiedTime)",
      orderBy: "modifiedTime desc",
    });

    const folders = res.data.files || [];

    const projects = await Promise.all(
      folders.map(async (folder) => {
        const images = await getProjectImages(folder.id);
        const coverImageId = images.length > 0 ? images[0].id : "";
        return {
          slug: slugify(folder.name),
          title: cleanName(folder.name),
          coverImageId,
          modifiedTime: folder.modifiedTime,
          folderId: folder.id,
        };
      })
    );

    return projects;
  } catch (err) {
    console.error("Drive API error (getProjects):", err.message);
    return [];
  }
}

export async function getProject(slug) {
  "use cache";
  cacheLife("hours");

  const projects = await getProjects();
  return projects.find((p) => p.slug === slug) || null;
}

export async function getProjectImages(folderId) {
  "use cache";
  cacheLife("hours");

  if (!isConfigured()) {
    return [];
  }

  try {
    const drive = getDrive();

    const res = await drive.files.list({
      q: `'${folderId}' in parents and mimeType contains 'image/' and trashed = false`,
      fields: "files(id, name, mimeType)",
      orderBy: "name",
    });

    return (res.data.files || []).map((file) => ({
      id: file.id,
      name: file.name,
      mimeType: file.mimeType,
    }));
  } catch (err) {
    console.error("Drive API error (getProjectImages):", err.message);
    return [];
  }
}

export function driveImageUrl(fileId) {
  return `/api/image/${fileId}`;
}
