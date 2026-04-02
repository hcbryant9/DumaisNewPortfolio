import { useState } from "react";
import Layout from "../components/Layout";
import { createCvEntry } from "../lib/cv";
import { useNavigate } from "react-router-dom";

const initialForm = {
  section: "bio",
  title: "",
  body: "",
  year: "",
  isPublished: true,
};

export default function AdminCvCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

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
      await createCvEntry(form);
      navigate("/admin/cv");
    } catch (error) {
      console.error("Failed to create CV entry:", error);
      setMessage(error.message || "Failed to create CV entry.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Layout>
      <div className="admin-page">
        <h1>Add CV Entry</h1>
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
              {saving ? "Saving..." : "Create entry"}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}