import { useEffect, useRef, useState } from "react";
import { axiosClient } from "../../../services/axiosClient";
import { tmdb } from "../../../services/tmdbClient";

export type Data = {
  id: number;
  poster_path: string;
  release_date: string;
  title: string;
  backdrop_path: string;
};
const useSearch = (query: string) => {
  const ref = useRef<number | undefined>(undefined);
  const [data, setData] = useState<Data[]>();
  const [notMatched, setNotMatched] = useState(false);
  useEffect(() => {
    if (!query.trim()) return;
    setNotMatched(false);
    if (ref.current) clearTimeout(ref.current);
    const fetchData = async () => {
      const res = await axiosClient.get(tmdb.search(), {
        params: {
          query: query,
        },
      });
      const resData: Data[] = res.data.results;
      const filtered = resData.filter(
        (data) => data?.poster_path?.trim() || data?.backdrop_path?.trim(),
      );
      if (!filtered.length) setNotMatched(true);
      setData(filtered);
    };
    ref.current = setTimeout(fetchData, 500);

    return () => {
      clearTimeout(ref.current);
    };
  }, [query]);

  return [data, notMatched] as const;
};

export default useSearch;
