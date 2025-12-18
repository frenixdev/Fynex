import { useParams } from "react-router";
import useFetchMovie from "../useFetchMovie";
import { tmdb } from "../../../services/tmdbClient";
import { InfinitySpin } from "react-loader-spinner";
import { motion, AnimatePresence } from "motion/react";
import ImageComp from "../../../components/ui/ImageComp";
import Rating from "../../../components/ui/Rating";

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
            <div className="text-clr-para">
              <div className="">
                <h2 className="font-gafia text-6xl font-bold text-clr-text text-shadow-sm">
                  {data!.title}
                </h2>
                <div className="flex gap-5 text-xl">
                  <p className="">{data!.release_date?.split("-")[0]} </p>
                  {data!.runtime && (
                    <p>
                      {Math.floor(data!.runtime / 60)} hr {data!.runtime % 60}{" "}
                      mins
                    </p>
                  )}
                </div>
              </div>
              <Rating rating={data?.popularity ? data.popularity : 0} />
              <div className="mt-10">
                <p className="w-[60ch]">{data?.overview}</p>
              </div>
              <button className="ml-auto block cursor-pointer justify-self-end rounded-3xl bg-primary px-4 py-2 transition-all duration-150 hover:-translate-y-0.5 hover:bg-primay-hover">
                Add to Favorite
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default MovieDetails;
