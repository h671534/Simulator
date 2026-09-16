import { formatDuration, normalizeFileSize } from "@/lib/utils/file";
import { useAnimationFrame } from "framer-motion";
import { Play } from "lucide-react";
import {
  ElementRef,
  MouseEvent as MouseEventType,
  SyntheticEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { AiOutlineLoading } from "react-icons/ai";
import { IoPauseOutline } from "react-icons/io5";

interface Props {
  src: string;
  name: string;
  size?: number;
}

type AudioStatus = "playing" | "paused" | "loading";

function Audio({ src, name, size }: Props) {
  const audioRef = useRef<ElementRef<"audio">>(null);

  const containerRef = useRef<ElementRef<"div">>(null);
  const circleRef = useRef<ElementRef<"div">>(null);
  const lineRef = useRef<ElementRef<"div">>(null);

  const [status, setStatus] = useState<AudioStatus>("loading");
  const [mouseDown, setMouseDown] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDetails, setAudioDetails] = useState<{ duration: number } | null>(
    null
  );

  const isPaused = status === "paused";
  const isPlaying = status === "playing";
  const isLoading = status === "loading";

  function play() {
    audioRef.current?.play();
    setStatus("playing");
  }

  function pause() {
    audioRef.current?.pause();
    setStatus("paused");
  }

  function onEnded() {
    setStatus("paused");
  }

  function onLoadedMetadata(e: SyntheticEvent<HTMLAudioElement>) {
    setStatus("paused");
    setAudioDetails({ duration: e.currentTarget.duration });
  }

  function updateCurrentTime(clientX: number) {
    const containerEl = containerRef.current;
    const audioEl = audioRef.current;
    const circleEl = circleRef.current;
    if (!containerEl || !audioEl || !circleEl) return;
    const offsetLeft = clientX - containerEl.getBoundingClientRect().x;
    const x = offsetLeft - circleEl.clientWidth / 2;

    const perc = Math.max(
      0,
      Math.min(1, x / (containerEl.clientWidth - circleEl.clientWidth))
    );
    audioEl.currentTime = audioEl.duration * perc;
  }

  function onPointerDown(e: MouseEventType) {
    if (isLoading) return;

    setMouseDown(true);
    updateCurrentTime(e.clientX);
  }

  function onClick() {
    if (isPlaying) return pause();
    if (isPaused) return play();
  }

  useAnimationFrame(() => {
    if (
      !audioRef.current ||
      !lineRef.current ||
      !circleRef.current ||
      !containerRef.current
    )
      return;

    const totalTime = audioRef.current.duration;
    const time = audioRef.current.currentTime;
    const perc = time / totalTime;
    const totalWidth = containerRef.current.clientWidth;

    const left = (totalWidth - circleRef.current.clientWidth) * perc;

    lineRef.current.style.scale = `${perc} 1`;
    circleRef.current.style.translate = `${Math.max(0, left)}px 0px`;

    setCurrentTime(Math.floor(audioRef.current.currentTime));
  });

  useEffect(() => {
    if (!mouseDown) return;

    const handlePointerMove = (e: PointerEvent) => {
      updateCurrentTime(e.clientX);
    };

    const handlePointerUp = () => {
      setMouseDown(false);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [mouseDown]);

  return (
    <div
      className="group/audio w-full flex flex-col gap-2
    bg-surface-secondary p-2 border border-border rounded-xl"
    >
      <audio
        ref={audioRef}
        src={src}
        className="hidden"
        onLoadedMetadata={onLoadedMetadata}
        onEnded={onEnded}
      ></audio>

      <div className="flex flex-col flex-1 min-w-0">
        <p className="font-semibold truncate text-text-primary text-sm">
          {name}
        </p>
        <div className="flex items-center gap-2">
          <p className="text-xs text-text-muted">
            {isLoading ? (
              <AiOutlineLoading className="size-3 animate-spin" />
            ) : (
              formatDuration(audioDetails!.duration)
            )}
          </p>
          {size != null && (
            <p className="text-xs text-text-muted">{normalizeFileSize(size)}</p>
          )}
        </div>
      </div>

      <div className="flex w-full gap-2 xs:gap-4">
        <button
          className="text-text-primary bg-surface-secondary rounded-full p-2 
          hover:bg-interactive-secondary-hover self-start"
          onClick={onClick}
        >
          {isLoading && <AiOutlineLoading className="size-4 animate-spin" />}
          {isPaused && <Play className="size-4" />}
          {isPlaying && <IoPauseOutline className="size-4" />}
        </button>

        <div className="flex items-center grow min-w-0 gap-2">
          <div
            ref={containerRef}
            onPointerDown={onPointerDown}
            className="w-full relative bg-teal-100 rounded-full h-1 cursor-pointer touch-pan-y"
          >
            <div className="absolute inset-0 h-1 rounded-full overflow-clip">
              <div
                ref={lineRef}
                className="origin-left h-1 w-full bg-teal-400"
                style={{ scale: "0 1" }}
              />
            </div>
            <div
              ref={circleRef}
              className="absolute left-0 top-1/2 -translate-y-1/2 size-3.5 rounded-full bg-teal-500"
            />
          </div>

          <p className="text-xs text-text-primary font-medium w-16 text-right">
            {isLoading ? (
              <AiOutlineLoading className="size-3 animate-spin" />
            ) : (
              formatDuration(currentTime)
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Audio;
