import { LangType } from "@/core/data/aiSupportedLanguages";
import { BsPinAngle, BsPinAngleFill } from "react-icons/bs";

interface PromptItemLanguageProps {
  lang: LangType;
  onPinned(lang: LangType): void;
  onSubmit(value: string): void;
}

function PromptItemLanguage({
  onSubmit,
  lang,
  onPinned,
}: PromptItemLanguageProps) {
  function onClickPin(e: React.MouseEvent) {
    e.stopPropagation();
    onPinned(lang);
  }

  return (
    <li
      onClick={() => onSubmit(lang.value)}
      className="flex items-center gap-1 justify-between cursor-pointer p-1 rounded text-text-primary 
      hover:bg-interactive-secondary-hover"
    >
      <p>{lang.value}</p>
      <button
        onClick={onClickPin}
        className="p-1 rounded cursor-pointer hover:bg-surface-secondary"
      >
        {lang.pinned ? (
          <BsPinAngleFill className="size-4" />
        ) : (
          <BsPinAngle className="size-4" />
        )}
      </button>
    </li>
  );
}

export default PromptItemLanguage;
