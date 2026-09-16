import { ApiError } from "@/api/apiError";
import cn from "@/utils/clsx";
import { PiSealWarningBold } from "react-icons/pi";
import ClosePopUp from "./ClosePopUp";

interface Props {
  error: ApiError;
  handleClose: () => void;
}

function ErrorDefault({ error, handleClose }: Props) {
  return (
    <div
      className={cn(
        "animate-translatey flex flex-col items-center gap-2 rounded-md bg-white backdrop-blur-md p-3 shadow-md sm:p-4",
        "shadow-[rgba(99,99,99,0.2)_0px_2px_8px_0px]"
      )}
    >
      <ClosePopUp handleClose={handleClose} />
      <h3 className="inline-flex items-center gap-1 text-lg font-semibold text-black">
        <span>Oops !</span>
        <PiSealWarningBold className="h-5 w-5" />
      </h3>
      <div className="text-center">
        <p className="w-[250px] text-sm text-gray-700">{error.message}</p>
      </div>
    </div>
  );
}

export default ErrorDefault;
