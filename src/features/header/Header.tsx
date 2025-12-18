import { motion } from "motion/react";
import DesktopNav from "./navbar/DesktopNav";
import SearchBarWrapper from "../search/SearchBarWrapper";

// type Props = {}

const Header = () => {
  return (
    <header className="absolute z-99 flex w-full items-center justify-between bg-linear-to-b from-page to-transparent">
      <div className="flex w-5/12 items-center justify-center">
        <motion.img
          className="ml-2 h-10"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          src="/logo.png"
        />

        <DesktopNav className="w-full p-5" />
      </div>

      <SearchBarWrapper className="w-5/12" />
    </header>
  );
};

export default Header;
