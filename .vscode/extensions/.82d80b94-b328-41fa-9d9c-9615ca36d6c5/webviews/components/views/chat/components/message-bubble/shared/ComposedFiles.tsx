import GetBot from "@/lib/types/app.types";
import { getRandomId } from "@/lib/utils/getRandomId";
import sendMessageToVsCode from "@/lib/utils/sendMessageToVsCode";

interface Props {
  meta: GetBot.MessageMeta | null;
}

function ComposedFiles({ meta }: Props) {
  if (!meta || !meta.vscode?.composedFiles) return null;

  function handleClick(path: string) {
    sendMessageToVsCode({
      type: "openTextEditor",
      id: getRandomId(),
      args: [{ path }],
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      {meta.vscode.composedFiles.map((file) => (
        <span
          key={file.path}
          className="relative text-xs text-text-primary font-medium bg-surface-primary py-0.5 px-1  rounded
        hover:bg-interactive-secondary-hover select-none cursor-pointer border border-border-primary"
          onClick={() => handleClick(file.path)}
        >
          <span>@{file.name}</span>
        </span>
      ))}
    </div>
  );
}

export default ComposedFiles;
