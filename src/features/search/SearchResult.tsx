import { motion } from "motion/react";
import type { Data } from "./hooks/useSearch";
import { tmdb } from "@/services/tmdbClient";
import { Link } from "react-router";

import ImageComp from "@/components/ui/ImageComp";

type Props = {
  data: Data[] | undefined;
  loading: boolean;

};

const SearchResult = ({ data, loading }: Props) => {


  return (
    <motion.ul
      id="search-result"
      initial={{ y: 50, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1 , transition: { delay: .3}}}
      exit={{ y: 20, opacity: 0, scale: 0.8 }}

      className=" w-full absolute bottom-0 right-0 bg-section z-200 max-h-150 translate-y-[102%] overflow-y-scroll mt-3 rounded-md px-2"
    >
      {data?.map((item) => (
        <motion.li
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          // transition={{duration: .2}}
          whileHover={{
            scale: 1.05,
            transition: {
              duration: 0.1,
            },
          }}
          key={item.id}
          className="my-2 overflow-hidden rounded-sm bg-surface font-mont shadow-sm"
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
