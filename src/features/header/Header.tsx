import {motion} from "motion/react"
import DesktopNav from "./navbar/DesktopNav";

// type Props = {}


const Header = () => {


  return (
    <header className="w-full  border absolute flex justify-between items-center ">
      <DesktopNav className="p-5 "/>
      <motion.h1
      className="text-5xl font-mont tracking-wider font-semibold text-primary"
      initial={{y:-100, opacity: 0}}
      animate={{y: 0, opacity : 1}}
      transition={{duration: .4}}
      >
        Fynex
      </motion.h1>
    </header>
  )
}

export default Header;
