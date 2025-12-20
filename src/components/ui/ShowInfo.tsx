import type { MovieData } from "@/features/details/MovieData";
import Rating from "./Rating";
import { motion, type Variants } from "motion/react";
import WatchTrailer from "./WatchTrailer";
type Props = {
  data: MovieData;
};
const variants: Variants = {
  open: { transition: { duration: 0.3, staggerChildren: 0.1 } },
  hidden: {},
};
const childVariants: Variants = {
  open: { y: 0, opacity: 1 },
  hidden: { y: -20, opacity: 0 },
};

const ShowInfo = ({ data }: Props) => {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate="open"
      className="relative flex w-full flex-col items-center md:justify-center gap-2 bg-page p-5 select-none before:absolute before:top-0 before:h-40 before:w-full before:-translate-y-full before:bg-linear-to-t before:from-page before:to-transparent md:ml-20 md:w-fit md:items-start md:bg-transparent md:before:hidden"
    >
      <motion.h2
        variants={childVariants}
        className="font-heading text-xl leading-normal md:text-5xl text-center md:text-start"
      >
        {data?.title}
      </motion.h2>
      {data?.popularity && (
        <motion.div variants={childVariants} className="md:ml-4 mb-10   ">
          <Rating rating={data?.popularity} />
        </motion.div>
      )}
      <motion.p
        variants={childVariants}
        className="mb-4 w-[40ch] leading-normal text-center md:text-start"
      >
        {data?.overview}
      </motion.p>

      {data?.id && <WatchTrailer variants={childVariants} movieId={data?.id} />}
    </motion.div>
  );
};

export default ShowInfo;
