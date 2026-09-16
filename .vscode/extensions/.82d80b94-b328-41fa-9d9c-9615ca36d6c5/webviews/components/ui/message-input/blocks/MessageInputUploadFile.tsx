import { supportedModels } from "@/core/data/models";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import { useModalStore } from "@/lib/store/modalStore";

import { createMedia, uploadMedia, uploadMediaBulk } from "@/api/media";
import useRouterStore from "@/lib/store/routerStore";
import GetBot, { LegacyModels, OpenAIModels } from "@/lib/types/app.types";
import {
  getMediaType,
  hasPDFInFiles,
  MAX_FILE_COUNT,
  validateFileUpload,
} from "@/lib/utils/fileUploadValidation";
import {
  audioFileExtensions,
  AudioType,
  audioTypes,
  docFileExtensions,
  DocType,
  docTypes,
  ImageType,
  imageTypes,
  imgFileExtensions,
  videoFileExtensions,
  VideoType,
  videoTypes,
} from "@/lib/utils/fileValidation";
import { generateUploadFormData } from "@/lib/utils/upload";
import { useEffect } from "react";
import { CgAttachment } from "react-icons/cg";
import { toast } from "sonner";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../tooltip";

function MessageInputUploadFile() {
  const { setView } = useRouterStore();

  const {
    setChatSettings,
    addUploadingMedia,
    replaceMedia,
    uploadedMedia,
    removeUploadedMedia,
  } = useChatSettings();

  const currentModel = useChatSettings((state) => state.model);

  const conversation = useChatStore((state) => state.conversation);

  const openModal = useModalStore((state) => state.onOpen);

  async function uploadAttachment(file: File) {
    const fileExt = file.name.split(".").at(-1) as string;

    const media = await createMedia({
      extension: fileExt,
      type: file.type,
      name: file.name,
      size: file.size,
    });

    const { fields, url } = media.upload_signature;

    const formData = generateUploadFormData(fields, file);
    await uploadMedia({ url, formData });
    return media;
  }

  function handleImagesSequential(files: File[]) {
    const tempMediaIds: string[] = [];

    files.forEach((file) => {
      const tempMedia: GetBot.Media = {
        id: `temp-${Date.now()}-${Math.random()}`,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        mediaType: GetBot.MediaTypes.IMAGE,
        url: URL.createObjectURL(file),
        upload_signature: {} as any,
        user_id: "",
        created_at: new Date().toISOString(),
      };
      tempMediaIds.push(tempMedia.id);
      addUploadingMedia(tempMedia);
    });

    openModal({
      type: "bulkImageUpload",
      files,
      onUploadComplete: (medias) => {
        tempMediaIds.forEach((id, i) => {
          replaceMedia(id, medias[i]);
        });

        const model = supportedModels.find(
          (e) => e.model === (conversation?.model || currentModel)
        );

        if (!model?.supports.includes(GetBot.MediaTypes.IMAGE)) {
          setChatSettings({ model: "gpt-4o" });
          setView("chatView", {});
        }
      },
      onClose: () => {
        tempMediaIds.forEach((id) => {
          removeUploadedMedia(id);
        });
      },
    });
  }

  async function handleDocumentsSequential(files: File[]) {
    const tempMediaIds: string[] = [];

    files.forEach((file) => {
      const tempMedia: GetBot.Media = {
        id: `temp-${Date.now()}-${Math.random()}`,
        name: file.name,
        size: file.size,
        mimeType: file.type,
        mediaType: GetBot.MediaTypes.DOCUMENT,
        url: "",
        upload_signature: {} as any,
        user_id: "",
        created_at: new Date().toISOString(),
      };
      tempMediaIds.push(tempMedia.id);
      addUploadingMedia(tempMedia);
    });

    try {
      const medias = await uploadMediaBulk(files);

      tempMediaIds.forEach((id, i) => {
        replaceMedia(id, medias.files[i]);
      });

      const model = supportedModels.find(
        (e) => e.model === (conversation?.model || currentModel)
      );
      const isPDFIncluded = hasPDFInFiles(files);

      // If PDF files are uploaded, switch to GPT model
      if (isPDFIncluded && !model?.isPDFSupported) {
        setChatSettings({ model: "gpt-4o" });
        setView("chatView", {});
        return;
      }

      if (!model?.supports.includes(GetBot.MediaTypes.DOCUMENT)) {
        setChatSettings({ model: "gpt-4o" });
        setView("chatView", {});
        return;
      }
    } catch (e: any) {
      toast.error(e.message || "Failed to upload documents");
      // Remove failed uploads
      tempMediaIds.forEach((id) => {
        removeUploadedMedia(id);
      });
    }
  }

  async function handleAttachment(
    file: File,
    defaultModel: Exclude<OpenAIModels, LegacyModels>
  ) {
    const mediaType = getMediaType(file);
    const tempUrl = file.type.startsWith("video/")
      ? URL.createObjectURL(file)
      : "";

    const tempMedia: GetBot.Media = {
      id: `temp-${Date.now()}-${Math.random()}`,
      name: file.name,
      size: file.size,
      mimeType: file.type,
      mediaType: mediaType,
      url: tempUrl,
      upload_signature: {} as any,
      user_id: "",
      created_at: new Date().toISOString(),
    };

    addUploadingMedia(tempMedia);

    try {
      const media = await uploadAttachment(file);

      replaceMedia(tempMedia.id, media);

      const model = supportedModels.find(
        (e) => e.model === (conversation?.model || currentModel)
      );

      if (!model?.supports.includes(media.mediaType)) {
        setChatSettings({ model: defaultModel });
        setView("chatView", {});
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to upload file");
      removeUploadedMedia(tempMedia.id);
    } finally {
      if (tempUrl) {
        URL.revokeObjectURL(tempUrl);
      }
    }
  }

  async function handleFile(file: File) {
    if (audioTypes.includes(file.type as AudioType)) {
      handleAttachment(file, "gemini-2.5-flash");
      return;
    }

    if (videoTypes.includes(file.type as VideoType)) {
      handleAttachment(file, "gemini-2.5-flash");
      return;
    }

    toast.error("File type not supported");
  }

  function handleFiles(files: File[]) {
    let handled = false;

    const imageFiles = files.filter((f) =>
      imageTypes.includes(f.type as ImageType)
    );

    const documentFiles = files.filter((f) =>
      docTypes.includes(f.type as DocType)
    );

    // Handle multiple images with crop
    if (imageFiles.length > 0) {
      handleImagesSequential(imageFiles);
      handled = true;
    }

    if (documentFiles.length > 0) {
      handleDocumentsSequential(documentFiles);
      handled = true;
    }

    if (!handled && files.length === 1) {
      handleFile(files[0]!);
    }
  }

  function onUploadClick() {
    const accepts = Object.values({
      ...imgFileExtensions,
      ...docFileExtensions,
      ...audioFileExtensions,
      ...videoFileExtensions,
    })
      .flat()
      .join(", ");

    const input = document.createElement("input");
    input.type = "file";
    input.accept = accepts;
    input.multiple = true;
    input.style.visibility = "none";
    input.style.userSelect = "none";
    input.style.position = "fixed";

    document.body.appendChild(input);

    input.click();

    input.addEventListener("change", function onChange(e) {
      const target = e.target as HTMLInputElement;
      const files = target.files ? Array.from(target.files) : [];

      if (files.length === 0) return;

      // Validate file upload
      const validation = validateFileUpload(files, uploadedMedia);
      if (!validation.isValid) {
        toast.error(validation.error);
        return;
      }

      handleFiles(files);

      input.removeEventListener("change", onChange);
      input.remove();
    });
  }

  async function onDrop(e: DragEvent) {
    e.preventDefault();
    const files = e.dataTransfer?.files;
    if (files == null) return;

    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    // Validate file upload
    const validation = validateFileUpload(fileArray, uploadedMedia);

    if (!validation.isValid) {
      toast.error(validation.error);
      return;
    }

    handleFiles(fileArray);
  }

  function onDragOver(e: DragEvent) {
    e.preventDefault();
  }

  useEffect(() => {
    window.addEventListener("drop", onDrop);
    window.addEventListener("dragover", onDragOver);

    return () => {
      window.removeEventListener("drop", onDrop);
      window.removeEventListener("dragover", onDragOver);
    };
  }, []);

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={onUploadClick}
          className="text-text-primary p-1 hover:bg-interactive-secondary-hover rounded-md"
        >
          <CgAttachment className="size-4" />
        </button>
      </TooltipTrigger>

      <TooltipContent className="p-2 rounded-xl space-y-1 max-w-60">
        <p className="leading-5">
          <span className="font-medium space-x-0.5">
            <span className="size-1 align-middle inline-block rounded-full bg-white" />{" "}
            Support:
          </span>{" "}
          PDF, DOC, XLSX, CSV, JPG, JSON, MP3, WAV, and more
        </p>
        <p className="leading-5">
          <span className="font-medium space-x-0.5">
            <span className="size-1 align-middle inline-block rounded-full bg-white" />{" "}
            Limit:
          </span>{" "}
          Up to {MAX_FILE_COUNT} files, 100MB total
        </p>
      </TooltipContent>
    </Tooltip>
  );
}

export default MessageInputUploadFile;
