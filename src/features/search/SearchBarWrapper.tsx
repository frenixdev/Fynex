import React from "react";
import Searchbar from "./Searchbar";

type Props = {
  className: string;
};

const SearchBarWrapper = ({ className }: Props) => {
  return <div className={`${className} flex justify-end px-5`}>
    <Searchbar/>
  </div>;
};

export default SearchBarWrapper;
