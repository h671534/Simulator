import cn from "@/lib/utils/clsx";
import { CSSProperties, useEffect, useMemo, useState } from "react";

type Props = JSX.IntrinsicElements["img"] & { radius?: string };

function Image({ src, className, radius: _radius, ...props }: Props) {
  const [loading, setLoading] = useState(true);

  const radius = useMemo(() => {
    if (_radius === "rounded-lg") return "0.5rem";
    if (_radius === "rounded-xl") return "0.75rem";
    if (_radius === "rounded-2xl") return "1rem";
    if (_radius === "rounded-3xl") return "1.25rem";
    if (_radius === "rounded-full") return "9999px";
  }, [className]);

  useEffect(() => {
    if (!src) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const img = new window.Image();
    img.onload = () => setLoading(false);
    img.onerror = () => setLoading(false);
    img.src = src;
  }, [src]);

  return (
    <div className="relative">
      <img
        className={cn("cursor-pointer", className)}
        src={src}
        loading="lazy"
        decoding="async"
        alt="Uploaded image"
        {...props}
      />

      {loading && (
        <div
          className="skeleton absolute inset-0"
          style={
            {
              "--skeleton-radius": radius,
            } as CSSProperties
          }
        >
          <div className="[--skeleton-position:absolute] inset-0 bg-gray-50" />
        </div>
      )}
    </div>
  );
}

export default Image;
