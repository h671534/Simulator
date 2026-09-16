import cn from "@/utils/clsx";
import { Image } from "antd";
import { ImgHTMLAttributes } from "react";

interface Props extends ImgHTMLAttributes<HTMLDivElement> {
  src?: string;
  wrapperClassName?: string;
  className?: string;
}

function ViewableImage({ src, wrapperClassName, className, ...props }: Props) {
  return (
    <Image
      className={cn("!w-full !h-full cursor-pointer", className)}
      src={src}
      loading="lazy"
      decoding="async"
      alt="Uploaded image"
      wrapperClassName={cn(
        "!w-full !h-full [&_.ant-image-mask]:!opacity-0",
        wrapperClassName
      )}
      {...props}
    />
  );
}

export default ViewableImage;
