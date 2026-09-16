import { smoothTransition } from "@/lib/constants";
import cn from "@/lib/utils/clsx";
import { getBase64 } from "@/lib/utils/file";
import { motion, Variants } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { ProcessedImage } from "./types";

const listItemVariants: Variants = {
  inview: {
    x: 0,
    opacity: 1,
  },
  outview: {
    x: -50,
    opacity: 0,
  },
};

interface Props {
  images: ProcessedImage[];
  currentIndex: number;
  onImageClick: (index: number) => void;
}

interface ImageThumbnailProps {
  image: ProcessedImage;
  index: number;
  isActive: boolean;
  onClick: () => void;
}

function ImageThumbnail({
  image,
  index,
  isActive,
  onClick,
}: ImageThumbnailProps) {
  const [thumbnailSrc, setThumbnailSrc] = useState<string>("");

  useEffect(() => {
    let mounted = true;

    getBase64(image.originalFile)
      .then((base64) => {
        if (mounted) {
          setThumbnailSrc(base64);
        }
      })
      .catch(console.error);

    return () => {
      mounted = false;
    };
  }, [image.originalFile]);

  return (
    <motion.button
      variants={listItemVariants}
      initial="outview"
      animate="inview"
      transition={{
        ...smoothTransition,
        delay: index * 0.1 + 0.8,
      }}
      onClick={onClick}
      className="relative shrink-0 size-16 rounded-lg overflow-hidden"
    >
      <div
        className={cn(
          "absolute inset-0 duration-200 bg-black/80",
          isActive
            ? "opacity-0 pointer-events-none"
            : "z-50 opacity-100 hover:bg-black/40"
        )}
      />

      {thumbnailSrc && (
        <img
          src={thumbnailSrc}
          alt={`Image ${index + 1}`}
          className="w-full h-full object-contain"
        />
      )}

      {/* Cropped indicator */}
      {image.cropped && (
        <div className="z-50 absolute top-1 right-1 size-5 bg-black rounded-full flex items-center justify-center">
          <Check className="size-3 text-white" />
        </div>
      )}

      {/* Image number */}
      <div className="absolute bottom-1 left-1 text-xs bg-black/60 text-white px-1 rounded">
        {index + 1}
      </div>
    </motion.button>
  );
}

function ImageSlider({ images, currentIndex, onImageClick }: Props) {
  if (images.length === 0) return null;

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 px-1">
        {images.map((image, index) => (
          <ImageThumbnail
            key={index}
            image={image}
            index={index}
            isActive={index === currentIndex}
            onClick={() => onImageClick(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageSlider;
