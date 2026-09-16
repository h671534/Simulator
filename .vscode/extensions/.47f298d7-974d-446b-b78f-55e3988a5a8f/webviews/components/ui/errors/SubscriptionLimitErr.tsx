import cn from "@/utils/clsx";
import sendMessageToVsCode from "@/utils/sendMessageToVsCode";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { LiaCrownSolid } from "react-icons/lia";

const features = [
  {
    title: "Fast Text Queries",
    description: "For GPT3.5 Turbo, Gemini Pro & Claude Instant",
  },
  {
    title: "Advanced Text Queries",
    description: "For GPT4 Turbo & Claude V2 & Claude V3",
  },
  {
    title: "Image & Document Queries",
    description: "For Gemini Pro Vision & GPT4 Vision Preview & OCR & PDF",
  },
];

function SubscriptionLimitErr() {
  function onClick() {
    sendMessageToVsCode({
      type: "openExternal",
      id: crypto.randomUUID(),
      args: [{ target: "https://getbot.ai/profile/subscriptions" }],
    });
  }

  return (
    <div className="w-full flex flex-col py-3 px-4 gap-3 max-w-[500px] mx-auto bg-white rounded-xl">
      <div className="flex items-center gap-2">
        <LiaCrownSolid className="text-violet-700 w-5 h-5" />
        <p className="text-gray-800 text-base font-medium">
          Upgrade plan to use this feature
        </p>
      </div>
      <p className="text-[13px] text-gray-500">
        You've reached your usage limit. To continue accessing this feature,
        please consider upgrading to a gold membership.
      </p>
      <div
        className={cn(
          "relative py-3 border-2 border-[#ffd90074] rounded-md",
          "bg-gradient-to-br from-[#ffd90074] via-[#FAFAD2] to-transparent"
        )}
      >
        <div className="px-3">
          <p className="mb-4 text-base font-medium">
            More queries and more features
          </p>

          <ul className="flex flex-col gap-4">
            {features.map((feature) => (
              <li key={feature.title} className="flex items-center gap-2">
                <IoCheckmarkCircleOutline className="text-green-600 w-6 h-6 shrink-0" />
                <div className="flex flex-col gap-1">
                  <p className="font-semibold text-gray-800 text-sm">
                    {feature.title}
                  </p>
                  <p className="text-gray-500 text-xs">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4">
          <hr className="h-[1px] w-full bg-[#ffd900] mb-3" />
          <p className="text-gray-600 text-xs px-3">
            No request limits during high-traffic periods & Priority email
            support & 2X faster response time
          </p>
        </div>
        <div
          className={cn(
            "absolute py-1 px-2 rounded-lg rounded-bl-sm -translate-y-1/2 top-0 -right-3.5",
            "bg-gradient-to-br from-[#ffd900bd] via-[#ffd90081] to-[#ffd9004b]"
          )}
        >
          <p className="flex items-center text-xs">
            <span className="mr-1">Productivity</span>
            {new Array(3).fill(0).map((_, i) => (
              <LiaCrownSolid key={i} className="w-3 h-3 mr-0.5" />
            ))}
          </p>
        </div>
      </div>
      <button
        onClick={onClick}
        className={cn(
          "w-full rounded-full py-2 text-center text-white text-sm",
          "bg-gradient-to-br from-violet-600 via-violet-500 to-violet-400",
          "duration-200 hover:brightness-95 active:brightness-90"
        )}
      >
        Upgrade
      </button>
    </div>
  );
}

export default SubscriptionLimitErr;
