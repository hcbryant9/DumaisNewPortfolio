import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ArtworkModal from "../components/ArtworkModal";
import { fetchPublishedArtworks, getArtworkImageUrl } from "../lib/artworks";
import "../portfolio.css";
export default function Portfolio() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [modalImages, setModalImages] = useState([]);

  useEffect(() => {
    let isMounted = true;

    async function loadArtworks() {
      try {
        setLoading(true);
        setErrorMessage("");

        const rows = await fetchPublishedArtworks();

        if (!isMounted) return;
        setArtworks(rows);
      } catch (error) {
        console.error("Failed to load artworks:", error);
        if (!isMounted) return;
        setErrorMessage(error.message || "Failed to load artworks.");
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadArtworks();

    return () => {
      isMounted = false;
    };
  }, []);

  const openModal = (artwork) => {
    const extraPaths = Array.isArray(artwork.extra_image_paths)
      ? artwork.extra_image_paths
      : [];

    const imagePaths =
      extraPaths.length > 0 ? extraPaths : [artwork.image_path];

    const imageUrls = imagePaths.map((path) => getArtworkImageUrl(path));
    setModalImages(imageUrls);
  };

  const closeModal = () => {
    setModalImages([]);
  };

  return (
    <Layout>
      <div className="portfolio-page">
        {loading && <p>Loading artworks...</p>}

        {!loading && errorMessage && <p>{errorMessage}</p>}

        {!loading && !errorMessage && artworks.length === 0 && (
          <p>No artworks found.</p>
        )}

        {!loading &&
          !errorMessage &&
          artworks.map((artwork) => (
            <div className="artwork" key={artwork.id}>
               {/* <div>{getArtworkImageUrl(artwork.image_path)}</div>  */}
              <img
                src={getArtworkImageUrl(artwork.image_path)}
                alt={artwork.title}
                onClick={() => openModal(artwork)}
              />

              <div className="caption">
                <em>{artwork.title}</em>
                {artwork.year ? `, ${artwork.year}` : ""}
                <br />
                {artwork.medium}
                <br />
                {artwork.dimensions}
              </div>
            </div>
          ))}
      </div>

      <ArtworkModal images={modalImages} onClose={closeModal} />
    </Layout>
  );
}