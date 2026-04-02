import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { useNavigate, useParams } from "react-router-dom";
import { fetchCvEntryById, updateCvEntry } from "../lib/cv";

export default function AdminCvEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    section: "bio",
    title: "",
    body: "",
    year: "",
    isPublished: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadEntry() {
      try {
        const entry = await fetchCvEntryById(id);
        setForm({
          section: entry.section ?? "bio",
          title: entry.title ?? "",
          body: entry.body ?? "",
          year: entry.year ?? "",
          isPublished: Boolean(entry.is_published),
        });
      } catch (error) {
        console.error("Failed to load CV entry:", error);
        setMessage(error.message || "Failed to load CV entry.");
      } finally {
        setLoading(false);
      }
    }

    loadEntry();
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
      await updateCvEntry(id, form);
      navigate("/admin/cv");
    } catch (error) {
      console.error("Failed to update CV entry:", error);
      setMessage(error.message || "Failed to update CV entry.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="admin-page">Loading CV entry...</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="admin-page">
        <h1>Edit CV Entry</h1>
        {message && <p>{message}</p>}

        <form onSubmit={handleSubmit} className="admin-form">
          <label>
            Section
            <select name="section" value={form.section} onChange={handleChange}>
              <option value="bio">Bio</option>
              <option value="statement">Statement</option>
              <option value="education">Education</option>
              <option value="exhibitions">Exhibitions</option>
            </select>
          </label>

          <label>
            Title
            <input name="title" value={form.title} onChange={handleChange} />
          </label>

          <label>
            Year
            <input name="year" value={form.year} onChange={handleChange} />
          </label>

          <label>
            Body
            <textarea
              name="body"
              value={form.body}
              onChange={handleChange}
              rows={6}
              required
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
            <button type="button" onClick={() => navigate("/admin/cv")}>
              Cancel
            </button>
            <button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}