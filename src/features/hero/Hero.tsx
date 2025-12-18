import { useEffect, useRef, useState } from "react";
import useTrendingStore from "@/store/Store";
import { tmdb } from "@/services/tmdbClient";
import type { MovieData } from "@/features/details/MovieData";
import Rating from "../../components/ui/Rating";
import MovieInfo from "../details/components/MovieInfo";

const Hero = () => {
  const { trending, getTrendingData } = useTrendingStore();
  const currentData = useRef<MovieData | null>(null);
  useEffect(() => {
    getTrendingData();
  }, []);

  if (!trending.length) return <h1>Loading...</h1>;
  if (trending.length && !currentData.current)
    currentData.current = trending[0];
  return (
    <section className="h-screen overflow-x-hidden bg-cover">
      <div className="relative z-10 h-full w-1/2 bg-linear-to-r from-page from-60% to-transparent">
        <div className="absolute bottom-20 left-10 space-y-4">
          <MovieInfo data={trending[0]} />
          <button className=" block cursor-pointer justify-self-end rounded-3xl bg-primary px-4 py-2 transition-all duration-150 hover:-translate-y-0.5 hover:bg-primay-hover">
            Add to Favorite
          </button>
        </div>
      </div>
      <img
        src={tmdb.getBackdrop("original", trending[0].backdrop_path)}
        alt="poster backgroundImage"
        className="absolute top-0 right-0 h-full w-3/4 object-cover object-top-left select-none"
      />
    </section>
  );
};

export default Hero;
