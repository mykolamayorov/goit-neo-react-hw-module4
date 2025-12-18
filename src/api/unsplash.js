import axios from "axios";

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const BASE_URL = "https://api.unsplash.com";

export const fetchImages = async (query, page) => {
  if (!ACCESS_KEY) throw new Error("Unsplash API key is missing");

  try {
    const response = await axios.get(`${BASE_URL}/search/photos`, {
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`,
      },
      params: {
        query,
        page,
        per_page: 12,
        orientation: "landscape",
      },
    });

    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.errors?.[0] ||
        error.message ||
        "Failed to fetch images"
    );
  }
};
