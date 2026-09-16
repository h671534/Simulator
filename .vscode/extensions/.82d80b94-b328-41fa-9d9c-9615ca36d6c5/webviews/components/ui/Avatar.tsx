import cn from "@/lib/utils/clsx";
import { useEffect, useState } from "react";

interface Props {
  src?: string | null;
  alt?: string;
  className?: string;
  imgClassname?: string;
  fallbackClassname?: string;
  width?: number;
  height?: number;
  fallback: string;
}

function Avatar({
  src,
  alt,
  imgClassname,
  fallback,
  width,
  height,
  fallbackClassname,
  className,
}: Props) {
  const [err, setErr] = useState(false);

  useEffect(() => setErr(false), [src, fallback]);

  if (err || !src) {
    return (
      <span
        className={cn(
          "text-sm shrink-0 bg-white text-gray-500 border border-border grid place-items-center rounded-full",
          className,
          fallbackClassname
        )}
      >
        {fallback.at(0)?.toUpperCase()}
      </span>
    );
  }

  return (
    <img
      width={width}
      height={height}
      alt={alt}
      src={src}
      className={cn(
        "shrink-0 object-cover rounded-full",
        className,
        imgClassname
      )}
      onError={() => setErr(true)}
    />
  );
}

export default Avatar;
