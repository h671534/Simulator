import { useTheme } from "@/core/context/ThemeContext";
import { attachmentLabelMap } from "@/lib/constants";
import cn from "@/lib/utils/clsx";
import { DocType } from "@/lib/utils/fileValidation";
import { Tooltip } from "antd";
import { ReactNode } from "react";
import { CgSoftwareDownload } from "react-icons/cg";
import { IoEyeOutline } from "react-icons/io5";

interface Props {
  icon: ReactNode;
  name: string;
  url: string;
  type: DocType;
  onDownload(): void;
}

function DocumentAttachment({ icon, name, url, type, onDownload }: Props) {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col gap-2 mb-2">
      <div
        className={cn(
          "group p-2 rounded-lg flex gap-4 w-max max-w-[min(300px,100%)] border border-transparent hover:border-muted",
          theme === "dark" ? "bg-brand-secondary" : "bg-white"
        )}
      >
        {icon}
        <div className="flex flex-col gap-1 truncate w-full">
          <div className="flex items-center justify-between gap-4 w-full">
            <p className="font-medium text-gray-800 text-xs truncate">{name}</p>
            <div className="flex duration-100 opacity-0 group-hover:opacity-100 items-center gap-1">
              <Tooltip title="View attachment">
                <a
                  href={url}
                  target="_blank"
                  aria-label="View message's attachment"
                  className="text-xs text-gray-500 duration-200 hover:text-gray-700 cursor-pointer"
                >
                  <IoEyeOutline className="size-4" />
                </a>
              </Tooltip>
              <Tooltip title="Download attachment">
                <button
                  onClick={onDownload}
                  className="text-xs text-blue-400 duration-200 hover:text-blue-600"
                >
                  <CgSoftwareDownload className="size-4" />
                </button>
              </Tooltip>
            </div>
          </div>
          <p className="text-[10px] text-gray-600">
            {attachmentLabelMap[type] ?? "Document"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default DocumentAttachment;
