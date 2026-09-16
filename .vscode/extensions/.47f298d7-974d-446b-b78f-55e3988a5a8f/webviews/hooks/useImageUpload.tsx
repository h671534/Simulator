import { useToastStore } from "@/store/toastStore";
import { useEffect, useState } from "react";
import {
  generateUploadFormData,
  getSignedSignature,
  uploadImageAWS,
} from "../api/images";
import { useDashboardPageContext } from "../context/DashboardPageContext";
import useValidFile from "./useValidFile";

interface Props {
  enabled: boolean;
}

function useImageUpload({ enabled }: Props) {
  const [image, setImage] = useState("");
  const [isUploading, setUploading] = useState(false);

  const fileValidation = useValidFile({
    accepts: ["jpg", "jpeg", "png", "tiff", "bmp"],
  });

  const toastError = useToastStore((state) => state.error);

  const { dashboardPage, onPageChange } = useDashboardPageContext();

  function isChatPage() {
    return dashboardPage.page === "chatWithAI";
  }

  function onNavigate(page: "chatWithAI", payload: Record<string, any>) {
    onPageChange(page, payload);
  }

  async function uploadImage(file: File) {
    if (!fileValidation.isAccepting(file.type)) {
      return toastError({
        message: "Supported file types: jpg, jpeg, png, tiff, bmp",
      });
    }

    if (fileValidation.isGreaterThan4MB(file.size)) {
      toastError({ message: "Picture size must be less than 4mb" });
      return setUploading(false);
    }

    try {
      setUploading(true);
      const { fields, url } = await getSignedSignature({
        extension: file.name.split(".").at(-1) as string,
        type: file.type,
      });
      const formData = generateUploadFormData(fields, file);
      await uploadImageAWS(url, formData);
      const src = url + "/" + fields.key;
      setImage(src);
      setUploading(false);

      if (isChatPage()) {
        onNavigate("chatWithAI", { image: src });
      }
    } catch (err: any) {
      toastError({ message: err.message });
      setUploading(false);
    }
  }

  async function onDrop(e: DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer?.files.item(0);
    if (file == null) return;
    uploadImage(file);
  }

  function onDragOver(e: DragEvent) {
    e.preventDefault();
  }

  useEffect(() => {
    const payload = dashboardPage.payload;
    if (payload && "image" in payload) {
      setImage(payload.image);
      onPageChange(dashboardPage.page, null);
    }
  }, [dashboardPage]);

  useEffect(() => {
    if (enabled) {
      window.addEventListener("drop", onDrop);
      window.addEventListener("dragover", onDragOver);
    }

    return () => {
      window.removeEventListener("drop", onDrop);
      window.removeEventListener("dragover", onDragOver);
    };
  }, [enabled]);

  const onChangeImage = (file: File) => uploadImage(file);
  const onChangeImageURL = (url: string) => setImage(url);
  const onRemoveImage = () => setImage("");

  return {
    image,
    isUploading,
    onChangeImage,
    onRemoveImage,
    onChangeImageURL,
  };
}

export default useImageUpload;
