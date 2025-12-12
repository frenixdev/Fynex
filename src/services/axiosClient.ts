import axios from "axios";
const BASE_URL = "https://api.themoviedb.org/3";

export const axiosClient = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: import.meta.env.VITE_API_KEY,
  },
});

export const axiosTokenClient = axios.create({
  baseURL : BASE_URL,
  headers : {
    Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`
  }
})
