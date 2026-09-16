import ViewableImage from "@/components/ui/ViewableImage";
import { useToastStore } from "@/store/toastStore";
import { Popover, Tooltip } from "antd";
import { motion } from "framer-motion";
import { ButtonHTMLAttributes, PropsWithChildren, useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { RiDoubleQuotesR } from "react-icons/ri";
import { VscReferences } from "react-icons/vsc";
import { useReferMessageContext } from "../../../context/ReferMessageContext";
import { prompts } from "../../../data/prompts";
import useImage from "../../../hooks/useImage";
import { Message as GetBotMessage, MessageMeta, User } from "../../../types";
import clsx from "../../../utils/clsx";
import sendMessageToVsCode from "../../../utils/sendMessageToVsCode";
import MessageActions from "./blocks/MessageActions";
import MessagePrompt from "./blocks/MessagePrompt";

interface Props {
  msg: GetBotMessage;
  user: User | undefined;
  isLoading?: boolean;
  isDocumentMessage?: boolean;
}

function Message({ msg, user, isLoading }: Props) {
  function getActualPrompt() {
    if (msg.role_type !== "USER") return msg.prompt;
    if (msg.meta == null) return msg.prompt;
    const meta = JSON.parse(msg.meta) as MessageMeta;
    if (!meta.userPromptIndex) return msg.prompt;

    return msg.prompt.slice(
      meta.userPromptIndex.start,
      meta.userPromptIndex.end
    );
  }

  return (
    <Message.Container msg={msg}>
      <Message.PromptLibraryItemDisplay msg={msg} />
      <Message.ReferredMessage isLoading={!!isLoading} msg={msg} />
      <div
        className={clsx(
          msg.role_type === "BOT" ? "" : "flex-row-reverse",
          "mx-auto flex items-start gap-2 w-full"
        )}
      >
        <Message.OwnerImage msg={msg} user={user} />
        <div className="flex flex-1 flex-col gap-1 overflow-hidden">
          <div
            className={clsx(
              "get-bot-message-content",
              "text-sm text-gray-800",
              "[&_pre]:w-full"
            )}
          >
            {msg.media_url && (
              <motion.div
                className="w-20 h-20 bg-gray-700 rounded float-left mr-3 mb-2 cursor-pointer"
                whileTap={{ scale: 0.95 }}
              >
                <ViewableImage
                  src={msg.media_url}
                  className="w-full h-full object-contain rounded-xl border border-gray-700"
                  alt="The image of the message of the user"
                />
              </motion.div>
            )}
            <div
              className={clsx(
                msg.media_url ? "block" : "flex flex-col items-start",
                "gap-3 whitespace-pre-wrap"
              )}
            >
              <MessagePrompt
                isLoading={isLoading}
                text={getActualPrompt()}
                isDocumentMessage
              />
            </div>
          </div>
          <div className="flex items-center gap-1 w-full justify-between">
            <div className="flex items-center gap-1">
              <Message.PromptTitle message={msg} />
              {msg.role_type === "BOT" && (
                <MessageActions>
                  <MessageActions.Copy prompt={getActualPrompt()} />
                </MessageActions>
              )}
            </div>
            <p className="text-xs text-secondary">
              {Intl.DateTimeFormat(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "numeric",
                minute: "numeric",
                second: "numeric",
              }).format(msg.created_at ? new Date(msg.created_at) : new Date())}
            </p>
          </div>
        </div>
      </div>
      <Message.References msg={msg} />
    </Message.Container>
  );
}

interface ContainerProps extends PropsWithChildren {
  msg: GetBotMessage;
}

Message.PromptLibraryItemDisplay = function ({ msg }: Pick<Props, "msg">) {
  function getMeta() {
    if (!msg.meta) return null;

    try {
      return JSON.parse(msg.meta) as MessageMeta;
    } catch (error) {
      return null;
    }
  }

  const meta = getMeta();

  if (meta == null) return null;
  if (!meta.promptLibraryItemId) return null;

  const promptItem = prompts.find(
    (item) => item.id === meta.promptLibraryItemId
  );

  if (!promptItem) return null;

  return (
    <Tooltip placement="topLeft" title={promptItem.name}>
      <div className="flex items-center gap-2 w-max">
        <FaWandMagicSparkles className="w-3 h-3 text-violet-400" />
        <p className="text-violet-400 font-semibold block">{promptItem.key}</p>
      </div>
    </Tooltip>
  );
};

Message.References = function ({ msg }: Pick<Props, "msg">) {
  const [isOpeningFile, setIsOpeningFile] = useState(false);

  const toastError = useToastStore((state) => state.error);

  function getMessageMeta(meta: string | null): null | MessageMeta {
    if (!meta) return null;

    try {
      return JSON.parse(meta) as MessageMeta;
    } catch (error) {
      return null;
    }
  }

  const messageMeta = getMessageMeta(msg.meta ?? null);

  async function onFileDetailsClick(vscodeMeta: MessageMeta["vscode"]) {
    if (!vscodeMeta) return;

    const file = vscodeMeta.file;

    setIsOpeningFile(true);
    try {
      const res = await sendMessageToVsCode({
        type: "openTextEditor",
        id: crypto.randomUUID(),
        args: [{ path: file.path, position: file.selection ?? null }],
      });
      const error = res.data.error;
      if (!error) return;
      toastError({ message: `${file.name} couldn't be found.` });
    } catch (error) {
      console.log(error);
    } finally {
      setIsOpeningFile(false);
    }
  }

  if (!messageMeta) return null;
  if (!messageMeta.vscode) return null;

  return (
    <>
      <span className="h-[0.5px] w-full bg-primary" />
      <div className="flex flex-col gap-3">
        <p className="flex items-center gap-2 truncate text-sm font-medium">
          <VscReferences className="w-4 h-4" />
          <span>References</span>
        </p>
        <div
          onClick={() => onFileDetailsClick(messageMeta.vscode)}
          className="pl-1 select-none"
        >
          <button
            className={clsx(
              "group flex items-center gap-2 w-max bg-primary duration-200",
              "hover:bg-hover rounded px-2 py-1 text-sm"
            )}
          >
            <p className="text-secondary duration-100 group-hover:text-primary">
              {messageMeta.vscode.file.name}
            </p>
            <p className="text-gray-500 duration-100 group-hover:text-gray-400">
              #{messageMeta.vscode.file.selection.start.line + 1}-
              {messageMeta.vscode.file.selection.end.line + 1}
            </p>
            {isOpeningFile ? (
              <AiOutlineLoading3Quarters className="text-secondary size-3 animate-spin" />
            ) : null}
          </button>
        </div>
      </div>
    </>
  );
};

Message.Container = ({ children, msg }: ContainerProps) => {
  return (
    <div
      className={clsx(
        "w-full flex flex-col gap-2 rounded-md p-3 max-w-[98%] duration-200",
        msg.role_type === "BOT" ? "bg-secondary/50" : "bg-secondary ml-auto"
      )}
    >
      {children}
    </div>
  );
};

interface ReferredMessageProps {
  msg: GetBotMessage;
  isLoading: boolean;
}

Message.ReferredMessage = ({ isLoading, msg }: ReferredMessageProps) => {
  if (!msg.title) return null;

  return (
    <Popover
      placement="bottom"
      showArrow={false}
      trigger={"click"}
      content={
        <div
          className={clsx(
            "-m-3 py-1 px-2 flex-1 w-96 max-h-[200px] overflow-auto",
            "bg-quinary text-primary rounded-lg"
          )}
        >
          <div className="flex flex-col items-start gap-3 whitespace-pre-wrap">
            <MessagePrompt isLoading={isLoading} text={msg.title as string} />
          </div>
        </div>
      }
    >
      <div
        className={clsx(
          "py-1 px-2 max-h-[38px] line-clamp-2 cursor-pointer select-none",
          "bg-quinary/60 text-gray-200 overflow-hidden rounded-lg"
        )}
        style={{ maxWidth: "min(100%, 400px)" }}
      >
        <p className="text-ellipsis text-xs">{msg.title}</p>
      </div>
    </Popover>
  );
};

interface ActionButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {}

Message.ActionButton = ({
  children,
  title,
  ...props
}: ActionButtonProps & PropsWithChildren) => {
  return (
    <Tooltip showArrow={false} title={title}>
      <button
        className={clsx(
          "group inline-flex cursor-pointer items-center justify-center gap-1 p-0.5 duration-150",
          "rounded border-none bg-transparent text-md text-gray-200 outline-none",
          "hover:bg-gray-200 hover:text-gray-800 active:scale-95"
        )}
        {...props}
      >
        {children}
      </button>
    </Tooltip>
  );
};

interface PromptTitleProps {
  message: GetBotMessage;
}

Message.PromptTitle = ({ message }: PromptTitleProps) => {
  const { setReferMessage } = useReferMessageContext();

  function onClick() {
    setReferMessage(message);
  }

  return (
    <Message.ActionButton title="Quote" onClick={onClick}>
      <RiDoubleQuotesR className="w-4 h-4" />
    </Message.ActionButton>
  );
};

interface MessageImageProps {
  msg: GetBotMessage;
  user: User | undefined;
}

Message.OwnerImage = ({ msg, user }: MessageImageProps) => {
  const profileImage = useImage({
    src: user?.profile_image as string,
    fallbackSrc: `${resourcesUri}/user-image.png`,
  });

  return msg.role_type === "BOT" ? (
    <div className="rounded-full bg-gray-950">
      <img
        src={`${resourcesUri}/VSLogo.png`}
        alt={"User image"}
        width={23}
        height={23}
        className="rounded-full"
      />
    </div>
  ) : (
    <img
      src={profileImage}
      alt={"User image"}
      width={23}
      height={23}
      className="rounded-full"
    />
  );
};

export default Message;
