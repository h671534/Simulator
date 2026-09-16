import Link from "@/components/ui/link";
import { tiers } from "@/lib/constants";
import GetBot from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import { memo, useState } from "react";
import { BsStars } from "react-icons/bs";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../components/ui/tooltip";
import { colors } from "./data";
import UserQuotaStatistics from "./UserQuotaStatistics";

interface Props {
  me: GetBot.UserMe | undefined;
  renderTrigger?: () => React.ReactNode;
  popoverAlign?: "start" | "center" | "end";
}

function UserQuota({ me, renderTrigger, popoverAlign }: Props) {
  const [open, setOpen] = useState<boolean>(false);

  if (!me) return null;

  if (!me.subscription) {
    return (
      <Tooltip>
        <Link to="/subscriptions">
          <TooltipTrigger
            className="text-xs font-medium text-white px-3 py-1.5 rounded-full duration-200
        bg-gradient-to-t from-indigo-700 to-indigo-600 glow hover:scale-[0.99] active:scale-[0.97]"
          >
            Activate credits
          </TooltipTrigger>
        </Link>

        <TooltipContent align="start">
          <span className="text-xs">
            Please activate your account to see your quota
          </span>
        </TooltipContent>
      </Tooltip>
    );
  }

  const tier = me.subscription.tier;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger>
        {renderTrigger ? (
          renderTrigger()
        ) : (
          <span
            className={cn(
              "glow flex items-center gap-1 relative w-max px-3 py-1 text-xs cursor-pointer font-semibold",
              "text-white bg-[var(--clr)] rounded-full duration-100 hover:opacity-80 overflow-hidden",
              colors[tier]
            )}
          >
            <BsStars />
            {tiers[tier]}
            <span
              className="block absolute -left-1/2 -top-4 -bottom-4 w-4 z-50 origin-center 
        bg-gradient-to-r from-transparent via-[var(--clr)_50%] to-transparent opacity-20"
            />
          </span>
        )}
      </PopoverTrigger>

      <PopoverContent
        className="relative w-max p-0 overflow-clip"
        side="top"
        align={popoverAlign ?? "start"}
      >
        <UserQuotaStatistics
          subscription={me.subscription}
          credits={me.credits}
        />
      </PopoverContent>
    </Popover>
  );
}

export default memo(UserQuota);
