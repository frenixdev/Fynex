import { motion } from "motion/react";
import type { Data } from "./hooks/useSearch";
import { tmdb } from "@/services/tmdbClient";
import { Link } from "react-router";

import ImageComp from "@/components/ui/ImageComp";

type Props = {
  data: Data[] | undefined;
  loading: boolean;
};

const SearchResult = ({ data }: Props) => {
  return (
    <motion.ul
      id="search-result"
      initial={{ y: 50, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1, transition: { delay: 0.3 } }}
      exit={{ y: 20, opacity: 0, scale: 0.8 }}
      className="absolute left-1/2 bottom-0 z-200 max-h-150 w-9/10 translate-y-[101%] -translate-x-[50%] overflow-y-scroll rounded-md bg-section "
    >
      {data?.map((item) => (
        <motion.li
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          key={item.id}
          className="overflow-hidden rounded-sm hover:bg-surface transition-all duration-100 font-mont my-0.5"
        >
          <Link to={`/details/${item.id}`} className="flex gap-4">
            <div className="aspect-9/12 h-20">
              <ImageComp
                url={tmdb.getImage(
                  item.poster_path ? item.poster_path : item.backdrop_path,
                  92,
                )}
                alt=""
              />
            </div>

            <div className="space-y-1 pt-1">
              <p className="text-sm leading-4 font-semibold text-clr-text">
                {item?.title}
              </p>
              <p className="text-[0.8rem] text-clr-muted">
                {item?.release_date}
              </p>
            </div>
          </Link>
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default SearchResult;
