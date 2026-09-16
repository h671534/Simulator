import { MouseEvent } from "react";
import { BsPinAngle, BsPinAngleFill } from "react-icons/bs";
import { LangType } from "../../../data/aiSupportedLanguages";
import clsx from "../../../utils/clsx";

interface LangProps {
  lang: LangType;
  onPinned(lang: LangType): void;
  onSubmit(value: string): void;
}

function PromptItemLanguage({ onSubmit, lang, onPinned }: LangProps) {
  function onClickPin(e: MouseEvent) {
    e.stopPropagation();
    onPinned(lang);
  }

  return (
    <li
      onClick={() => onSubmit(lang.value)}
      className={clsx(
        "flex items-center gap-1 justify-between cursor-pointer p-1",
        "duration-100 rounded text-secondary hover:bg-hover"
      )}
    >
      <p>{lang.value}</p>
      <button
        onClick={onClickPin}
        className="p-1 rounded cursor-pointer duration-200 hover:bg-hover"
      >
        {lang.pinned ? (
          <BsPinAngleFill className="w-4 h-4" />
        ) : (
          <BsPinAngle className="w-4 h-4" />
        )}
      </button>
    </li>
  );
}

export default PromptItemLanguage;
