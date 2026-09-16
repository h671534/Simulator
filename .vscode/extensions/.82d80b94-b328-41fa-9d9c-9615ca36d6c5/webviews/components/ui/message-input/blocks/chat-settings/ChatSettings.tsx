import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useTheme } from "@/core/context/ThemeContext";
import cn from "@/lib/utils/clsx";
import { Switch, Tooltip } from "antd";
import { ChevronDown } from "lucide-react";
import { useCallback, useState } from "react";
import DefaultModelSelection from "../default-model-selection/DefaultModelSelection";
import LanguageSelection from "../language-selection/LanguageSelection";
import ToggleActiveEditor from "../toggle-active-editor/ToggleActiveEditor";

function ChatSettings() {
  const [open, setOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  const isDark = theme === "dark";

  const handleToggleDarkMode = useCallback(
    (checked: boolean) => {
      const nextTheme = checked ? "dark" : "light";
      // ThemeContext automatically handles DOM updates via useEffect
      setTheme(nextTheme);
    },
    [setTheme]
  );

  return (
    <Popover>
      <Tooltip
        open={open}
        trigger="click"
        placement="bottom"
        onOpenChange={setOpen}
        title="Chat settings"
      >
        <PopoverTrigger
          className="shrink-0 rounded-md text-text-primary flex items-center justify-center gap-1 p-1 
          px-2 cursor-pointer border border-border-primary outline-none hover:bg-interactive-secondary-hover"
        >
          <span className="block text-[11px] font-semibold truncate">
            Settings
          </span>
          <ChevronDown
            className={cn(
              "size-3 duration-200",
              open ? "rotate-180" : "rotate-0"
            )}
          />
        </PopoverTrigger>
      </Tooltip>

      <PopoverContent
        className="flex flex-col gap-2 w-52 p-2.5"
        side="top"
        align="start"
      >
        <p className="text-base font-semibold text-text-primary">
          Chat controls
        </p>

        <div className="flex flex-col gap-3">
          <ToggleActiveEditor />
          <div className="flex items-center justify-between flex-wrap gap-2">
            <p className="text-text-primary font-medium text-sm">Dark Mode</p>
            <Switch checked={isDark} onChange={handleToggleDarkMode} />
          </div>
          <DefaultModelSelection />
          <LanguageSelection />
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default ChatSettings;
