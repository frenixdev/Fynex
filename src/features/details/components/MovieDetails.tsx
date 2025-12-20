import { useParams } from "react-router";
import useFetchMovie from "../useFetchMovie";
import { tmdb } from "@/services/tmdbClient";
import { InfinitySpin } from "react-loader-spinner";
import { motion, AnimatePresence } from "motion/react";
import ImageComp from "@/components/ui/ImageComp";
import ShowInfo from "@/components/ui/ShowInfo";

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
      {hasLoaded && (
        <section
          className="relative h-auto w-full overflow-x-hidden bg-cover bg-no-repeat md:h-screen"
          style={{
            backgroundImage: `url('${tmdb.getBackdrop(data!.backdrop_path)}')`,
          }}
        >
          <div className="overlay absolute inset-0 bg-black/60" />
          <div className="relative flex flex-col gap-10 md:absolute md:bottom-0 md:left-0 md:flex-row md:px-20 md:py-10">
            <div
              id="img-wrapper"
              className="m-auto mt-10 aspect-9/13 w-60 overflow-hidden rounded-md md:h-100 md:w-90"
            >
              <ImageComp
                url={tmdb.getImage(data!.poster_path, 500)}
                alt={data!.title}
              />
            </div>
            {data && <ShowInfo data={data} />}
          </div>
        </section>
      )}
    </>
  );
};

export default MovieDetails;
