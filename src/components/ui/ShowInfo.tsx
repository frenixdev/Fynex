import type { MovieData } from "@/features/details/MovieData";
import Rating from "./Rating";
import {motion} from 'motion/react';
import WatchTrailer from "./WatchTrailer";
type Props = {
  data: MovieData
};

const ShowInfo = ({data}: Props) => {
  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-2 before:absolute before:top-0 before:h-40 before:w-full before:-translate-y-full before:bg-linear-to-t before:from-page before:to-transparent md:ml-20 md:w-fit md:items-start md:before:hidden">
      <motion.h2 className="font-gafia text-3xl md:text-5xl">
        {data?.title}
      </motion.h2>
      {data?.popularity && (
        <motion.div>
          <Rating rating={data?.popularity} />
        </motion.div>
      )}
      <div className="flex gap-5">
        {data?.id && <WatchTrailer id={data?.id} />}
        <motion.button
          initial={{ y: 0 }}
          whileHover={{
            y: -2,
            transition: {
              duration: 0.1,
            },
          }}
          className="block cursor-pointer rounded-md bg-white px-4 py-2 text-black"
        >
          Add to Favorite
        </motion.button>
      </div>
    </div>
  );
};

export default ShowInfo;
