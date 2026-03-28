import { supabase } from "./supabase";

function getFileExtension(filename) {
  const parts = filename.split(".");
  return parts.length > 1 ? parts.pop().toLowerCase() : "jpg";
}

export function sanitizeSlug(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function buildMainImagePath(slug, file) {
  const safeSlug = sanitizeSlug(slug);
  const extension = getFileExtension(file.name);
  return `originals/${safeSlug}/main.${extension}`;
}

export async function uploadArtworkMainImage(file, slug) {
  if (!file) {
    throw new Error("Please choose an image file.");
  }

  const path = buildMainImagePath(slug, file);

  const { error } = await supabase.storage
    .from("artworks")
    .upload(path, file, {
      upsert: true,
      contentType: file.type || "image/jpeg",
    });

  if (error) {
    throw error;
  }

  return path;
}

export function getPublicArtworkUrl(path) {
  if (!path) return "";

  const { data } = supabase.storage.from("artworks").getPublicUrl(path);
  return data.publicUrl;
}