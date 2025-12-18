import { useParams } from "react-router";
import useFetchMovie from "../useFetchMovie";
import { tmdb } from "../../../services/tmdbClient";
import { InfinitySpin } from "react-loader-spinner";
import { motion, AnimatePresence } from "motion/react";
import ImageComp from "../../../components/ui/ImageComp";
import Rating from "../../../components/ui/Rating";
import MovieInfo from "./MovieInfo";

const MovieDetails = () => {
  const movieId = useParams().id;
  if (!movieId) throw new Error("unable to get movie ID");
  const { data, hasLoaded } = useFetchMovie(+movieId);

  return (
    <>
      <AnimatePresence>
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: hasLoaded ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`fixed inset-0 z-100 flex items-center justify-center bg-page ${
            hasLoaded ? "pointer-events-none" : ""
          }`}
        >
          <InfinitySpin width="200" color="red" />
        </motion.div>
      </AnimatePresence>
      {/*
  adult?: boolean;
  original_language?: string;
  overview?: string;
  popularity?: number;
  poster_path: string;
  release_data?: string;
  title?: string;
  vote_average: number;
  vote_count: number; */}
      {hasLoaded && (
        <section
          className="relative h-screen w-full bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url('${tmdb.getBackdrop("original", data!.backdrop_path)}')`,
          }}
        >
          <div className="overlay absolute inset-0 bg-black/60" />
          <div className="absolute bottom-0 left-0 flex gap-10 px-20 py-10 backdrop:blur-2xl">
            <ImageComp
              url={tmdb.getImage(500, data!.poster_path)}
              alt={data!.title}
              className="rounded-lg shadow-2xl"
            />
            {data && <MovieInfo data={data} />}
          </div>
        </section>
      )}
    </>
  );
};

export default MovieDetails;
