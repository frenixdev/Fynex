import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

type Props = {
  url: string;
  alt: string;
  className: string;
};

const ImageComp = ({ url, className, alt, }: Props) => {
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = url;
    img.onload = () => {
      setImgLoaded(true);
    };
  }, []);
  return (
    <

    >
      <AnimatePresence mode="wait">
        {!imgLoaded && (
          <motion.div
            key="placeholder"
            className="rounded-base flex h-100 w-150 animate-pulse items-center justify-center bg-black rounded-md"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.05, opacity: 0 }}
            transition={{ duration: .1 }}
          >
            <svg
              className="text-fg-disabled h-11 w-11"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z"
              />
            </svg>
          </motion.div>
        )}
        {imgLoaded && (

          <motion.img
            key="image"
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: .1 }}
            alt={alt}
            className={`h-100 w-fit object-cover rounded-md`}
            src={url}
            onLoad={() => setImgLoaded(true)}
          />

        )}

      </AnimatePresence>
    </>
  );
};

export default ImageComp;
