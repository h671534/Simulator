import cn from "@/lib/utils/clsx";
import { formatDuration, normalizeFileSize } from "@/lib/utils/file";
import { SyntheticEvent, useState } from "react";
import { AiOutlineLoading } from "react-icons/ai";

interface Props {
  name: string;
  src: string;
  size?: number;
  videoClassName?: string;
  renderExtra?: () => React.ReactNode;
}

function Video({ name, src, size, videoClassName, renderExtra }: Props) {
  const [details, setDetails] = useState<null | { duration: number }>();

  function onLoadedMetadata(e: SyntheticEvent<HTMLVideoElement>) {
    setDetails({
      duration: e.currentTarget.duration,
    });
  }

  return (
    <div className="group/video w-max max-w-full flex flex-col gap-2">
      <div className="flex flex-col gap-1 w-full max-w-[300px]">
        <p className="truncate text-text-primary text-sm font-semibold">
          {name}
        </p>
        <div className="flex items-center gap-2">
          <p className="text-xs text-text-muted">
            {!details ? (
              <AiOutlineLoading className="size-3 animate-spin" />
            ) : (
              formatDuration(details!.duration)
            )}
          </p>
          {size != null && (
            <p className="text-xs text-text-muted">{normalizeFileSize(size)}</p>
          )}
          {renderExtra && renderExtra()}
        </div>
      </div>

      <video
        src={src}
        loop
        muted
        controls
        height={180}
        width={300}
        onLoadedMetadata={onLoadedMetadata}
        className={cn("rounded-xl max-h-[180px] w-max", videoClassName)}
      ></video>
    </div>
  );
}

export default Video;
