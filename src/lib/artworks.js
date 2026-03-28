import { supabase } from "./supabase";
import { uploadArtworkMainImage, sanitizeSlug } from "./uploads";

export async function fetchPublishedArtworks() {
  const { data, error } = await supabase
    .from("artworks")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function fetchAllArtworks() {
  const { data, error } = await supabase
    .from("artworks")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    throw error;
  }

  return data ?? [];
}

export async function getNextSortOrder() {
  const { data, error } = await supabase
    .from("artworks")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1);

  if (error) {
    throw error;
  }

  if (!data || data.length === 0) {
    return 0;
  }

  return (data[0].sort_order ?? 0) + 1;
}

export async function createArtwork(values) {
  const {
    title,
    year,
    medium,
    dimensions,
    description,
    isPublished = true,
    imageFile,
  } = values;

  const slug = sanitizeSlug(title);

  if (!slug) {
    throw new Error("A valid title is required.");
  }

  if (!imageFile) {
    throw new Error("Please select an image.");
  }

  const sortOrder = await getNextSortOrder();
  const imagePath = await uploadArtworkMainImage(imageFile, slug);

  const payload = {
    title: title.trim(),
    slug,
    year: year ? Number(year) : null,
    medium: medium?.trim() || null,
    dimensions: dimensions?.trim() || null,
    description: description?.trim() || null,
    image_path: imagePath,
    extra_image_paths: [],
    sort_order: sortOrder,
    is_published: Boolean(isPublished),
  };

  const { data, error } = await supabase
    .from("artworks")
    .insert(payload)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function saveArtworkOrder(artworks) {
  const normalized = artworks.map((artwork, index) => ({
    id: artwork.id,
    sort_order: index,
  }));

  for (const item of normalized) {
    const { error } = await supabase
      .from("artworks")
      .update({ sort_order: item.sort_order })
      .eq("id", item.id);

    if (error) {
      throw error;
    }
  }

  return normalized;
}

export function getArtworkImageUrl(path) {
  if (!path) return "";

  const { data } = supabase.storage.from("artworks").getPublicUrl(path);
  return data.publicUrl;
}

export async function updateArtwork(id, values) {
  const payload = {
    title: values.title?.trim() || null,
    year: values.year ? Number(values.year) : null,
    medium: values.medium?.trim() || null,
    dimensions: values.dimensions?.trim() || null,
    description: values.description?.trim() || null,
    is_published: Boolean(values.isPublished),
  };

  const { data, error } = await supabase
    .from("artworks")
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}

export async function deleteArtwork(id) {
  const { error } = await supabase.from("artworks").delete().eq("id", id);

  if (error) {
    throw error;
  }
}
export async function fetchArtworkById(id) {
  const { data, error } = await supabase
    .from("artworks")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw error;
  }

  return data;
}