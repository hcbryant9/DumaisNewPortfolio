import { useState } from "react";
import Layout from "../components/Layout";
import { createArtwork } from "../lib/artworks";
import { getPublicArtworkUrl, sanitizeSlug } from "../lib/uploads";

const initialForm = {
  title: "",
  year: "",
  medium: "",
  dimensions: "",
  description: "",
  isPublished: true,
};

export default function AdminUpload() {
  const [form, setForm] = useState(initialForm);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [createdArtwork, setCreatedArtwork] = useState(null);

  const slugPreview = sanitizeSlug(form.title);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0] || null;
    setImageFile(file);
    setCreatedArtwork(null);
    setSuccessMessage("");
    setErrorMessage("");

    if (imagePreviewUrl) {
      URL.revokeObjectURL(imagePreviewUrl);
    }

    if (file) {
      const preview = URL.createObjectURL(file);
      setImagePreviewUrl(preview);
    } else {
      setImagePreviewUrl("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");
    setCreatedArtwork(null);

    try {
      const created = await createArtwork({
        title: form.title,
        year: form.year,
        medium: form.medium,
        dimensions: form.dimensions,
        description: form.description,
        isPublished: form.isPublished,
        imageFile,
      });

      setCreatedArtwork(created);
      setSuccessMessage("Artwork uploaded successfully.");

      setForm(initialForm);
      setImageFile(null);

      if (imagePreviewUrl) {
        URL.revokeObjectURL(imagePreviewUrl);
      }
      setImagePreviewUrl("");
    } catch (error) {
      console.error("Failed to create artwork:", error);
      setErrorMessage(error.message || "Failed to upload artwork.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Layout>
      <div className="admin-page">
        <h1>Upload Artwork</h1>

        <form className="admin-form" onSubmit={handleSubmit}>
          <label className="admin-field">
            <span>Title</span>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Make a Joyful Noise"
              required
            />
          </label>

          <label className="admin-field">
            <span>Slug preview</span>
            <div className="admin-readonly">
              {slugPreview || "your-slug-will-appear-here"}
            </div>
          </label>

          <label className="admin-field">
            <span>Year</span>
            <input
              type="number"
              name="year"
              value={form.year}
              onChange={handleChange}
              placeholder="2025"
            />
          </label>

          <label className="admin-field">
            <span>Medium</span>
            <input
              type="text"
              name="medium"
              value={form.medium}
              onChange={handleChange}
              placeholder="Oil on panel, beeswax, polymer clay"
            />
          </label>

          <label className="admin-field">
            <span>Dimensions</span>
            <input
              type="text"
              name="dimensions"
              value={form.dimensions}
              onChange={handleChange}
              placeholder="5 x 7 inches"
            />
          </label>

          <label className="admin-field">
            <span>Description</span>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="5"
              placeholder="Optional description"
            />
          </label>

          <label className="admin-field">
            <span>Main image</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              required
            />
          </label>

          {imagePreviewUrl && (
            <div className="admin-preview">
              <span>Preview</span>
              <img src={imagePreviewUrl} alt="Artwork preview" />
            </div>
          )}

          <label className="admin-checkbox">
            <input
              type="checkbox"
              name="isPublished"
              checked={form.isPublished}
              onChange={handleChange}
            />
            <span>Publish immediately</span>
          </label>

          <button type="submit" disabled={submitting}>
            {submitting ? "Uploading..." : "Upload artwork"}
          </button>
        </form>

        {errorMessage && <p className="admin-message error">{errorMessage}</p>}
        {successMessage && (
          <p className="admin-message success">{successMessage}</p>
        )}

        {createdArtwork && (
          <div className="admin-created-card">
            <h2>Created artwork</h2>
            <img
              src={getPublicArtworkUrl(createdArtwork.image_path)}
              alt={createdArtwork.title}
            />
            <p>
              <strong>{createdArtwork.title}</strong>
            </p>
            <p>Slug: {createdArtwork.slug}</p>
            <p>Stored path: {createdArtwork.image_path}</p>
          </div>
        )}
      </div>
    </Layout>
  );
}