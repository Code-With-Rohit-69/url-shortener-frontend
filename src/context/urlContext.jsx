import { create } from "zustand";
import apiClient from "../api/axiosInstance.js";

const useUrl = create((set) => ({
  shortUrl: "",
  loading: false,
  error: null,

  shortenUrl: async (originalUrl) => {
    try {
      set({ loading: true, error: null });

      const res = await apiClient.post("/api/url/create", {
        url: originalUrl,
      });

      set({ shortUrl: res.data.shortCode });
      return res.data.shortCode;
    } catch (error) {
      set({
        error: error.response?.data?.error || "Something went wrong",
        loading: false,
      });
    } finally {
      set({ loading: false });
    }
  },
}));

export default useUrl;
