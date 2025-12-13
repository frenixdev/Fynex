type imgSizes = 92 | 154 | 185 | 342 | 500 | 780 | "original" ;
type backdropSizes = 300 | 780 | 1280 | "original"

export const tmdb = {
  movies :()=> "/movie/popular" ,
  search: ()=> "/search/movie" ,
  trending: ()=> (type = "movie", period = "week") => `/trending/${type}/${period}` ,
  getImage: (size : imgSizes = "original", path: string) => `https://image.tmdb.org/t/p/${size === "original" ? size : "w"+ size}/${path}`,
  getBackdrop : (size: backdropSizes = "original" , path: string) => `https://image.tmdb.org/t/p/${size === "original" ? size : "w"+size }${path}` ,
}
