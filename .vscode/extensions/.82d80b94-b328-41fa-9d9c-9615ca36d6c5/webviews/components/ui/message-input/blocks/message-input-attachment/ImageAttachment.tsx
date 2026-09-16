import ViewableImage from "@/components/ui/ViewableImage";
import GetBot from "@/lib/types/app.types";
import { Text, X } from "lucide-react";
import { GoQuestion } from "react-icons/go";

interface Props {
  media: GetBot.Media;
  onClear(): void;
  onMessage(prompt: string): void;
}

function ImageAttachment({ media, onClear, onMessage }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex gap-2 items-start">
        <div className="group relative bg-surface-secondary rounded">
          <ViewableImage
            className="object-contain rounded cursor-pointer"
            src={media.url}
            width={80}
            height={64}
          />
          <button
            className="absolute -top-1 -right-1 p-0.5 rounded-full bg-status-error text-gray-50 duration-200 cursor-pointer"
            onClick={onClear}
          >
            <X className="size-3" />
          </button>
        </div>
        <div className="flex flex-col gap-1">
          <button
            onClick={() => onMessage("Extract text from image")}
            className="flex items-center gap-2 rounded-lg text-text-primary cursor-pointer 
        text-xs font-medium py-1.5 px-3 select-none hover:bg-interactive-secondary-hover"
          >
            <Text className="size-4" /> <span>Extract Text</span>
          </button>
          <button
            onClick={() => onMessage("Explain this image")}
            className="flex items-center gap-2 rounded-lg text-text-primary cursor-pointer 
        text-xs font-medium py-1.5 px-3 select-none hover:bg-interactive-secondary-hover"
          >
            <GoQuestion className="size-4" /> <span>Explain this image</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ImageAttachment;
