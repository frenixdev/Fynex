import { motion, type MotionProps } from "motion/react";
import { CiSearch } from "react-icons/ci";
import type { InputHTMLAttributes } from "react";
import { useRef } from "react";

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
  className: string;
} & InputHTMLAttributes<HTMLInputElement> &
  MotionProps;

const Input = ({ className, ...props }: Props) => {
  const placeholder = useRef(
    placeholders[Math.floor(Math.random() * placeholders.length)]
  );
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className={`${className} flex bg-page items-center gap-3 overflow-hidden rounded-3xl border border-border focus-within:border-primary pr-5`}
    >
      <div className="p-2  relative z-1">
        <CiSearch className="text-3xl text-clr-muted" />
      </div>

      <input
      {...props}
        type="text"
        placeholder={placeholder.current}
        className="overflow-y-hidden grow outline-none "
      />
    </motion.div>
  );
};

export default Input;
