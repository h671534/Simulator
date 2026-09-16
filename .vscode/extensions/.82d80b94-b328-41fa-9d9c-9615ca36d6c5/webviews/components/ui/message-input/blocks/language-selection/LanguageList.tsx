import Input from "@/components/ui/Input";
import { supportedLanguages } from "@/core/data/aiSupportedLanguages";
import cn from "@/lib/utils/clsx";
import { CheckCheck } from "lucide-react";
import { useMemo, useState } from "react";

interface Props {
  value: string;
  onChange(value: string): void;
}

function LanguageList({ value, onChange }: Props) {
  const [search, setSearch] = useState("");

  const filteredLanguages = useMemo(() => {
    return supportedLanguages.filter((lang) =>
      lang.value.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="flex flex-col max-h-72 overflow-y-auto thin-scrollbar">
      <div className="flex flex-col gap-2 sticky top-0 p-2 pb-0 bg-surface-elevated">
        <p className="text-text-primary font-medium text-sm">Languages</p>

        <Input
          type="text"
          placeholder="Search language"
          className="w-full text-sm px-2 py-1.5"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="p-2 w-full">
        {filteredLanguages.length > 0 ? (
          <ul className="flex flex-col gap-1">
            {filteredLanguages.map((lang) => {
              const selected = lang.value === value;

              return (
                <li key={lang.value}>
                  <button
                    onClick={() => onChange(lang.value)}
                    className={cn(
                      "flex items-center gap-2 w-full text-sm text-left px-2 py-1 rounded",
                      "hover:bg-interactive-secondary-hover active:opacity-90 truncate",
                      selected && "bg-interactive-secondary-active"
                    )}
                  >
                    {lang.value}

                    {selected && (
                      <CheckCheck className="size-4 ml-auto shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-feedback-error text-sm">No languages found</p>
        )}
      </div>
    </div>
  );
}

export default LanguageList;
