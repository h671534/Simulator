import {
  generateUploadFormData,
  getSignedSignature,
  uploadImageAWS,
} from "@/api/images";
import { ImageCropModalData, useModalStore } from "@/store/modalStore";
import { useToastStore } from "@/store/toastStore";
import { getBase64 } from "@/utils/base64";
import cn from "@/utils/clsx";
import { isGreaterThan4MB } from "@/utils/fileValidation";
import { motion } from "framer-motion";
import { memo, useEffect, useRef, useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import CroppedImage from "./CroppedImage";

const ImageCrop = ({
  file,
  onSetPicture,
  cropFeature,
  enabledAllAnchors,
}: ImageCropModalData) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onCloseModal = useModalStore((state) => state.onClose);

  const toastError = useToastStore((state) => state.error);

  const controller = useRef(new AbortController());

  function onCancelClick() {
    controller.current.abort();
    controller.current = new AbortController();
  }

  function canvasToFile(canvas: HTMLCanvasElement): Promise<File> {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) return reject("Invalid Blob");
        resolve(
          new File([blob], `${Date.now().toString()}.png`, {
            type: "image/png",
          })
        );
      }, "image/png");
    });
  }

  const onSubmit = async () => {
    if (file == null) return;
    setIsUpdating(true);

    try {
      const croppedFile = await canvasToFile(
        canvasRef.current as HTMLCanvasElement
      );

      if (isGreaterThan4MB(croppedFile.size)) {
        toastError({ message: "Picture size must be less than 4mb" });
        return setIsUpdating(false);
      }

      const { fields, url } = await getSignedSignature({
        extension: croppedFile.name.split(".").at(-1) as string,
        type: croppedFile.type,
        signal: controller.current.signal,
      });
      const formData = generateUploadFormData(fields, croppedFile);
      await uploadImageAWS(url, formData, controller.current.signal);
      onSetPicture({ fields, file: croppedFile, url });
      onCloseModal();
    } catch (error: any) {
      if (/(cancel|abort)/i.test(error.message as string)) return;
      toastError({ message: error.response?.data?.message ?? error.message });
    } finally {
      setIsUpdating(false);
    }
  };

  const [image, setImage] = useState<null | HTMLImageElement>(null);

  function getImage(img: HTMLImageElement) {
    if (containerRef.current == null) return;

    const containerSize = containerRef.current.clientWidth;

    const margin = 40;
    const [imageWidth, imageHeight] = [
      containerSize - margin,
      containerSize - margin,
    ];

    const aspectRatio = img.naturalWidth / img.naturalHeight;

    img.width = aspectRatio < 1 ? imageWidth * aspectRatio : imageWidth;
    img.height = aspectRatio > 1 ? imageHeight / aspectRatio : imageHeight;

    setImage(img);
  }

  async function loadImage() {
    const img = new window.Image();
    img.src = await getBase64(file as File);

    if (img.complete) getImage(img);
    else img.onload = () => getImage(img);
  }

  useEffect(() => {
    loadImage();
    canvasRef.current = document.createElement("canvas");
    return () => {
      canvasRef.current = null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "max-h-[85vh] h-max w-[min(300px,98vw)] sm:w-[400px] lg:w-[450px]",
        "bg-tertiary p-2 mx-auto overflow-y-auto rounded-lg transition-opacity duration-500",
        "scrollbar scrollbar-w-1 scrollbar-bordered-2",
        "scrollbar-track-transparent scrollbar-track-rounded-full",
        "scrollbar-thumb-primary scrollbar-thumb-rounded-full"
      )}
    >
      <div className="w-full h-full">
        {image !== null ? (
          <div className="flex flex-col items-center h-full gap-5">
            <CroppedImage image={image} ref={canvasRef} />
            <div className="flex items-center w-full justify-end gap-1">
              <button
                className={cn(
                  "flex items-center justify-center gap-2 cursor-pointer rounded-md",
                  "px-4 py-2 text-sm duration-200",
                  "text-white border-green-500 bg-green-400 hover:bg-green-500",
                  "active:scale-[0.99]",
                  isUpdating &&
                    "animate-bg-slide bg-gradient-to-r from-green-500 from-10%",
                  "via-green-700 via-50% to-green-500 to-200% bg-[length:200%_200%]"
                )}
                onClick={onSubmit}
                disabled={isUpdating}
              >
                <span>Upload</span>
                {isUpdating ? (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <AiOutlineLoading3Quarters className="animate-spin w-4 h-4" />
                  </motion.span>
                ) : null}
              </button>
              {isUpdating ? (
                <button
                  onClick={onCancelClick}
                  className={cn(
                    "cursor-pointer rounded-md px-4 py-2 text-sm duration-200",
                    "text-white border-red-500 bg-red-500 hover:bg-red-600",
                    "active:scale-[0.99]"
                  )}
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default memo(ImageCrop);
