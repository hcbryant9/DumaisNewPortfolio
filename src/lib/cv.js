import { supabase } from "./supabase";

export async function fetchPublishedCvEntries() {
  const { data, error } = await supabase
    .from("cv_entries")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export async function fetchAllCvEntries() {
  const { data, error } = await supabase
    .from("cv_entries")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return data ?? [];
}

export async function fetchCvEntryById(id) {
  const { data, error } = await supabase
    .from("cv_entries")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function getNextCvSortOrder() {
  const { data, error } = await supabase
    .from("cv_entries")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1);

  if (error) throw error;
  if (!data || data.length === 0) return 0;

  return (data[0].sort_order ?? 0) + 1;
}

export async function createCvEntry(values) {
  const sortOrder = await getNextCvSortOrder();

  const payload = {
    section: values.section,
    title: values.title?.trim() || null,
    body: values.body?.trim() || "",
    year: values.year ? Number(values.year) : null,
    sort_order: sortOrder,
    is_published: Boolean(values.isPublished),
  };

  const { data, error } = await supabase
    .from("cv_entries")
    .insert(payload)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateCvEntry(id, values) {
  const payload = {
    section: values.section,
    title: values.title?.trim() || null,
    body: values.body?.trim() || "",
    year: values.year ? Number(values.year) : null,
    is_published: Boolean(values.isPublished),
  };

  const { data, error } = await supabase
    .from("cv_entries")
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteCvEntry(id) {
  const { error } = await supabase
    .from("cv_entries")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

export async function saveCvOrder(entries) {
  const normalized = entries.map((entry, index) => ({
    id: entry.id,
    sort_order: index,
  }));

  for (const item of normalized) {
    const { error } = await supabase
      .from("cv_entries")
      .update({ sort_order: item.sort_order })
      .eq("id", item.id);

    if (error) throw error;
  }

  return normalized;
}