import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { axiosClient } from "../../services/axiosClient";

interface Props {
  id: number;
}

interface VideoLinkType {
  official: boolean;
  type: string;
  site: string;
  key: string;
}
const WatchTrailer = ({ id }: Props) => {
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
    initial={{y:-20 , opacity: 0}}
    animate={{y:0 , opacity: 1}}
    transition={{duration: 0.3 }}
      href={videoId ? `https://www.youtube.com/watch?v=${videoId}` : "#"}
      target="_blank"
      className="border border-primay-border p-3 bg-black/10 backdrop-blur-3xl rounded-md"
    >
      Watch Trailer
    </motion.a>
  );
};

export default WatchTrailer;
