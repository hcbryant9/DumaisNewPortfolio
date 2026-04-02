import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { supabase } from "../lib/supabase";
import {
  fetchAllArtworks,
  getArtworkImageUrl,
  saveArtworkOrder,
  deleteArtwork,
} from "../lib/artworks";

function moveItem(list, fromIndex, toIndex) {
  const next = [...list];
  const [item] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, item);
  return next;
}

export default function AdminDashboard() {
  const [artworks, setArtworks] = useState([]);
  const [originalArtworks, setOriginalArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await supabase.auth.signOut();
      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("Failed to log out:", error);
      setErrorMessage(error.message || "Failed to log out.");
    }
  }

  async function loadArtworks() {
    try {
      setLoading(true);
      setErrorMessage("");
      setMessage("");

      const rows = await fetchAllArtworks();
      setArtworks(rows);
      setOriginalArtworks(rows);
    } catch (error) {
      console.error("Failed to load artworks:", error);
      setErrorMessage(error.message || "Failed to load artworks.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadArtworks();
  }, []);

  const hasUnsavedChanges = useMemo(() => {
    if (artworks.length !== originalArtworks.length) return true;

    return artworks.some(
      (artwork, index) => artwork.id !== originalArtworks[index]?.id
    );
  }, [artworks, originalArtworks]);

  function handleMoveUp(index) {
    if (index === 0) return;
    setArtworks((prev) => moveItem(prev, index, index - 1));
    setMessage("");
    setErrorMessage("");
  }

  function handleMoveDown(index) {
    if (index === artworks.length - 1) return;
    setArtworks((prev) => moveItem(prev, index, index + 1));
    setMessage("");
    setErrorMessage("");
  }

  function handleMoveToTop(index) {
    if (index === 0) return;
    setArtworks((prev) => moveItem(prev, index, 0));
    setMessage("");
    setErrorMessage("");
  }

  function handleReset() {
    setArtworks(originalArtworks);
    setMessage("");
    setErrorMessage("");
  }

  async function handleDelete(artwork) {
    const confirmed = window.confirm(
      `Delete "${artwork.title}"? This cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setErrorMessage("");
      setMessage("");

      await deleteArtwork(artwork.id);

      setArtworks((prev) => prev.filter((item) => item.id !== artwork.id));
      setOriginalArtworks((prev) =>
        prev.filter((item) => item.id !== artwork.id)
      );
      setMessage("Artwork deleted.");
    } catch (error) {
      console.error("Failed to delete artwork:", error);
      setErrorMessage(error.message || "Failed to delete artwork.");
    }
  }

  async function handleSaveOrder() {
    try {
      setSaving(true);
      setErrorMessage("");
      setMessage("");

      await saveArtworkOrder(artworks);

      const normalized = artworks.map((artwork, index) => ({
        ...artwork,
        sort_order: index,
      }));

      setArtworks(normalized);
      setOriginalArtworks(normalized);
      setMessage("Artwork order saved.");
    } catch (error) {
      console.error("Failed to save order:", error);
      setErrorMessage(error.message || "Failed to save artwork order.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="admin-page">
          <div className="admin-shell">
            <h1>Fiona's Dashboard</h1>
            <p className="admin-subtle">Loading artworks...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="admin-page">
        <div className="admin-shell">
          <div className="admin-toolbar">
            <div>
              <h1>Fiona's Dashboard</h1>
              <p className="admin-subtle">Hit save when you're done</p>
            </div>

            <div className="admin-toolbar-actions">
              <button
                type="button"
                className="admin-button admin-button-secondary"
                onClick={() => navigate("/admin/cv")}
                disabled={saving}
              >
                Manage CV
              </button>
              <button
                type="button"
                className="admin-button admin-button-secondary"
                onClick={handleReset}
                disabled={!hasUnsavedChanges || saving}
              >
                Reset
              </button>

              <button
                type="button"
                className="admin-button"
                onClick={handleSaveOrder}
                disabled={!hasUnsavedChanges || saving}
              >
                {saving ? "Saving..." : "Save order"}
              </button>

              <button
                type="button"
                className="admin-button admin-button-secondary"
                onClick={() => navigate("/admin/upload")}
                disabled={saving}
              >
                Upload
              </button>

              <button
                type="button"
                className="admin-button admin-button-secondary"
                onClick={handleLogout}
                disabled={saving}
              >
                Log out
              </button>
            </div>
          </div>

          {hasUnsavedChanges && !errorMessage && (
            <div className="admin-banner">You have unsaved order changes.</div>
          )}

          {message && <p className="admin-message success">{message}</p>}
          {errorMessage && <p className="admin-message error">{errorMessage}</p>}

          <div className="admin-list admin-list-clean">
            {artworks.map((artwork, index) => {
              const isFirst = index === 0;
              const isLast = index === artworks.length - 1;

              return (
                <div key={artwork.id} className="admin-card admin-card-clean">
                  <div className="admin-card-image-wrap">
                    <img
                      className="admin-card-image"
                      src={getArtworkImageUrl(artwork.image_path)}
                      alt={artwork.title}
                    />
                  </div>

                  <div className="admin-card-main">
                    <h2 className="admin-card-title">{artwork.title}</h2>

                    <div className="admin-card-meta">
                      {artwork.year ? <span>{artwork.year}</span> : null}
                      {artwork.medium ? <span>{artwork.medium}</span> : null}
                      {artwork.dimensions ? (
                        <span>{artwork.dimensions}</span>
                      ) : null}
                    </div>

                    <div className="admin-card-path">
                      sort_order: {artwork.sort_order ?? "—"}
                    </div>
                  </div>

                  <div className="admin-card-actions">
                    <button
                      type="button"
                      className="admin-button admin-button-secondary"
                      onClick={() => handleMoveToTop(index)}
                      disabled={isFirst || saving}
                    >
                      Move to top
                    </button>

                    <div className="admin-inline-actions">
                      <button
                        type="button"
                        className="admin-button admin-button-secondary"
                        onClick={() => handleMoveUp(index)}
                        disabled={isFirst || saving}
                      >
                        ↑ Up
                      </button>

                      <button
                        type="button"
                        className="admin-button admin-button-secondary"
                        onClick={() => handleMoveDown(index)}
                        disabled={isLast || saving}
                      >
                        ↓ Down
                      </button>

                      <button
                        type="button"
                        className="admin-button admin-button-secondary"
                        onClick={() => navigate(`/admin/edit/${artwork.id}`)}
                        disabled={saving}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="admin-button admin-button-danger"
                        onClick={() => handleDelete(artwork)}
                        disabled={saving}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}