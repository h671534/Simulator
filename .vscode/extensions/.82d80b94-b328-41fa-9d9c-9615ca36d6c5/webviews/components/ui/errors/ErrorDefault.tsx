import { ApiError } from "@/lib/error/ApiError";
import { IoMdClose } from "react-icons/io";
import { MdOutlineErrorOutline } from "react-icons/md";

interface Props {
  error: ApiError;
  handleClose: () => void;
}

function ErrorDefault({ error, handleClose }: Props) {
  return (
    <div className="relative flex flex-col items-center gap-3 rounded-xl bg-white shadow-md p-6">
      <IoMdClose
        className="absolute right-3 top-3 size-5 cursor-pointer text-gray-900 duration-200 hover:text-gray-800"
        onClick={handleClose}
      />
      <div
        className="p-2 rounded-full text-gray-100 bg-red-500"
        style={{
          boxShadow:
            "0 0 0 5px rgb(239 68 68 / 0.3), 0 0 0 10px rgb(239 68 68 / 0.1)",
        }}
      >
        <MdOutlineErrorOutline className="size-7" />
      </div>

      <div className="text-center mt-4">
        <p className="w-[250px] text-sm text-gray-700">{error.message}</p>
        <p className="text-sm text-gray-700">Please, refresh the tab</p>
      </div>
    </div>
  );
}

export default ErrorDefault;
