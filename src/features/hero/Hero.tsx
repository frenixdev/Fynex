import { useEffect } from "react";
import useTrendingStore from "@/store/Store";
import { tmdb } from "@/services/tmdbClient";
import { motion } from "motion/react";
import ShowInfo from "../../components/ui/ShowInfo";


const index = 0;
const Hero = () => {
  const { trending, getTrendingData } = useTrendingStore();
  useEffect(() => {
    getTrendingData();
  }, [getTrendingData]);
  if (!trending.length) return;
  return (
    <section className="h-screen overflow-x-hidden bg-cover">
      <motion.img
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        src={tmdb.getBackdrop(trending[index].backdrop_path)}
        alt="poster backgroundImage"
        className="inset-0 h-1/2 w-full object-cover object-center select-none md:absolute md:h-full"
      />

      <div
        className={`relative z-10 flex h-auto w-full items-end bg-linear-to-r from-page/90 from-30% to-transparent pb-40 md:h-full md:w-1/2`}
      >
        <ShowInfo data={trending[0]}/>

      </div>
    </section>
  );
};

export default Hero;
