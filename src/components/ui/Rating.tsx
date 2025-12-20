
type Props = {
rating: number;
}

function Rating({ rating }:Props) {
  const textRating = Number(rating.toFixed(1));
  const fillPercentage = (rating / 5) * 100;

  return (
    <div className="flex items-center gap-2 w-fit  ">
      <div className="relative text-yellow-400 text-2xl">
        <div className="text-gray-300">★★★★★</div>
        <div
          className="absolute top-0 left-0 overflow-hidden"
          style={{ width: `${fillPercentage}%` }}
        >
          ★★★★★
        </div>
      </div>
      <span className="text-sm text-muted">
        ( {textRating} )
      </span>

    </div>
  );
}

export default Rating
