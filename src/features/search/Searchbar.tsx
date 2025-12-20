import { useEffect, useRef, useState } from "react";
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

  const [data, loading] = useSearch(query);
  const [isOpen, setIsOpen] = useState(false);
  const BoxRef = useRef(null);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
    console.log(e.target.value)
  };
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (!BoxRef.current) return;
      const path = e.composedPath();
      if (path.includes(BoxRef.current))  return;
      setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <motion.div
      ref={BoxRef}
      className={`search-bar ${className ?? ""} relative `}

    >
      <Input
        value={query}
        onChange={(e) => handleChange(e)}
        isOpen={isOpen}
        toggleOpen={() => setIsOpen((p) => !p)}
      />
      <AnimatePresence mode="wait">
        {isOpen && <SearchResult data={data} loading={loading} />}
      </AnimatePresence>
    </motion.div>
  );
};

export default Searchbar;
