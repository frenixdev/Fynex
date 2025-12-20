import { useEffect, useRef, useState } from "react";
import { axiosClient } from "@/services/axiosClient";
import { tmdb } from "@/services/tmdbClient";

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
  const [loading, setLoading] = useState(false);
  const [notMatched, setNotMatched] = useState(false);
  useEffect(() => {
    // if(!query.trim() && data?.length >0) setData([])

    if (!query.trim()) return;
    setNotMatched(false);
    if (ref.current) clearTimeout(ref.current);

    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axiosClient.get(tmdb.search(), {
          params: {
            query: query,
          },
        });
        const resData: Data[] = res.data.results;
        const filtered = resData.filter(
          (data) => data?.poster_path?.trim() && data?.backdrop_path?.trim(),
        );
        if (!filtered.length) setNotMatched(true);
        setData(filtered);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    ref.current = setTimeout(fetchData, 500);

    return () => {
      clearTimeout(ref.current);
    };
  }, [query]);

  return [data, notMatched, loading] as const;
};

export default useSearch;
