import ViewableImage from "@/components/ui/ViewableImage";
import GetBot from "@/lib/types/app.types";
import { RiDoubleQuotesR } from "react-icons/ri";

interface Props {
  media: GetBot.Media;
  onQuote(): void;
}

function ImageAttachment({ media, onQuote }: Props) {
  return (
    <div className="relative group max-w-full mb-2 cursor-pointer">
      <ViewableImage
        src={media.url}
        width={120}
        height={120}
        className="object-contain rounded-lg shadow"
      />

      <button
        onClick={onQuote}
        className="absolute bottom-0 right-0 bg-white border border-border rounded-md p-1
                opacity-0 group-hover:opacity-100"
      >
        <RiDoubleQuotesR className="size-4" />
      </button>
    </div>
  );
}

export default ImageAttachment;
