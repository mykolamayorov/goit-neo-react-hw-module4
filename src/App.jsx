import { useEffect, useState, useRef } from "react";
import { Toaster, toast } from "react-hot-toast";

import { fetchImages } from "./api/unsplash";
import "./App.css";

import SearchBar from "./components/SearchBar/SearchBar";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import ImageModal from "./components/ImageModal/ImageModal";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";

function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modalImage, setModalImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const galleryRef = useRef(null);

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
    setImages([]);
    setPage(1);
    setTotalPages(0);
    setError(null);
  };

  useEffect(() => {
    if (!query) return;

    const loadImages = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchImages(query, page);

        if (data.results.length === 0 && page === 1) {
          toast.error("No images found for your search");
          return;
        }

        setImages((prev) => [...prev, ...data.results]);
        setTotalPages(data.total_pages);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setIsLoading(false);
      }
    };

    loadImages();
  }, [query, page]);

  useEffect(() => {
    if (page === 1) return;
    if (galleryRef.current) {
      const gallery = galleryRef.current;
      const scrollOptions = {
        top: gallery.scrollHeight,
        behavior: "smooth",
      };
      window.scrollTo(scrollOptions);
    }
  }, [images]);

  const handleImageClick = (image) => {
    setModalImage(image);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setModalImage(null);
  };

  return (
    <div ref={galleryRef}>
      <SearchBar onSubmit={handleSearch} />
      <Toaster position="top-right" />
      {error ? (
        <ErrorMessage message={error} />
      ) : (
        images.length > 0 && (
          <ImageGallery images={images} onImageClick={handleImageClick} />
        )
      )}
      {isLoading && <Loader />}
      {images.length > 0 && page < totalPages && (
        <LoadMoreBtn
          onClick={() => setPage((p) => p + 1)}
          disabled={isLoading}
        />
      )}
      <ImageModal
        image={modalImage}
        isOpen={isModalOpen}
        onClose={handleModalClose}
      />
    </div>
  );
}

export default App;
