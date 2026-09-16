import useMe from "@/hooks/useMe";
import useRouterStore from "@/lib/store/routerStore";
import { useNotificationSidebarStore } from "@/lib/store/sidebar/useNotificationSidebarStore";
import cn from "@/lib/utils/clsx";
import sendMessageToVsCode from "@/lib/utils/sendMessageToVsCode";
import { VsCodeApi } from "@/vscode-api";
import { useQueryClient } from "@tanstack/react-query";
import { Popover } from "antd";
import { ChevronRight, Mail, User } from "lucide-react";
import { useMemo } from "react";
import { CgLogOut } from "react-icons/cg";
import { IoNotificationsOutline } from "react-icons/io5";
import Avatar from "../Avatar";

function ProfileInfo() {
  const { data: me } = useMe({ enabled: false });

  const queryClient = useQueryClient();

  const { setView } = useRouterStore();

  const openNotifications = useNotificationSidebarStore(
    (state) => state.onToggle
  );

  function onClickNotifications() {
    openNotifications();
  }

  function onClickAccount() {
    VsCodeApi.postMessage({
      type: "openExternal",
      id: crypto.randomUUID(),
      args: [{ target: "https://getbot.ai/profile" }],
    });
  }

  function onClickSupport() {
    VsCodeApi.postMessage({
      type: "openExternal",
      id: crypto.randomUUID(),
      args: [{ target: "https://getbot.ai/contact" }],
    });
  }

  async function onClickLogOut() {
    await sendMessageToVsCode({
      type: "logout",
      id: crypto.randomUUID(),
      args: [],
    });

    queryClient.clear();

    setView("loginView");
  }

  const actions = useMemo(() => {
    return [
      {
        onClick: onClickAccount,
        icon: <User className="size-4" />,
        label: "My Account",
        external: true,
      },
      {
        onClick: onClickSupport,
        icon: <Mail className="size-4" />,
        label: "Help",
        external: true,
      },
      {
        onClick: onClickNotifications,
        icon: <IoNotificationsOutline className="size-4" />,
        label: "Notifications",
      },
      {
        onClick: onClickLogOut,
        icon: <CgLogOut className="size-4" />,
        className: "text-feedback-error",
        label: "Log out",
      },
    ];
  }, []);

  return (
    <Popover
      trigger="click"
      placement="bottomLeft"
      content={
        <div className="flex flex-col gap-2 w-[260px] rounded-2xl bg-surface-elevated overflow-hidden shadow-md">
          <div className="group flex items-center gap-2 p-2 truncate">
            <Avatar
              src={me?.profile.profile_image as string}
              fallback={me?.profile.first_name || ""}
              width={40}
              height={40}
              className="rounded-full size-10 shrink-0"
            />

            <div className="flex flex-col flex-1 min-w-0">
              <p className="text-text-primary font-medium text-sm truncate">
                {me?.profile.first_name} {me?.profile.last_name}
              </p>
              <p className="text-text-muted text-sm truncate">
                {me?.profile?.email}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-1 px-2 pb-2">
            {actions.map((action) => (
              <button
                onClick={action.onClick}
                className={cn(
                  "flex items-center gap-2 w-full text-text-primary text-sm py-2 px-2",
                  "text-left hover:bg-interactive-secondary-hover rounded-md",
                  action.className
                )}
              >
                {action.icon} {action.label}{" "}
                {action.external && (
                  <ChevronRight className="ml-auto shrink-0 size-4" />
                )}
              </button>
            ))}
          </div>
        </div>
      }
    >
      <button
        className="text-text-primary cursor-pointer duration-200 
        hover:bg-interactive-secondary-hover p-1 rounded-md"
      >
        <Avatar
          src={me?.profile.profile_image as string}
          fallback={me?.profile.first_name || ""}
          width={24}
          height={24}
          className="rounded-full size-6 shrink-0"
        />
      </button>
    </Popover>
  );
}

export default ProfileInfo;
