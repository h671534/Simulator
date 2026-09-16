import { Button } from "@/components/ui/button";
import { useToastStore } from "@/lib/store/toastStore";
import GetBot from "@/lib/types/app.types";
import sendMessageToVsCode from "@/lib/utils/sendMessageToVsCode";
import { File, Pin } from "lucide-react";
import { useState } from "react";
import { AiOutlineLoading } from "react-icons/ai";

interface Props {
  meta: GetBot.MessageMeta | null;
}

function ReferencedFiles({ meta }: Props) {
  const [isLoading, setLoading] = useState(false);

  const toastError = useToastStore((state) => state.error);

  async function onFileDetailsClick(vscodeMeta: GetBot.MessageMeta["vscode"]) {
    if (!vscodeMeta) return;

    const file = vscodeMeta.file;

    if (!file) return;

    setLoading(true);
    try {
      const res = await sendMessageToVsCode({
        type: "openTextEditor",
        id: crypto.randomUUID(),
        args: [{ path: file.path, position: file.selection ?? null }],
      });
      const error = res.data.error;
      if (!error) return;
      toastError({ message: `No file found: ${file.name}` });
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }

  if (!meta) return null;
  if (!meta.vscode?.file) return null;

  return (
    <div className="flex items-start gap-2">
      <p className="flex items-center gap-2 truncate text-xs text-text-muted h-8 px-2">
        <File className="size-3.5" />
      </p>
      <div
        onClick={() => onFileDetailsClick(meta.vscode)}
        className="select-none"
      >
        <Button
          variant="ghost"
          size="sm"
          className="bg-surface-tertiary px-2 -ml-2"
        >
          {meta.vscode.file.name}
          <p className="text-text-muted duration-100">
            <Pin className="size-3 shrink-0 text-red-400 rotate-6 mb-0.5 inline-block" />{" "}
            {meta.vscode.file.selection.start.line + 1}-
            {meta.vscode.file.selection.end.line + 1}
          </p>
          {isLoading ? (
            <AiOutlineLoading className="text-text-muted size-3 animate-spin" />
          ) : null}
        </Button>
      </div>
    </div>
  );
}

export default ReferencedFiles;
