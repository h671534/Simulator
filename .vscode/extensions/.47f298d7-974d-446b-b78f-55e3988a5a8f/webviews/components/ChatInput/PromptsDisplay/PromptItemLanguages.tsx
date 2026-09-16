import { Input } from "antd";
import { ChangeEvent, useState } from "react";
import { IoLanguage } from "react-icons/io5";
import {
  LangType,
  LanguageManager,
  supportedLanguages,
} from "../../../data/aiSupportedLanguages";
import clsx from "../../../utils/clsx";
import PromptItemLanguage from "./PromptItemLanguage";

interface Props {
  onClickItem(item: { value: string }): void;
}

function PromptItemLanguages({ onClickItem }: Props) {
  const [languages, setLanguages] = useState(() => {
    const langs = getPinnedLangsRemoved();
    const pinnedLanguages = LanguageManager.getPinned();
    return [...pinnedLanguages, ...langs];
  });

  const [inputValue, setInputValue] = useState("");

  function getPinnedLangsRemoved() {
    const pinnedLanguages = LanguageManager.getPinned();
    return supportedLanguages.filter(
      (lang) =>
        !pinnedLanguages.some((pinnedLang) => pinnedLang.value === lang.value)
    );
  }

  function onChange(e: ChangeEvent<HTMLInputElement>) {
    const pinnedLanguages = LanguageManager.getPinned();
    const value = e.target.value;
    setInputValue(value);
    const filterFrom = [...pinnedLanguages, ...getPinnedLangsRemoved()];
    filterLanguages(value, filterFrom as any);
  }

  function filterLanguages(value: string, langs: LangType[]) {
    const regex = new RegExp(value, "i");
    setLanguages(langs.filter((lang) => regex.test(lang.value)));
  }

  function localCompare(a: LangType, b: LangType) {
    return a.value.localeCompare(b.value);
  }

  async function onPinned(lang: LangType) {
    const pinned = LanguageManager.getPinned();

    const pinnedLanguages = lang.pinned
      ? pinned.filter((lan) => lan.value !== lang.value)
      : [...pinned, { ...lang, pinned: true }].sort(localCompare as any);

    LanguageManager.setPinned(lang.value);

    const updatedLanguages = [...pinnedLanguages, ...getPinnedLangsRemoved()];

    setLanguages(updatedLanguages as any);

    if (inputValue) filterLanguages(inputValue, updatedLanguages as any);
  }

  function onSubmit(value: string) {
    onClickItem({ value });
    setInputValue("");
  }

  return (
    <div className="w-full flex-1 min-h-0 flex flex-col gap-2">
      <Input
        size="small"
        value={inputValue}
        onChange={onChange}
        type="text"
        className="w-full"
        placeholder="Search language .."
        prefix={<IoLanguage className="text-secondary w-3 h-3" />}
        onPressEnter={() =>
          languages.length > 0 && onSubmit(languages[0].value)
        }
        {...(languages.length <= 0 ? { status: "error" } : {})}
        allowClear
      />
      <ul
        className={clsx(
          "flex-1 flex flex-col overflow-y-auto pr-1 scrollbar scrollbar-w-1",
          "scrollbar-track-transparent scrollbar-track-rounded-full",
          "scrollbar-thumb-gray-700 scrollbar-thumb-rounded-full"
        )}
      >
        {languages.length > 0 ? (
          languages.map((lang) => (
            <PromptItemLanguage
              lang={lang}
              key={lang.value}
              onSubmit={onSubmit}
              onPinned={onPinned}
            />
          ))
        ) : (
          <li className="p-1">
            <span className="text-secondary font-semibold">
              No language found
            </span>
          </li>
        )}
      </ul>
    </div>
  );
}

export default PromptItemLanguages;
