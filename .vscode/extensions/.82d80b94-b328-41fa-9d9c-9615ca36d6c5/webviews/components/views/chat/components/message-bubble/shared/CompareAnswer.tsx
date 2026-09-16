import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { supportedModels } from "@/core/data/models";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import useRouterStore from "@/lib/store/routerStore";
import GetBot, { LegacyModels, OpenAIModels } from "@/lib/types/app.types";
import { ChevronDown } from "lucide-react";
import { useMemo } from "react";
import { BsStars } from "react-icons/bs";

interface Props {
  message: GetBot.Message;
  model: OpenAIModels;
  isLoading: boolean;
}

function CompareAnswer({ message, model, isLoading }: Props) {
  if (message.role_type === "USER") return null;

  const differentModel = useMemo(() => {
    return supportedModels.find((m) => m.model !== model);
  }, []);

  const resetChat = useChatStore((state) => state.reset);

  const setCompareAnswerMessage = useChatSettings(
    (state) => state.setCompareAnswerMessage
  );

  const lastUserMessage = useChatStore((state) => {
    const messages = state.rowItems.filter((r) => r.type === "message");

    if (messages.length === 0) return null;

    const messageIndex = messages.findIndex((m) => m.id === message.id);
    if (messageIndex <= 0) return null;

    return messages[messageIndex - 1].data as GetBot.Message;
  });

  const setModel = useChatSettings((state) => state.setModel);

  const setView = useRouterStore((state) => state.setView);

  function onSelect(model: OpenAIModels) {
    // Reset chat to the new chat
    resetChat();
    setView("chatView", {});

    // Set the message to compare answer with
    setCompareAnswerMessage(lastUserMessage);

    // Set the model to the selected model for comparison
    setModel(model as Exclude<OpenAIModels, LegacyModels>);
  }

  if (!differentModel) return null;

  if (!lastUserMessage) return null;

  // Don't show if the prompt is empty or if the message is still loading
  if (message.prompt === "") return null;
  if (isLoading) return null;

  return (
    <div className="flex items-center h-7 max-w-full w-max rounded-full overflow-clip bg-surface-secondary border border-border-primary">
      <button
        onClick={() => onSelect(differentModel.model)}
        className="glow flex items-center px-3 h-full text-xs text-text-primary hover:bg-interactive-secondary-hover"
      >
        Compare with{" "}
        <span className="ml-1 font-medium">{differentModel.model}</span>
      </button>
      <span className="w-px h-full bg-input-border" />
      <Popover>
        <PopoverTrigger className="px-2 h-full hover:bg-interactive-secondary-hover">
          <ChevronDown className="size-4" />
        </PopoverTrigger>

        <PopoverContent
          align="end"
          side="top"
          className="w-max p-0 overflow-clip"
        >
          <div
            role="menu"
            className="flex flex-col p-1 w-max max-w-[200px] max-h-[300px] overflow-y-auto thin-scrollbar"
          >
            {supportedModels
              .filter((m) => m.model !== model)
              .map(({ model }) => (
                <button
                  key={model}
                  role="menuitem"
                  tabIndex={0}
                  onClick={() => onSelect(model)}
                  className="inline-flex items-center gap-1 px-2 h-8 text-xs text-left w-full
                rounded-lg shrink-0 hover:bg-interactive-secondary-hover active:bg-interactive-secondary-active"
                >
                  <BsStars className="size-3" />
                  {model}
                </button>
              ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default CompareAnswer;
