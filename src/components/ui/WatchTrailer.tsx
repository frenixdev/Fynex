import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { axiosClient } from "@/services/axiosClient";
import type { HTMLMotionProps } from "motion/react";
interface Props extends HTMLMotionProps<"a"> {
  movieId: number;
}

interface VideoLinkType {
  official: boolean;
  type: string;
  site: string;
  key: string;
}
const WatchTrailer = ({ movieId: id, variants }: Props) => {
  const [videoId, setVideoId] = useState<string | null>(null);
  useEffect(() => {
    async function fetchUrl() {
      const res = await axiosClient.get(`/movie/${id}/videos`);
      const resId = res.data.results.find(
        (link: VideoLinkType) =>
          link?.type === "Trailer" &&
          link?.site === "YouTube" &&
          link?.official === true,
      );
      setVideoId(resId.key);
    }
    fetchUrl();
  }, []);
  return (
    <motion.a
      variants={variants}
      href={videoId ? `https://www.youtube.com/watch?v=${videoId}` : "#"}
      target="_blank"
      className="rounded-md border border-primay-border bg-black/10 p-3 backdrop-blur-3xl"
    >
      Watch Trailer
    </motion.a>
  );
};

export default WatchTrailer;
