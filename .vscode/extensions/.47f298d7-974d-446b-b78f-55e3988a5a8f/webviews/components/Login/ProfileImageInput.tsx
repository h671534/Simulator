import { useModalStore } from "@/store/modalStore";
import { useToastStore } from "@/store/toastStore";
import { DragEventHandler, forwardRef, memo, useState } from "react";
import { BsDownload } from "react-icons/bs";
import useValidFile from "../../hooks/useValidFile";
import { AWSImageReturnPayloadWithFile } from "../../types";
import clsx from "../../utils/clsx";
import DragDropBox from "./DragDropBox";

function ProfileImageInput(_: any, imageRef: any) {
  const [image, setImage] = useState("");
  const fileValidation = useValidFile({
    accepts: ["jpg", "jpeg", "png"],
  });

  const toastError = useToastStore((state) => state.error);

  const onModalOpen = useModalStore((state) => state.onOpen);

  const onSetPicture = (payload: AWSImageReturnPayloadWithFile) => {
    imageRef.current = payload;
    setImage(payload.url + "/" + payload.fields.key);
  };

  function checkValidity(file: File) {
    if (!fileValidation.isAccepting(file.type)) {
      toastError({ message: "Valid image types are jpeg,jpg and png" });
      return false;
    }

    return true;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = Array.from(e.target.files || []).at(-1);
    if (!file) return;

    if (!checkValidity(file)) return;

    openModal(file);
  };

  const handleDrop: DragEventHandler = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files.item(0);
    if (!file) return;

    if (!checkValidity(file)) return;

    openModal(file);
  };

  function openModal(file: File) {
    onModalOpen({
      type: "imageCropModal",
      file,
      onSetPicture,
    });
  }

  const onDeleteImage = () => {
    imageRef.current = null;
    setImage("");
  };

  return image ? (
    <div className="flex min-h-0 w-full flex-1 flex-col gap-2">
      <img
        className="mx-auto h-36 rounded-full object-contain drop-shadow-md"
        src={image}
        alt={imageRef.current.file.name}
      />
      <button
        className={clsx(
          "w-max cursor-pointer rounded-lg border border-red-700 px-3 py-2 text-sm",
          "text-red-700 duration-200 hover:bg-red-700 hover:text-white active:scale-95"
        )}
        onClick={onDeleteImage}
        type="button"
      >
        Cancel
      </button>
    </div>
  ) : (
    <>
      <DragDropBox
        accepts=".jpg, .jpeg, .png"
        containerClassname="h-36"
        handleChange={handleChange}
        handleDrop={handleDrop}
      >
        <div className="h-full flex flex-col items-center justify-center gap-2">
          <span className="text-sm text-gray-500 font-semibold">
            Upload Profile Image
          </span>
          <span className="text-xs text-gray-500 font-semibold">Max 1 mb</span>
          <span className="text-gray-400">
            <BsDownload className="h-6 w-6" />
          </span>
        </div>
      </DragDropBox>
    </>
  );
}

export default memo(forwardRef(ProfileImageInput));
