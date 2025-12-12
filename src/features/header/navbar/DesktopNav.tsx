import { type Variants } from "motion/react";
import NavItems from "./NavItems";

type Props = {
  className: string;
};
const variants = {
  hidden: {},
  visible: {
    transition: {
      duration: 0.2,
      staggerChildren: 0.05,
    },
  },
};
const childVariant: Variants = {
  hidden: {
    y: -100,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
  },
};

const DesktopNav = ({ className }: Props) => {
  return (
    <nav className={`${className} `}>
      <NavItems aniType={childVariant} variants={variants} />
    </nav>
  );
};

export default DesktopNav;
