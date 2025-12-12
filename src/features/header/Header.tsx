
import { useEffect } from "react";
import NavBar from "./navbar/NavBar";
import { axiosClient } from "../../services/axiosClient";

type Props = {}

const Header = (props: Props) => {
  useEffect(()=>{
    async function fetchData(){
      const res = await axiosClient("/movie/popular");
      console.log(res.data.results)
    }
    fetchData();
  },[])

  return (
    <header>
      <NavBar/>
    </header>
  )
}

export default Header;
