import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchArtworkById, updateArtwork } from "../lib/artworks";

export default function AdminEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    year: "",
    medium: "",
    dimensions: "",
    description: "",
    isPublished: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadArtwork() {
      try {
        const artwork = await fetchArtworkById(id);
        setForm({
          title: artwork.title ?? "",
          year: artwork.year ?? "",
          medium: artwork.medium ?? "",
          dimensions: artwork.dimensions ?? "",
          description: artwork.description ?? "",
          isPublished: Boolean(artwork.is_published),
        });
      } catch (error) {
        console.error("Failed to load artwork:", error);
        setMessage(error.message || "Failed to load artwork.");
      } finally {
        setLoading(false);
      }
    }

    loadArtwork();
  }, [id]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      await updateArtwork(id, form);
      navigate("/admin");
    } catch (error) {
      console.error("Failed to update artwork:", error);
      setMessage(error.message || "Failed to update artwork.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="admin-page">Loading artwork...</div>;
  }

  return (
    <div className="admin-page">
      <h1>Edit Artwork</h1>

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit} className="admin-form">
        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} required />
        </label>

        <label>
          Year
          <input name="year" value={form.year} onChange={handleChange} />
        </label>

        <label>
          Medium
          <input name="medium" value={form.medium} onChange={handleChange} />
        </label>

        <label>
          Dimensions
          <input
            name="dimensions"
            value={form.dimensions}
            onChange={handleChange}
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={5}
          />
        </label>

        <label>
          <input
            type="checkbox"
            name="isPublished"
            checked={form.isPublished}
            onChange={handleChange}
          />
          Published
        </label>

        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
          <button type="button" onClick={() => navigate("/admin")}>
            Cancel
          </button>
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}