import { createMedia, uploadMedia } from "@/api/media";
import useDebouncedCallback from "@/hooks/useDebouncedCallback";
import { useModalStore } from "@/lib/store/modalStore";
import { useToastStore } from "@/lib/store/toastStore";
import GetBot from "@/lib/types/app.types";
import { canvasToFile } from "@/lib/utils/canvas";
import { getBase64 } from "@/lib/utils/file";
import {
  InvalidFileCode,
  InvalidFileError,
  validateFile,
} from "@/lib/utils/fileValidation";
import { generateUploadFormData } from "@/lib/utils/upload";
import { X } from "lucide-react";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import CroppedImage from "./CroppedImage";

interface Props {
  onSetPicture: (args: { media: GetBot.Media }) => void;
  file: File | null;
}

const ImageCrop = ({ file, onSetPicture }: Props) => {
  const [isUploading, setIsUploading] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onCloseModal = useModalStore((state) => state.onClose);

  const toastError = useToastStore((state) => state.error);

  const controller = useRef(new AbortController());

  function onCancel() {
    controller.current.abort();
    controller.current = new AbortController();
  }

  async function checkFile(file: File) {
    try {
      await validateFile(file, { maxSize: 4 });
      return true;
    } catch (error) {
      const err = error as InvalidFileError;
      if (err.code === InvalidFileCode.MAX_SIZE) {
        toastError({ message: "File size should be less than 4mb" });
      }
      if (err.code === InvalidFileCode.FILE_TYPE) {
        toastError({ message: err.message });
      }

      return false;
    }
  }

  async function onUpload() {
    if (file == null) return;
    setIsUploading(true);

    try {
      const croppedFile = await canvasToFile(
        canvasRef.current as HTMLCanvasElement
      );

      const isValidFile = await checkFile(file);
      if (!isValidFile) return;

      const media = await createMedia({
        extension: croppedFile.name.split(".").at(-1) as string,
        type: croppedFile.type,
        signal: controller.current.signal,
        size: croppedFile.size,
        name: file.name,
      });
      const { fields, url } = media.upload_signature;
      const formData = generateUploadFormData(fields, croppedFile);
      await uploadMedia({ url, formData, signal: controller.current.signal });
      onSetPicture({ media });
      onCloseModal();
    } catch (error: any) {
      if (/(cancel|abort)/i.test(error.message as string)) return;
      toastError({ message: error.response?.data?.message ?? error.message });
    } finally {
      setIsUploading(false);
    }
  }

  const [image, setImage] = useState<null | HTMLImageElement>(null);

  function getImage(img: HTMLImageElement) {
    if (containerRef.current === null) return;

    const { clientWidth, clientHeight } = containerRef.current;

    const aspectRatio = img.naturalWidth / img.naturalHeight;

    const width = Math.min(clientWidth, 700);
    const height = Math.min(clientHeight, 500);

    const size = Math.min(width, height);

    img.width = size;
    img.height = size / aspectRatio;

    // Rerender component
    setImage(img.cloneNode(true) as HTMLImageElement);
  }

  async function loadImage() {
    const img = new window.Image();
    img.src = await getBase64(file as File);

    if (img.complete) getImage(img);
    else img.onload = () => getImage(img);
  }

  useEffect(() => {
    canvasRef.current = document.createElement("canvas");
    loadImage();

    return () => {
      canvasRef.current = null;
    };
  }, []);

  const onResize = useDebouncedCallback(
    () => {
      if (image) {
        getImage(image);
      }
    },
    100,
    [image]
  );

  useEffect(() => {
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, [image]);

  function onClickContainer(e: MouseEvent) {
    if (e.target === e.currentTarget) {
      onCloseModal();
    }
  }

  return (
    <div
      onClick={onClickContainer}
      className="grid w-screen h-screen place-items-center p-2 overflow-y-auto"
    >
      <button
        onClick={onCloseModal}
        className="p-2 rounded-full bg-black/80 absolute right-3 top-3 text-gray-100
        z-50 duration-200 hover:bg-black/50"
      >
        <X className="size-6" />
      </button>
      <div className="flex flex-col gap-6 w-full min-w-0 h-full rounded-lg p-2">
        <div
          ref={containerRef}
          className="w-full grow min-h-0 min-w-0 grid place-items-center rounded-md"
        >
          {image !== null ? (
            <CroppedImage image={image} ref={canvasRef} />
          ) : null}
        </div>

        <div
          className="flex items-center w-full justify-end gap-2"
          style={{ visibility: image ? "visible" : "hidden" }}
        >
          <button
            className="flex items-center gap-2 cursor-pointer rounded-full px-8 py-2 
                text-sm duration-200 text-white bg-green-400 hover:bg-green-500 active:opacity-70"
            onClick={onUpload}
            disabled={isUploading}
          >
            <span>Upload</span>
            {isUploading ? (
              <AiOutlineLoading className="animate-spin size-4" />
            ) : null}
          </button>
          {isUploading ? (
            <button
              onClick={onCancel}
              className="cursor-pointer rounded-full px-8 py-2 text-sm duration-200
                  text-white border-red-500 bg-red-500 hover:bg-red-600 active:opacity-70"
            >
              Cancel
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ImageCrop;
