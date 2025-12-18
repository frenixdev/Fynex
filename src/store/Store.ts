import { create } from "zustand";
import type { MovieData } from "../features/details/MovieData";
import { axiosClient } from "../services/axiosClient";
interface TrendingStore {
  trending: MovieData[];
  getTrendingData: () => Promise<void>;
}
const useTrendingStore = create<TrendingStore>((set) => ({
  trending: [],
  getTrendingData: async () => {
    const res = await axiosClient("/trending/movie/day");

    set((state) => ({
      trending: [...state.trending, ...res.data.results],
    }));
  },
}));

export default useTrendingStore;
