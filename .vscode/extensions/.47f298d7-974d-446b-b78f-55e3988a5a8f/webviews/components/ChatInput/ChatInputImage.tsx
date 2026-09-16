import { useChatImageStore } from "@/store/chatInput/chatImageStore";
import { motion } from "framer-motion";
import { ButtonHTMLAttributes } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { BsCardText } from "react-icons/bs";
import { CgClose } from "react-icons/cg";
import { GoQuestion } from "react-icons/go";
import clsx from "../../utils/clsx";
import ViewableImage from "../ui/ViewableImage";

interface Props {
  onMessage(msg: string, img?: string): void;
}

function ChatInputImage({ onMessage }: Props) {
  const { isUploading, setImage, image } = useChatImageStore();

  if (isUploading) {
    return (
      <div className="flex items-center gap-1">
        <p className="text-xs text-secondary">Uploading</p>
        <AiOutlineLoading3Quarters className="size-3 text-gray-500 animate-spin" />
      </div>
    );
  }

  if (image == null) return null;

  return (
    <div className="flex gap-2 items-start">
      <motion.div
        whileTap={{ scale: 0.95 }}
        className="group relative border border-gray-700 rounded w-20 h-16"
      >
        <ViewableImage
          className="object-contain w-full h-full rounded cursor-pointer"
          src={image}
          alt="Uploaded image"
        />
        <span
          onClick={() => setImage(null)}
          className={clsx(
            "inline-flex items-center justify-center absolute -right-1 -top-1",
            "bg-tertiary text-secondary cursor-pointer rounded-full p-0.5",
            "hover:bg-hover duration-200"
          )}
        >
          <CgClose className="w-3 h-3" />
        </span>
      </motion.div>
      <div className="flex flex-col gap-1">
        <ChatInputImage.Button
          onClick={() => onMessage("Extract text from image")}
        >
          <BsCardText className="w-4 h-4" /> <span>Extract Text</span>
        </ChatInputImage.Button>
        <ChatInputImage.Button onClick={() => onMessage("Explain this image")}>
          <GoQuestion className="w-4 h-4" /> <span>Explain this image</span>
        </ChatInputImage.Button>
      </div>
    </div>
  );
}

interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {}

ChatInputImage.Button = function ({ children, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "flex items-center gap-2 py-1 px-2.5 bg-primary hover:bg-hover",
        "rounded-full text-secondary cursor-pointer text-xs font-medium select-none"
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default ChatInputImage;
