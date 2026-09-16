import { Button } from "@/components/ui/button";
import { smoothTransition } from "@/lib/constants";
import { useModalStore } from "@/lib/store/modalStore";
import { canvasToFile } from "@/lib/utils/canvas";
import { getBase64 } from "@/lib/utils/file";
import { uploadMediaBulk } from "@/api/media";
import GetBot from "@/lib/types/app.types";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { Loader2 } from "lucide-react";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import CroppedImage from "../image-crop/CroppedImage";
import BulkImageUploadHeader from "./bulk-image-upload-header";
import ImageSlider from "./image-slider";
import { ProcessedImage } from "./types";

interface Props {
  files: File[];
  onUploadComplete: (media: GetBot.Media[]) => void;
  onClose?: () => void;
}

const loadingVariants: Variants = {
  visible: { opacity: 1, scale: 1 },
  hidden: { opacity: 0, scale: 0.8 },
  exit: { opacity: 0, scale: 0.8 },
};

function BulkImageUpload({ files, onUploadComplete, onClose }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [processedImages, setProcessedImages] = useState<ProcessedImage[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoadingImage, setIsLoadingImage] = useState(false);
  const [isCropping, setIsCropping] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controller = useRef(new AbortController());

  const onCloseModal = useModalStore((state) => state.onClose);

  // Initialize processed images
  useEffect(() => {
    const initialProcessedImages: ProcessedImage[] = files.map((file) => ({
      file,
      originalFile: file,
      cropped: false,
      imageElement: null,
    }));
    setProcessedImages(initialProcessedImages);
  }, [files]);

  // Load current image
  useEffect(() => {
    if (processedImages.length === 0 || currentIndex >= processedImages.length)
      return;

    const currentImage = processedImages[currentIndex];
    if (currentImage.imageElement) return;

    loadCurrentImage();
  }, [currentIndex, processedImages]);

  async function loadCurrentImage() {
    if (processedImages.length === 0 || currentIndex >= processedImages.length)
      return;

    setIsLoadingImage(true);
    const currentImage = processedImages[currentIndex];

    try {
      const img = new window.Image();
      img.src = await getBase64(currentImage.file);

      const onImageLoad = () => {
        if (containerRef.current) {
          const { clientWidth, clientHeight } = containerRef.current;
          const imageAspectRatio = img.naturalWidth / img.naturalHeight;

          const width = Math.min(clientWidth, 700);
          const height = Math.min(clientHeight, 500);
          const size = Math.min(width, height);

          img.width = imageAspectRatio > 1 ? size : size * imageAspectRatio;
          img.height = imageAspectRatio > 1 ? size / imageAspectRatio : size;

          setProcessedImages((prev) =>
            prev.map((item, index) =>
              index === currentIndex
                ? {
                    ...item,
                    imageElement: img.cloneNode(true) as HTMLImageElement,
                  }
                : item
            )
          );
        }
        setIsLoadingImage(false);
      };

      if (img.complete) {
        onImageLoad();
      } else {
        img.onload = onImageLoad;
      }
    } catch (error) {
      setIsLoadingImage(false);
      toast.error("Failed to load image");
    }
  }

  function onCancel() {
    controller.current.abort();
    controller.current = new AbortController();
  }

  function handleClose() {
    onCloseModal();
    onClose?.();
  }

  function onClickContainer(e: MouseEvent) {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  }

  async function handleCropComplete() {
    if (!canvasRef.current || currentIndex >= processedImages.length) return;

    setIsCropping(true);

    try {
      const current = processedImages[currentIndex];

      const croppedFile = await canvasToFile(canvasRef.current, {
        meta: {
          lastMofified: current.originalFile.lastModified,
          name: current.originalFile.name,
        },
      });

      setProcessedImages((prev) =>
        prev.map((item, index) =>
          index === currentIndex
            ? { ...item, file: croppedFile, cropped: true }
            : item
        )
      );

      // Move to next image if not the last one
      if (currentIndex < processedImages.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      }
    } catch (error) {
      toast.error("Failed to crop image");
    } finally {
      setIsCropping(false);
    }
  }

  async function handleBulkUpload() {
    setIsUploading(true);

    try {
      const filesToUpload = processedImages.map((img) => img.file);
      const result = await uploadMediaBulk(
        filesToUpload,
        controller.current.signal
      );

      onUploadComplete(result.files);
      toast.success(`Successfully uploaded ${result.files.length} images`);
      handleClose();
    } catch (error: any) {
      if (/(cancel|abort)/i.test(error.message as string)) return;
      toast.error(error.message || "Failed to upload images");
    } finally {
      setIsUploading(false);
    }
  }

  function goToPrevious() {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }

  function goToNext() {
    if (currentIndex < processedImages.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  }

  function goToImage(index: number) {
    setCurrentIndex(index);
  }

  const currentImage = processedImages[currentIndex];
  const allImagesCropped = processedImages.every((img) => img.cropped);
  const canGoBack = currentIndex > 0;
  const canGoForward = currentIndex < processedImages.length - 1;

  useEffect(() => {
    canvasRef.current = document.createElement("canvas");
    return () => {
      canvasRef.current = null;
    };
  }, []);

  return (
    <div
      onClick={onClickContainer}
      className="grid w-screen h-screen place-items-center p-4"
    >
      <div className="flex flex-col gap-4 w-full max-w-4xl h-full">
        {/* Header */}
        <BulkImageUploadHeader
          currentIndex={currentIndex}
          processedImages={processedImages}
          goToPrevious={goToPrevious}
          goToNext={goToNext}
          canGoBack={canGoBack}
          canGoForward={canGoForward}
          handleClose={handleClose}
        />

        {/* Main crop area */}
        <div
          ref={containerRef}
          className="flex-1 min-h-0 grid place-items-center bg-black/20 rounded-lg"
        >
          <AnimatePresence>
            {isLoadingImage ? (
              <motion.div
                variants={loadingVariants}
                transition={smoothTransition}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="aspect-square size-80 relative skeleton bg-gray-100/10 rounded-xl overflow-clip
            backdrop-blur-sm grid place-items-center"
              >
                <div className="absolute [--skeleton-position:absolute] [--skeleton-color:transparent] inset-0" />
                <Loader2 className="not-skeleton size-5 animate-spin text-white" />
              </motion.div>
            ) : currentImage?.imageElement ? (
              <CroppedImage image={currentImage.imageElement} ref={canvasRef} />
            ) : null}
          </AnimatePresence>
        </div>

        <ImageSlider
          images={processedImages}
          currentIndex={currentIndex}
          onImageClick={goToImage}
        />

        {/* Action buttons */}
        <div className="flex items-center justify-between">
          <div className="text-white text-sm">
            {processedImages.filter((img) => img.cropped).length} of{" "}
            {processedImages.length} images cropped
          </div>

          <div className="flex items-center gap-3">
            {currentImage && (
              <Button
                onClick={handleCropComplete}
                disabled={isUploading || isCropping}
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                {isCropping
                  ? "Cropping..."
                  : currentImage.cropped
                  ? "Re-crop Image"
                  : "Crop Image"}
              </Button>
            )}

            <Button
              onClick={handleBulkUpload}
              disabled={!allImagesCropped || isUploading}
              className="bg-green-500 hover:bg-green-600 text-white"
            >
              {isUploading ? (
                <>
                  <Loader2 className="size-4 animate-spin mr-2" />
                  Uploading...
                </>
              ) : (
                `Upload All (${processedImages.length})`
              )}
            </Button>

            {isUploading && (
              <Button onClick={onCancel} variant="destructive">
                Cancel
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BulkImageUpload;
