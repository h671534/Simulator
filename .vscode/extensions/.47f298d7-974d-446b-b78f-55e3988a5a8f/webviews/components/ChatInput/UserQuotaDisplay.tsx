import { GetMe } from "../../api/users";
import { quotaHeaderMap, quotaIconMap } from "../../constants";
import { UserQuota } from "../../types";
import clsx from "../../utils/clsx";
import { postVsMessage } from "../../vscodeApi";

function UserStats({ quota }: { quota: UserQuota }) {
  return (
    <div
      className={clsx(
        "flex items-center gap-2 text-[13px] px-2 py-1 duration-200",
        "text-secondary font-semibold border-b border-gray-700"
      )}
    >
      <img
        src={quotaIconMap[quota.name]}
        alt={`${quotaHeaderMap[quota.name]} icon`}
        className="w-5 h-5 rounded-full drop-shadow-xl"
      />
      <span className="truncate mr-3">{quotaHeaderMap[quota.name]}</span>
      <span className="ml-auto text-gray-600 font-bold">
        {quota.max - quota.current}
      </span>
    </div>
  );
}

function UserQuotaDisplay({ me }: { me: GetMe }) {
  function onClick() {
    postVsMessage({
      type: "openExternal",
      id: crypto.randomUUID(),
      args: [
        {
          target: "https://getbot.ai/profile",
        },
      ],
    });
  }

  return (
    <div className="w-64 flex flex-col gap-2 bg-quinary rounded-lg overflow-hidden select-none">
      <div className="h-16 w-full relative flex">
        <img
          className="absolute left-0 top-0 h-full w-full"
          src={`${resourcesUri}/background.png`}
          alt="background"
        />
        <div className="absolute left-0 top-0 h-full w-full bg-senary/60" />
        <div className="z-10 w-full flex flex-col justify-center px-3">
          <p className="text-gray-200 text-xs font-medium">Current</p>
          <div className="flex items-center justify-between w-full">
            <p className="font-semibold text-gray-200 text-lg">
              {me.subscription.product_name} Plan
            </p>

            <button
              onClick={onClick}
              className={clsx(
                "rounded-full cursor-pointer px-4 py-0.5 duration-200",
                "font-medium bg-primary text-primary hover:bg-hover"
              )}
            >
              Upgrade
            </button>
          </div>
        </div>
      </div>
      <div className="py-3 px-1 pt-0 flex flex-col rounded-t-lg overflow-hidden">
        <h3 className="font-semibold text-primary px-2 mb-2 text-base">
          Queries
        </h3>
        <div
          className={clsx(
            "flex flex-col max-h-[300px] gap-2 overflow-y-auto",
            "scrollbar-none"
          )}
        >
          {me.quotas.map((quota) => (
            <UserStats key={quota.name} quota={quota} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default UserQuotaDisplay;
