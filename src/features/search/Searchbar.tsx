import { useEffect, useState } from "react";
import Input from "@/components/ui/Input";
import useSearch from "./hooks/useSearch";
import SearchResult from "./SearchResult";
import { AnimatePresence } from "motion/react";
import {motion} from 'motion/react';
type Props = {
  className?: string;
};

const Searchbar = ({ className }: Props) => {
  const [query, setQuery] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [data, notMatched] = useSearch(query);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };
  useEffect(() => {
    setShowResult(true);
  }, [data]);

  console.log(showResult);
  return (
    <div className={`${className} relative`}>
      <Input
        className="w-full justify-self-end"
        value={query}
        onChange={(e) => handleChange(e)}
      />
      <AnimatePresence>
        {data?.length && showResult && (
          <SearchResult closeResult={() => setShowResult(false)} data={data} />
        )}
        {notMatched && showResult && query.trim() && (
          <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity:1, x:[0, -20, 20, 0], transition:{
            duration: 0.2
          }}}
          className="absolute top-[120%] flex p-2 rounded-md w-full items-center justify-center bg-error text-error-text">
            {" "}
            No result found!
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Searchbar;
