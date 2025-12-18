import { useEffect, useState } from "react";
import { axiosClient } from "../../services/axiosClient";
import type { MovieData } from "./MovieData";



export default function useFetchMovie(movieId: number) {
  const [data, setData] = useState<MovieData | undefined>(undefined);
  const [hasLoaded , setHasLoaded] = useState(false)
  useEffect(() => {
    async function getMovieDetail() {
      const data = await axiosClient.get(`/movie/${movieId}`);
      console.log(data)
      setData(data.data);
      setHasLoaded(true)
    }
    getMovieDetail();
  }, []);
  return {data, hasLoaded} as const
}
