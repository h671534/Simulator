import { TComposeFile } from "@/features/chat/types";

interface Props {
  searchedFiles: TComposeFile[];
  onSelect: (file: TComposeFile) => void;
}

function SearchedFiles({ searchedFiles, onSelect }: Props) {
  return (
    <div
      className="max-h-[300px] min-w-[200px] max-w-[300px] overflow-y-auto border border-border-primary
      bg-surface-secondary rounded-lg overflow-clip flex flex-col gap-2 p-2"
    >
      <p className="text-base text-text-primary font-medium">Type to search</p>
      {searchedFiles.length > 0 ? (
        <ul className="w-full">
          {searchedFiles.map((file) => (
            <li
              key={file.path}
              onClick={() => onSelect(file)}
              className="flex flex-col gap-1 p-2 cursor-pointer rounded-md hover:bg-interactive-secondary-hover"
            >
              <p className="text-sm text-text-primary truncate">{file.name}</p>
              <p
                className="text-xs text-text-muted"
                style={{
                  wordBreak: "break-all",
                }}
              >
                {file.path}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-text-muted">No files found</p>
      )}
    </div>
  );
}

export default SearchedFiles;
