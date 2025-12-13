import { motion } from "motion/react";
import type { Data } from "./hooks/useSearch";
import { tmdb } from "../../services/tmdbClient";
import { Link } from "react-router";
import { useEffect, useRef } from "react";

type Props = {
  data: Data[] | undefined;
  closeResult: () => void;
};

const SearchResult = ({ data, closeResult }: Props) => {
  const resultBoxRef = useRef(null);


  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.composedPath();
      // console.log("clicked")
      if (!resultBoxRef.current) return;
      console.log("passed")
      if (!target.includes(resultBoxRef!.current)) closeResult();
    }
    document.addEventListener("click", handleClick);
    return ()=> document.removeEventListener("click", handleClick)
  }, []);
  return (
    <motion.ul
      ref={resultBoxRef}
      id="search-result"
      initial={{ y: 50, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{y:20, opacity:0 , scale:0.8}}
      className="absolute top-[120%] left-1/2 -z-10 max-h-150 w-full translate-x-[-50%] overflow-y-scroll rounded-md bg-section p-3 shadow-sm"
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
            <img
              src={tmdb.getImage(
                92,
                item.poster_path ? item.poster_path : item.backdrop_path,
              )}
              alt={item.title}
              className="w-12 object-cover"
            />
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
