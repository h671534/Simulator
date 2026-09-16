import { useModalStore } from "@/lib/store/modalStore";
import ImageCrop from "./ImageCrop";

function ImageCropModal() {
  const data = useModalStore((state) => state.data);
  const isOpen = useModalStore((state) => state.isDialogOpen);

  const isModalOpen = isOpen && data?.type === "imageCropModal";

  if (!isModalOpen) return null;

  return <ImageCrop file={data.file} onSetPicture={data.onSetPicture} />;
}

export default ImageCropModal;
