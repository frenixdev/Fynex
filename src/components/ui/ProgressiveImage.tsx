import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Props = {
  blurUrl: string;
  highResUrl: string;
};
const ProgressiveImage = ({ blurUrl, highResUrl }: Props) => {
  const [hasLoaded, setHasLoaded] = useState(false);
  useEffect(() => {
    const Img = new Image();
    Img.src = highResUrl;
    Img.onload = () => {
      setHasLoaded(true);
    };
  }, []);
  console.log(hasLoaded);
  return (
    <div className="h-full w-full">
      <AnimatePresence mode="wait">
        {!hasLoaded ? (
          <motion.img
            key="blurImage"
            src={blurUrl}
            initial={{ opacity: 1 }}
            animate={{}}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            className="h-full w-full"
          />
        ) : (
          <motion.img
            key="highResImage"
            src={highResUrl}
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: {
                duration: 2,
              },
            }}
            className="h-full w-full"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProgressiveImage;
