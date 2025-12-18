import Modal from "react-modal";
import styles from "./ImageModal.module.css";

const ImageModal = ({ image, isOpen, onClose }) => {
  const { urls, alt_description, user, likes, description } = image || {};
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={styles.modal}
      overlayClassName={styles.overlay}
    >
      {image && (
        <>
          <img
            src={urls?.regular}
            alt={alt_description || "Image"}
            loading="lazy"
          />
          <div className={styles.info}>
            {description && <p>{description}</p>}
            <p>
              <strong>Author:</strong> {user?.name || "Unknown"}
            </p>
            <p>
              <strong>Likes:</strong> {likes ?? 0}
            </p>
          </div>
        </>
      )}
    </Modal>
  );
};

export default ImageModal;
