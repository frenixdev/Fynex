type imgSizes = 92 | 154 | 185 | 342 | 500 | 780 | "original";
type backdropSizes = 300 | 780 | 1280 | "original";

type strUnd = string | undefined;

interface TMDBTYPES {
  movies: () => string;
  search: () => string;
  trending: (type?: strUnd, period?: strUnd) => string;
  getImage: (path: string, size?: imgSizes) => string;

  getBackdrop: (path: string, size?: backdropSizes) => string;
}
export const tmdb: TMDBTYPES = {
  movies: () => "/movie/popular",
  search: () => "/search/movie",
  trending: (type = "movie", period = "week") => `/trending/${type}/${period}`,
  getImage: (path: string, size = "original") =>
    `https://image.tmdb.org/t/p/${size === "original" ? size : "w" + size}/${path}`,
  getBackdrop: (path: string, size = "original") =>
    `https://image.tmdb.org/t/p/${size === "original" ? size : "w" + size}${path}`,
};
