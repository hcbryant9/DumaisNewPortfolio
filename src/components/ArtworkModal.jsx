export default function ArtworkModal({ images, onClose }) {
  if (!images?.length) return null;

  return (
    <div className="image-modal show" onClick={onClose}>
      <div
        className="modal-images"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        {images.map((src) => (
          <img key={src} src={src} alt="" />
        ))}
      </div>
    </div>
  );
}