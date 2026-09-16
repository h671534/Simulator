import { WifiOff } from "lucide-react";

function OfflineError() {
  return (
    <div className="flex items-center gap-2">
      <WifiOff className="size-3.5 @xl/main:size-4 shrink-0" />
      <p className="text-md @xl/main:text-base">
        Unable to connect. Please check your network and try again.
      </p>
    </div>
  );
}

export default OfflineError;
