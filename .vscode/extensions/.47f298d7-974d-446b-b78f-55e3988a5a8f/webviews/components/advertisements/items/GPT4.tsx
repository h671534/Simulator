import { useSelectedModelStore } from "@/store/chatInput/selectedModelStore";
import CloseButton from "./CloseButton";
import Container from "./Container";

function GPT4({ onDisable }: { onDisable(): void }) {
  const selectModel = useSelectedModelStore((state) => state.selectModel);

  return (
    <Container className="from-[#12c2e9] via-[#c471ed] to#f64f59]">
      <CloseButton onDisable={onDisable} />
      <div className="flex gap-6">
        <p className="text-gray-100 font-medium text-sm">
          Smartest and fastest AI GPT-4o is available in our platform.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            onDisable();
            selectModel("gpt-4-vision");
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
        <img
          src={`${resourcesUri}/ads/gpt-4o.png`}
          alt="GPT-4"
          className="size-14 absolute bottom-0 right-2"
        />
      </div>
    </Container>
  );
}

export default GPT4;
