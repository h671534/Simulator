import { ApiError, ErrorCode } from "@/lib/error/ApiError";
import { useMemo } from "react";
import DefaultError from "./DefaultError";
import InsufficientCreditsError from "./InsufficientCreditsError";
import OfflineError from "./offline-error";

interface Props {
  error: ApiError;
}

function MessageError({ error }: Props) {
  const content = useMemo(() => {
    if (error.code === ErrorCode.InsufficientCredits) {
      return <InsufficientCreditsError />;
    }

    if (error.message.toLowerCase().includes("failed to fetch")) {
      return <OfflineError />;
    }

    return <DefaultError error={error} />;
  }, [error.code]);

  return (
    <div className="flex flex-col gap-2 bg-neutral-100 dark:bg-surface-elevated text-text-primary rounded-xl w-full p-3">
      {content}
    </div>
  );
}

export default MessageError;
