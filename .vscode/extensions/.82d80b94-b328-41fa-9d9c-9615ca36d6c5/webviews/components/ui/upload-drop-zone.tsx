import cn from "@/lib/utils/clsx";
import { Loader } from "lucide-react";
import { DragEvent, PropsWithChildren, useState } from "react";

interface Props {
  className?: string;
  accepts?: string;
  onFiles: (file: FileList) => void;
  uploading?: boolean;
  multiple?: boolean;
}

function UploadDropZone({
  onFiles,
  className,
  accepts,
  uploading,
  children,
  multiple,
}: PropsWithChildren<Props>) {
  const [isDragOver, setIsDragOver] = useState(false);

  function onDragOver(e: DragEvent) {
    e.preventDefault();
  }

  function onDragEnter() {
    setIsDragOver(true);
  }

  function onDragLeave() {
    setIsDragOver(false);
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (!files) return;
    onFiles(files);
  }

  function onClick() {
    const inputEl = document.createElement("input");
    inputEl.type = "file";
    inputEl.accept = accepts ?? "*";
    inputEl.multiple = multiple ?? false;
    inputEl.addEventListener(
      "change",
      (e) => {
        const el = e.target as HTMLInputElement;
        if (!el.files) return;
        onFiles(el.files);
      },
      { once: true }
    );
    inputEl.click();
  }

  return (
    <div
      onClick={onClick}
      onDragOver={onDragOver}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      data-is-drag-over={isDragOver}
      data-is-uploading={uploading}
      className={cn(
        "w-full min-h-40 border border-border-muted border-dashed rounded-xl cursor-pointer",
        "duration-100 hover:border-border-primary text-sm flex flex-col items-center justify-center gap-2",
        "text-text-muted data-[is-drag-over='true']:bg-interactive-secondary data-[is-drag-over='true']:border-border-primary",
        "data-[is-uploading='true']:opacity-50",
        className
      )}
    >
      {uploading ? (
        <>
          <p>Uploading</p>
          <Loader className="size-5 animate-spin" />
        </>
      ) : (
        children
      )}
    </div>
  );
}

export default UploadDropZone;
