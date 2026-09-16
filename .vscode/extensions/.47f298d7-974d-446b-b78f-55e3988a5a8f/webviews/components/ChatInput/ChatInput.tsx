import cn from "@/utils/clsx";
import { ReactNode } from "react";
import InputQuota from "./InputQuota";
import PromptHelperButton from "./PromptHelperButton";
import PromptsDropdown from "./PromptsDisplay/PromptsDropdown";
import SelectedPromptItemDisplay from "./SelectedPromptItemDisplay";
import GeneralLinks from "./blocks/GeneralLinks";

interface Props {
  onMessage(prompt: string, image?: string): void;
  className?: string;
  footer?: React.ReactNode;
  header?: React.ReactNode;
  extra?: ReactNode;
  chatInputBottom?: ReactNode;
  chatInput: ReactNode;
}

function ChatInput({
  className,
  header,
  chatInputBottom,
  footer,
  extra,
  chatInput,
}: Props) {
  return (
    <div className="w-full shrink-0 z-10 py-3 bg-primary rounded-t-lg">
      <div
        className={cn(
          "flex w-full flex-col items-center gap-4 z-[2]",
          className
        )}
      >
        <div className="w-[clamp(45%,700px,95%)] mx-auto flex flex-col gap-2">
          <div className="w-full flex flex-col gap-2">
            {header}
            <PromptsDropdown>
              <label
                htmlFor="chatbox-message-input"
                className="group flex flex-col gap-2 w-full py-2 px-3 border border-primary bg-quinary rounded-xl
            duration-200 focus-within:border-tertiary focus-within:!bg-hover cursor-pointer"
              >
                {extra}
                <SelectedPromptItemDisplay />
                {chatInput}
                {chatInputBottom}
                <div className="flex border-t border-primary pt-2 items-center gap-2">
                  <PromptHelperButton />
                  <div className="ml-auto">
                    <InputQuota />
                  </div>
                </div>
              </label>
            </PromptsDropdown>
          </div>
          <div className="flex items-center gap-4 justify-between">
            <div className="flex items-center gap-2">{footer}</div>
            <GeneralLinks />
          </div>
          {/* <div className="flex items-center gap-3 px-3">
            {enableMicrophone && <Microphone />}
            <div className="flex items-center gap-2">{footer}</div>
            <div className="flex items-center gap-2 ml-auto">
              <InputQuota />
              <SocialMediaLinks />
            </div>
          </div> */}
        </div>
      </div>
    </div>
  );
}

ChatInput.DividerHorz = function ({ className }: { className?: string }) {
  return <hr className={cn("w-full mx-auto", className)} />;
};

ChatInput.DividerVert = function () {
  return <span className="w-[1px] h-5 bg-gray-300" />;
};

export default ChatInput;
