import { enabledModelForImage } from "@/constants";
import { useChatImageStore } from "@/store/chatInput/chatImageStore";
import { useSelectedModelStore } from "@/store/chatInput/selectedModelStore";
import { useModalStore } from "@/store/modalStore";
import { Tooltip } from "antd";
import { LuImagePlus } from "react-icons/lu";
import { RiChatNewLine } from "react-icons/ri";
import { useDashboardPageContext } from "../../context/DashboardPageContext";
import HistoryTogglerButton from "./HistoryTogglerButton";

interface Props {
  enableImageUpload: boolean;
}

function InputActions({ enableImageUpload }: Props) {
  const { onPageChange } = useDashboardPageContext();

  function onNavigate(page: "documentReader" | "chatWithAI") {
    // TODO: Handle Navigate
    onPageChange("chatWithAI", null);
  }

  return (
    <div className="w-full flex items-center gap-1">
      {enableImageUpload && <InputActions.UploadImage />}
      <div className="ml-auto flex items-center gap-1">
        <HistoryTogglerButton />
        <Tooltip placement="top" title="New Chat">
          <button
            onClick={() => onNavigate("chatWithAI")}
            className="text-primary p-1 hover:bg-hover rounded-md"
          >
            <RiChatNewLine className="w-4 h-4" />
          </button>
        </Tooltip>
      </div>
    </div>
  );
}

InputActions.UploadImage = () => {
  const setChatImage = useChatImageStore((state) => state.setImage);
  const openModal = useModalStore((state) => state.onOpen);
  const { onPageChange } = useDashboardPageContext();
  const selectModel = useSelectedModelStore((state) => state.selectModel);
  const selectedModel = useSelectedModelStore((state) => state.model);

  function onUploadClick() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".jpeg, .png, .webp";
    input.style.visibility = "none";
    input.style.userSelect = "none";
    input.style.position = "fixed";

    document.body.appendChild(input);

    input.click();

    input.addEventListener("change", function onChange(e) {
      const target = e.target as HTMLInputElement;
      const file = target.files?.item(0);
      if (!file) return;
      openModal({
        type: "imageCropModal",
        file,
        onSetPicture(payload) {
          const url = payload.url + "/" + payload.fields.key;
          setChatImage(url);
          onPageChange("chatWithAI", null);
          if (enabledModelForImage.includes(selectedModel)) return;
          selectModel("gemini-pro");
        },
      });
      input.removeEventListener("change", onChange);
      input.remove();
    });
  }

  return (
    <Tooltip placement="top" title="Upload an image">
      <button
        onClick={onUploadClick}
        className="text-primary p-1 hover:bg-hover rounded-md"
      >
        <LuImagePlus className="w-4 h-4" />
      </button>
    </Tooltip>
  );
};

export default InputActions;
