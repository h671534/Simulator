import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ProcessedImage } from "./types";

interface Props {
  currentIndex: number;
  processedImages: ProcessedImage[];
  canGoBack: boolean;
  canGoForward: boolean;
  goToPrevious: () => void;
  goToNext: () => void;
  handleClose: () => void;
}

function BulkImageUploadHeader({
  currentIndex,
  processedImages,
  goToPrevious,
  goToNext,
  canGoBack,
  canGoForward,
  handleClose,
}: Props) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-xl font-semibold text-white">
        Crop Images ({currentIndex + 1} of {processedImages.length})
      </h2>
      <div className="flex items-center gap-2">
        <button
          onClick={goToPrevious}
          disabled={!canGoBack}
          className="cursor-pointer bg-white/10 h-8 px-3 flex items-center gap-1 font-medium 
          border-white/20 text-white hover:bg-white/20 text-sm rounded-md duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="size-3.5 shrink-0" />
          Previous
        </button>
        <button
          onClick={goToNext}
          disabled={!canGoForward}
          className="cursor-pointer bg-white/10 h-8 px-3 flex items-center gap-1 font-medium 
          border-white/20 text-white hover:bg-white/20 text-sm rounded-md duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
          <ChevronRight className="size-3.5 shrink-0" />
        </button>
        <button
          onClick={handleClose}
          className="size-8 grid place-items-center rounded-full bg-white/10 border-white/20 !text-white hover:bg-white/20"
        >
          <X className="size-5" />
        </button>
      </div>
    </div>
  );
}

export default BulkImageUploadHeader;
