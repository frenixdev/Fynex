import type { Variants } from "motion";
import {motion} from "motion/react"
import { Link } from "react-router";

type Props = {
  className?: string;
  aniType: Variants;
  variants: Variants;
};
type NavItems = {
  name: string;
  link: string;
};


const navItems: NavItems[] = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "Movies",
    link: "/movies",
  },
  {
    name: "TV Shows",
    link: "/tvshows",
  },
  {
    name: "Trending",
    link: "/trending",
  },
  {
    name: "Top Rated",
    link: "/toprated",
  },
];
const NavItems = ({variants, aniType ,className }: Props) => {
  return (
    <motion.ul
    className={`${className} flex  gap-10 `}
    variants={variants}
    initial="hidden"
    animate="visible"
    >
      {navItems.map((item) => (
        <motion.li
        key={item.name}
        variants={aniType}
        >
          <Link to={item.link}>{item.name}</Link>
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default NavItems;
