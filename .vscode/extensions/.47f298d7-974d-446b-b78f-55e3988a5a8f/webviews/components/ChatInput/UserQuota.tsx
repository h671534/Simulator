import { Popover } from "antd";
import { useState } from "react";
import { GetMe } from "../../api/users";
import clsx from "../../utils/clsx";
import UserQuotaDisplay from "./UserQuotaDisplay";

interface Props {
  me: GetMe;
}

function UserQuota({ me }: Props) {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Popover
      showArrow={false}
      placement="topLeft"
      open={open}
      trigger="click"
      onOpenChange={setOpen}
      content={<UserQuotaDisplay me={me} />}
    >
      <span
        className={clsx(
          "inline-block w-max px-2 py-1 text-xs cursor-pointer font-semibold",
          "bg-primary text-primary rounded-full duration-200",
          "hover:bg-hover shadow-all",
          "active:scale-95"
        )}
      >
        {me.subscription.product_name}
      </span>
    </Popover>
  );
}

export default UserQuota;
