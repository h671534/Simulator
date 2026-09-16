import { useModalStore } from "@/lib/store/modalStore";
import { useToastStore } from "@/lib/store/toastStore";
import { UploadSignatureWithFile } from "@/lib/types";
import {
  imageTypes,
  imgFileExtensions,
  InvalidFileError,
  validateFile,
} from "@/lib/utils/fileValidation";
import { Download } from "lucide-react";
import { forwardRef, memo, useState } from "react";
import { Button } from "../ui/button";
import UploadDropZone from "../ui/upload-drop-zone";

interface Props {
  onChangeImage: (image: UploadSignatureWithFile | null) => void;
}

function ProfileImageInput({ onChangeImage }: Props) {
  const [image, setImage] = useState<UploadSignatureWithFile | null>(null);
  const onModalOpen = useModalStore((state) => state.onOpen);

  const toastError = useToastStore((state) => state.error);

  function onFiles(fileList: FileList) {
    const file = Array.from(fileList || []).at(-1);
    if (!file) return;

    try {
      validateFile(file, {
        accepts: imageTypes,
        maxSize: 4,
      });
    } catch (error) {
      const err = error as InvalidFileError;
      toastError({ message: err.message });
      return;
    }

    openModal(file);
  }

  function openModal(file: File) {
    onModalOpen({
      type: "imageCropModal",
      file,
      onSetPicture({ media }) {
        const { fields, url } = media.upload_signature;
        onChangeImage({ file, fields, url });
        setImage({ file, fields, url });
      },
    });
  }

  function onDeleteImage() {
    onChangeImage(null);
    setImage(null);
  }

  const imageUrl = image?.url + "/" + image?.fields.key;

  return image ? (
    <div className="flex min-h-0 w-full flex-1 flex-col gap-2">
      <img
        className="mx-auto h-36 rounded-full object-contain drop-shadow-md"
        src={imageUrl}
        alt={image?.file.name}
      />
      <Button
        className="w-max"
        variant="outline"
        onClick={onDeleteImage}
        type="button"
      >
        Cancel
      </Button>
    </div>
  ) : (
    <UploadDropZone
      onFiles={onFiles}
      accepts={Object.values(imgFileExtensions).flat().join(", ")}
      className="text-text-muted bg-surface-tertiary "
    >
      <p>Upload profile image</p>
      <p>max 4Mb.</p>
      <Download />
    </UploadDropZone>
  );
}

export default memo(forwardRef(ProfileImageInput));
