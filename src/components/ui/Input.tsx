import { AnimatePresence, motion, type MotionProps } from "motion/react";
import { CiSearch } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";
import type { InputHTMLAttributes, Ref } from "react";
import { useEffect, useRef } from "react";

const placeholders = [
  "Search for a thrilling mystery...",
  "Find your next sci-fi adventure...",
  "Discover a classic comedy...",
  "Explore animated worlds...",
  "What are you watching tonight?",
  "Find your next obsession...",
  "Search by title, actor, or genre...",
  "Enter the title of a film...",
];

type Props = {

  isOpen: boolean;

  toggleOpen: () => void;
} & InputHTMLAttributes<HTMLInputElement> &
  MotionProps;

const Input = ({ isOpen, toggleOpen, ...props }: Props) => {
  const placeholder = useRef(
    placeholders[Math.floor(Math.random() * placeholders.length)],
  );
  const inputRef = useRef<HTMLInputElement | null>(null);
  useEffect(()=>{
    isOpen && inputRef?.current?.focus()
  })
  return (
    <motion.div className="search-input-comp relative flex rounded-3xl bg-section  overflow-hidden">
      <button className="cursor-pointer p-4 bg-page" onClick={toggleOpen}>
        {isOpen ? <RxCross1 /> : <CiSearch />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.input
            ref={inputRef}
            initial={{ width: "0rem" }}
            exit={{ width: "0rem" }}
            animate={{ width: "20rem" }}
            className={`overflow-hidden ml-2 outline-none ${isOpen ? "inline-block" : "hidden"}`}
            placeholder={placeholder.current}
            {...props}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Input;
