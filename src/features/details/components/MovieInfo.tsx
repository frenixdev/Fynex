import Rating from "@/components/ui/Rating";
import type { MovieData } from "../MovieData";
type Props = {
  data: MovieData;
};

const MovieInfo = ({ data }: Props) => {
  return (
    <div className="h-full text-clr-para">
      <div className="">
        <h2 className="font-gafia text-6xl font-bold text-clr-text text-shadow-sm">
          {data!.title}
        </h2>
        <div className="flex gap-5 text-xl">
          <p className="">{data!.release_date?.split("-")[0]} </p>
          {data!.runtime && (
            <p>
              {Math.floor(data!.runtime / 60)} hr {data!.runtime % 60} mins
            </p>
          )}
        </div>
      </div>
      <Rating rating={data?.popularity ? data.popularity : 0} />
      <div className="mt-10">
        <p className="w-[60ch]">{data?.overview}</p>
      </div>

    </div>
  );
};

export default MovieInfo;
