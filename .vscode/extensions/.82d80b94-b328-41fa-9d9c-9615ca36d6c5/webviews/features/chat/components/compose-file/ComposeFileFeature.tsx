import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { useMessageInputStore } from "@/lib/store/messageInputStore";
import { getRandomId } from "@/lib/utils/getRandomId";
import sendMessageToVsCode from "@/lib/utils/sendMessageToVsCode";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { TComposeFile } from "../../types";
import SearchedFiles from "./searched-files/SearchedFiles";

const FILE_NAME_REGEX = /[\w\.\-\+]+/;

function ComposeFileFeature() {
  const [isOpen, setIsOpen] = useState(false);

  const composedFiles = useChatSettings((state) => state.composedFiles);
  const setComposedFiles = useChatSettings((state) => state.setComposedFiles);

  const [searchedFiles, setSearchedFiles] = useState<TComposeFile[]>([]);

  const input = useMessageInputStore((state) => state.input);
  const setInput = useMessageInputStore((state) => state.onChange);

  async function searchFiles() {
    const search = input.substring(input.lastIndexOf("@") + 1);

    if (!search) return;

    const result = await sendMessageToVsCode<{
      error?: string;
      files: TComposeFile[];
    }>({
      type: "findFiles",
      id: getRandomId(),
      args: [{ search }],
    });

    if (!result.data.files) return;

    setSearchedFiles(result.data.files);
  }

  function onSelect(file: TComposeFile) {
    if (composedFiles.some((f) => f.name === file.name)) return;

    setComposedFiles([...composedFiles, file]);
    setIsOpen(false);

    const atIndex = input.lastIndexOf("@");

    const lengthAfterAt =
      input.substring(atIndex).match(FILE_NAME_REGEX)?.[0].length || 0;

    // Remove the @ and the file name, (e.g "@Component" -> "") from the input
    const newInput =
      input.substring(0, atIndex) +
      input.substring(atIndex + lengthAfterAt + 1);

    setInput(newInput);
  }

  function handleRemove(file: TComposeFile) {
    setComposedFiles(composedFiles.filter((f) => f.name !== file.name));
  }

  function handleClick(file: TComposeFile) {
    sendMessageToVsCode({
      type: "openTextEditor",
      id: getRandomId(),
      args: [{ path: file.absolutePath }],
    });
  }

  useEffect(() => {
    const isLastCharAt = input.endsWith("@");

    if (isLastCharAt) {
      setIsOpen(true);
      return;
    }

    const lastChar = input.at(-1);

    if (isOpen && lastChar && FILE_NAME_REGEX.test(lastChar)) {
      searchFiles();
      return;
    }

    setIsOpen(false);
  }, [input]);

  return (
    <Fragment>
      {composedFiles.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {composedFiles.map((file) => (
            <span
              key={file.path}
              className="inline-flex items-center gap-1 relative text-xs text-text-primary font-medium bg-surface-primary py-0.5 px-1 
              rounded hover:bg-interactive-secondary-hover select-none group/item border border-border-primary"
              onClick={() => handleClick(file)}
            >
              <span>@{file.name}</span>
              <button
                className="text-text-error rounded-full"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(file);
                }}
              >
                <X className="size-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}
      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              id="compose-file-searched-files"
              className="fixed bottom-40 left-[10px] z-[500000]"
            >
              <SearchedFiles
                searchedFiles={searchedFiles}
                onSelect={onSelect}
              />
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </Fragment>
  );
}

export default ComposeFileFeature;
