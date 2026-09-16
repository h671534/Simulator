import { WEBSITE_URL } from "@/lib/constants";
import { openLink } from "@/lib/utils/open-link";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import { LiaCrownSolid } from "react-icons/lia";
import { Button } from "../button";

interface Props {
  onClose?: () => void;
}

const features = [
  {
    title: "Fast Text Queries",
    description: "Gemini-1.5 Flash & GPT-4o & Claude 3.5 Opus",
  },
  {
    title: "Advanced Text Queries",
    description:
      "For GPT4 Turbo & GPT-o mini & Gemin-1.5 pro & Cluade 3.5 haiku & Cluade 3.5 sonnet",
  },
  {
    title: "Image & Document Queries",
    description: "Gemini-1.5 Pro & Gemin-1.5 Flash & GPT-4o & GPT-4o mini",
  },
  {
    title: "Audio & Video Queries",
    description: "Gemini-1.5 Pro & Gemin-1.5 Flash",
  },
];

function AccountNotActivatedError({ onClose }: Props) {
  function onClick() {
    openLink(`${WEBSITE_URL}/subscriptions`);
    if (onClose) onClose();
  }

  return (
    <div className="w-full flex flex-col py-3 px-4 max-w-[500px] mx-auto bg-surface-primary rounded-xl">
      <div className="flex items-center gap-2">
        <LiaCrownSolid className="text-indigo-600 size-6 shrink-0" />
        <p className="text-text-primary text-lg font-semibold">
          Activate your account to start free trial
        </p>
      </div>
      <p className="text-sm text-text-muted mt-2 mb-6">
        Your account is currently inactive. Please to activate your account and
        regain access.
      </p>
      <div
        className="relative py-3 border-2 border-[#ffd90074] rounded-md
        bg-gradient-to-br from-[#ffd90074] via-[#FAFAD2] to-transparent"
      >
        <div className="px-3">
          <p className="mb-4 text-base font-medium text-gray-700">
            More queries and more features
          </p>

          <ul className="flex flex-col gap-4">
            {features.map((feature) => (
              <li key={feature.title} className="flex items-center gap-2">
                <IoCheckmarkCircleOutline className="text-green-600 w-6 h-6 shrink-0" />
                <div className="flex flex-col gap-1">
                  <p className="font-semibold text-gray-700 text-sm">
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
          className="absolute py-1 px-2 rounded-lg rounded-bl-sm -translate-y-1/2 top-0 -right-3.5
            bg-gradient-to-br from-[#ffd900bd] via-[#ffd90081] to-[#ffd9004b]"
        >
          <p className="flex items-center text-xs">
            <span className="mr-1">Productivity</span>
            {new Array(3).fill(0).map((_, i) => (
              <LiaCrownSolid key={i} className="w-3 h-3 mr-0.5" />
            ))}
          </p>
        </div>
      </div>
      <Button
        variant="default"
        onClick={onClick}
        className="mt-4 glow w-full rounded-full py-2 text-center text-sm duration-200
        bg-surface-secondary"
      >
        Upgrade
      </Button>
    </div>
  );
}

export default AccountNotActivatedError;
