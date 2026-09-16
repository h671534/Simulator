import { tiers } from "@/lib/constants";
import GetBot from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import { openExternal } from "@/lib/utils/open-external";
import { isGoldPlan } from "@/lib/utils/user-subscription";
import { formatDate } from "date-fns";
import { ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { Button } from "../../components/ui/button";
import CreditCell from "./CreditCell";
import { colors } from "./data";
import SubscriptionStatus from "./SubscriptionStatus";

interface Props {
  subscription: GetBot.UserSubscription;
  credits: GetBot.ICredit[];
}

/**
 * Keywords to filter credits, if the credit name includes any of these keywords, it will be shown in the list.
 * This is to avoid showing credits that are not relevant to the user in VSCode extension.
 */
const FILTER_CREDITS_KEYWORDS = ["chat", "upload"];

const frequencyMap: Record<GetBot.SubscriptionTier, string> = {
  TIER_1: "Daily",
  TIER_2: "Monthly",
  TIER_3: "Monthly",
  TIER_4: "Monthly",
};

function UserQuotaStatistics({ subscription, credits }: Props) {
  const sortedCredits = useMemo(() => {
    return [...credits]
      .filter((credit) =>
        FILTER_CREDITS_KEYWORDS.some((keyword) =>
          credit.name.toLowerCase().includes(keyword)
        )
      )
      .sort((a, b) => b.children.length - a.children.length);
  }, [credits]);

  return (
    <div className="w-[275px] overflow-y-auto max-h-[400px] thin-scrollbar">
      <div className="w-full sticky top-0 bg-surface-elevated p-4 max-w-full">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-4">
            <p
              className={cn(
                "font-semibold text-2xl text-[var(--clr)]",
                colors[subscription.tier]
              )}
            >
              {tiers[subscription.tier]}
            </p>

            <SubscriptionStatus status={subscription.status} />
          </div>

          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-gray-400">
              Resets {frequencyMap[subscription.tier]}
            </p>
            <p className="text-xs text-gray-500">
              {" "}
              {formatDate(subscription.current_period_end, "MMM d, yyyy")}
            </p>
          </div>
        </div>
      </div>

      <hr className="w-full border-border-muted mb-4" />

      <div className="flex flex-col gap-4 pb-4 px-4">
        <div className="flex flex-col gap-4">
          {sortedCredits.length > 0 ? (
            sortedCredits.map((credit, i) => (
              <CreditCell key={credit.id} i={i} credit={credit} />
            ))
          ) : (
            <p className="text-center text-text-muted text-sm">
              No credits available
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 px-4">
        {!isGoldPlan(subscription) && (
          <Button
            className="glow w-full font-medium text-sm mt-4 px-6 duration-200 h-9"
            onClick={() => {
              openExternal("/subscriptions");
            }}
          >
            Upgrade <ArrowRight className="size-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

export default UserQuotaStatistics;
