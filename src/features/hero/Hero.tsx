import { useEffect } from "react";
import useTrendingStore from "@/store/Store";
import { tmdb } from "@/services/tmdbClient";
import { motion } from "motion/react";
import ShowInfo from "@/components/ui/ShowInfo";
import ProgressiveImage from "../../components/ui/ProgressiveImage";

const index = 0;
const Hero = () => {
  const { trending, getTrendingData } = useTrendingStore();
  useEffect(() => {
    getTrendingData();
  }, [getTrendingData]);
  if (!trending.length) return;
  return (
    <section className="h-screen overflow-x-hidden bg-cover">
      <div className="inset-0 h-1/2 w-full object-cover object-center select-none md:absolute md:h-full">
        <ProgressiveImage
          blurUrl={tmdb.getBackdrop(trending[index].backdrop_path, 300)}
          highResUrl={tmdb.getBackdrop(trending[index].backdrop_path)}
        />
      </div>
      <div
        className={`relative z-10 flex h-screen w-full items-end bg-linear-to-r from-page/90 from-30% to-transparent md:h-full md:w-1/2`}
      >
        <ShowInfo data={trending[0]} />
      </div>
    </section>
  );
};

export default Hero;
