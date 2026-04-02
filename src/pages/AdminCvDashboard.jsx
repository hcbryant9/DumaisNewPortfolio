import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import {
  deleteCvEntry,
  fetchAllCvEntries,
  saveCvOrder,
} from "../lib/cv";

function moveItem(list, fromIndex, toIndex) {
  const next = [...list];
  const [item] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, item);
  return next;
}

export default function AdminCvDashboard() {
  const navigate = useNavigate();
  const [entries, setEntries] = useState([]);
  const [originalEntries, setOriginalEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function loadEntries() {
      try {
        setLoading(true);
        setErrorMessage("");
        setMessage("");

        const rows = await fetchAllCvEntries();
        setEntries(rows);
        setOriginalEntries(rows);
      } catch (error) {
        console.error("Failed to load CV entries:", error);
        setErrorMessage(error.message || "Failed to load CV entries.");
      } finally {
        setLoading(false);
      }
    }

    loadEntries();
  }, []);

  const hasUnsavedChanges = useMemo(() => {
    if (entries.length !== originalEntries.length) return true;

    return entries.some(
      (entry, index) => entry.id !== originalEntries[index]?.id
    );
  }, [entries, originalEntries]);

  function handleMoveUp(index) {
    if (index === 0) return;
    setEntries((prev) => moveItem(prev, index, index - 1));
    setMessage("");
    setErrorMessage("");
  }

  function handleMoveDown(index) {
    if (index === entries.length - 1) return;
    setEntries((prev) => moveItem(prev, index, index + 1));
    setMessage("");
    setErrorMessage("");
  }

  function handleReset() {
    setEntries(originalEntries);
    setMessage("");
    setErrorMessage("");
  }

  async function handleSaveOrder() {
    try {
      setSaving(true);
      setErrorMessage("");
      setMessage("");

      await saveCvOrder(entries);

      const normalized = entries.map((entry, index) => ({
        ...entry,
        sort_order: index,
      }));

      setEntries(normalized);
      setOriginalEntries(normalized);
      setMessage("CV order saved.");
    } catch (error) {
      console.error("Failed to save CV order:", error);
      setErrorMessage(error.message || "Failed to save CV order.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(entry) {
    const confirmed = window.confirm("Delete this CV entry?");
    if (!confirmed) return;

    try {
      setErrorMessage("");
      setMessage("");

      await deleteCvEntry(entry.id);

      setEntries((prev) => prev.filter((item) => item.id !== entry.id));
      setOriginalEntries((prev) =>
        prev.filter((item) => item.id !== entry.id)
      );

      setMessage("CV entry deleted.");
    } catch (error) {
      console.error("Failed to delete CV entry:", error);
      setErrorMessage(error.message || "Failed to delete CV entry.");
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="admin-page">
          <h1>CV Dashboard</h1>
          <p>Loading CV entries...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="admin-page">
        <h1>CV Dashboard</h1>

        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            marginBottom: "1rem",
            flexWrap: "wrap",
          }}
        >
          <button type="button" onClick={() => navigate("/admin/cv/new")}>
            Add entry
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={!hasUnsavedChanges || saving}
          >
            Reset
          </button>

          <button
            type="button"
            onClick={handleSaveOrder}
            disabled={!hasUnsavedChanges || saving}
          >
            {saving ? "Saving..." : "Save order"}
          </button>
        </div>

        {message && <p>{message}</p>}
        {errorMessage && <p>{errorMessage}</p>}

        <div className="admin-list">
          {entries.map((entry, index) => {
            const isFirst = index === 0;
            const isLast = index === entries.length - 1;

            return (
              <div key={entry.id} className="admin-card">
                <h2 style={{ marginBottom: "0.4rem" }}>
                  {entry.section}
                  {entry.title ? ` — ${entry.title}` : ""}
                </h2>

                <p style={{ marginBottom: "0.4rem" }}>
                  {entry.year ? `${entry.year} — ` : ""}
                  {entry.body}
                </p>

                <p style={{ opacity: 0.7 }}>
                  published: {entry.is_published ? "yes" : "no"} | sort_order:{" "}
                  {entry.sort_order ?? "—"}
                </p>

                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    flexWrap: "wrap",
                    marginTop: "0.75rem",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleMoveUp(index)}
                    disabled={isFirst || saving}
                  >
                    ↑ Up
                  </button>

                  <button
                    type="button"
                    onClick={() => handleMoveDown(index)}
                    disabled={isLast || saving}
                  >
                    ↓ Down
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate(`/admin/cv/edit/${entry.id}`)}
                    disabled={saving}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(entry)}
                    disabled={saving}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}