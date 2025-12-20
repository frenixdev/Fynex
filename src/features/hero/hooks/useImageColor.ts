// import { FastAverageColor } from "fast-average-color";
// import { useEffect, useState } from "react";

// type UrlType = string | null;
// const TMDB_PROXY_BASE = "/tmdb-image/t/p/original";

// export default function useImageColor(url: UrlType) {
//   const [color, setColor] = useState<string>();
//   const [hasLoaded, setHasLoaded] = useState(false);
//   const fac = new FastAverageColor();

//   useEffect(() => {
//     if (!url) return;
//     const img = new Image();

//     img.crossOrigin = "anonymous";
//     img.src = `${TMDB_PROXY_BASE}${url}`;
//     img.onload = async () => {
//       setHasLoaded(true);
//       const color = await fac.getColorAsync(img);
//       const [r, g, b] = color.value;
//       console.log(`rgb(${r}, ${g}, ${b})`);
//       setColor(`rgb(${r}, ${g}, ${b}, .9)`);
//     };
//     return () => fac.destroy();
//   }, [url]);

//   return { color, hasLoaded } as const;
// }
