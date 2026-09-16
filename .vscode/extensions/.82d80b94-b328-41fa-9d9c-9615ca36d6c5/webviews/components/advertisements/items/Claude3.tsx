import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import CloseButton from "./CloseButton";
import Container from "./Container";

function Claude3({ onDisable }: { onDisable(): void }) {
  const setChatSettings = useChatSettings((state) => state.setChatSettings);

  return (
    <Container className="bg-gradient-to-tl from-[#003973] to-[#E5E5BE]">
      <CloseButton onDisable={onDisable} />
      <div className="flex gap-6">
        <p className="text-white font-medium text-sm">
          Smartest and fastest AI Claude 4.5 Sonnet is available in our
          platform.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            onDisable();
            setChatSettings({ model: "claude-4.5-sonnet" });
          }}
          className="h-7 px-2 text-center active:scale-[0.98]
          text-gray-200 font-medium text-xs duration-200"
        >
          Try now
        </button>
        <button
          onClick={onDisable}
          className="rounded-lg h-7 px-2 text-center active:scale-[0.98]
          text-gray-700 font-semibold text-xs duration-200"
        >
          Dismiss
        </button>
      </div>
      <img
        src={`${resourcesUri}/ads/claude.png`}
        alt="GPT-4"
        className="size-[120px] absolute -bottom-7 right-0"
      />
    </Container>
  );
}

export default Claude3;
