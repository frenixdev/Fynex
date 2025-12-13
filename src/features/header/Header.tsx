import { motion } from "motion/react";
import DesktopNav from "./navbar/DesktopNav";
import SearchBarWrapper from "../search/SearchBarWrapper";

// type Props = {}

const Header = () => {
  return (
    <header className="absolute flex w-full items-center justify-between">
      <DesktopNav className="w-5/12 p-5" />
      <motion.h1
        className="font-mont text-5xl font-semibold tracking-wider text-primary"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        Fynex
      </motion.h1>

      <SearchBarWrapper className="w-5/12" />
    </header>
  );
};

export default Header;
