import Rating from "@/components/ui/Rating";
import { motion } from "motion/react";
import type { MovieData } from "../MovieData";
type Props = {
  data: MovieData;
};
const childVarients = {
  close: {
    y: -20,
    opacity: 0,
  },
  open: {
    y: 0,
    opacity: 1,
  },
};
const parentVarients = {
  close: {},
  open: {
    transition: {
      duration: 0.3,
      staggerChildren: 0.1,
    },
  },
};
const MovieInfo = ({ data }: Props) => {
  return (
    <motion.div
      initial="close"
      animate="open"
      variants={parentVarients}
      className="h-full text-clr-para space-y-4"
    >
      <div className="">
        <motion.h2
          variants={childVarients}
          className="font-gafia text-6xl font-bold text-clr-text text-shadow-sm"
        >
          {data!.title}
        </motion.h2>
        <motion.div variants={childVarients} className="flex gap-5 text-xl">
          <p className="">{data!.release_date?.split("-")[0]} </p>
          {data!.runtime && (
            <p>
              {Math.floor(data!.runtime / 60)} hr {data!.runtime % 60} mins
            </p>
          )}
        </motion.div>
      </div>
      <motion.div variants={childVarients}>
        <Rating rating={data?.popularity ? data.popularity : 0} />
      </motion.div>
      <div className="mt-10">
        <motion.p variants={childVarients} className="w-[60ch]">
          {data?.overview}
        </motion.p>
      </div>
      <motion.button
        variants={childVarients}
        whileHover={{y:-2, transition: {
          duration: .1
        }}}
        className="block cursor-pointer bg-primary px-4 py-2 rounded-2xl "
      >
        Add to Favorite
      </motion.button>
    </motion.div>
  );
};

export default MovieInfo;
