import { useNotificationSidebarStore } from "@/store/notificationsPanelStore";
import { useQueryClient } from "@tanstack/react-query";
import { Popover } from "antd";
import { ButtonHTMLAttributes } from "react";
import { CgLogOut } from "react-icons/cg";
import { IoNotificationsOutline } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import { GetMe } from "../../api/users";
import { useDashboardPageContext } from "../../context/DashboardPageContext";
import useImage from "../../hooks/useImage";
import clsx from "../../utils/clsx";
import { postVsMessage } from "../../vscodeApi";

interface Props {
  me: GetMe | undefined;
}

function ProtectedScreenTopbar({ me }: Props) {
  const queryClient = useQueryClient();

  const pageContext = useDashboardPageContext();

  const openNotifications = useNotificationSidebarStore(
    (state) => state.onToggle
  );

  function onProfileClick() {
    postVsMessage({
      type: "openExternal",
      id: crypto.randomUUID(),
      args: [{ target: "https://getbot.ai/profile" }],
    });
  }

  function onLogOut() {
    postVsMessage({
      type: "logout",
      id: crypto.randomUUID(),
      args: [],
    });

    queryClient.setQueryData(["user", "me"], null);
    pageContext.onPageChange("chatWithAI", null);
  }

  const profileImage = useImage({
    src: me?.profile?.profile_image as string,
    fallbackSrc: `${resourcesUri}/user-image.png`,
  });

  return (
    <div className="flex flex-col gap-2 px-1 py-1">
      <div className="flex items-center justify-between gap-2 px-2">
        <h1 className="flex items-center gap-2 font-medium text-base text-primary">
          <img
            className="w-6 h-6"
            src={`${resourcesUri}/VSLogo.png`}
            alt="GetBot Logo"
          />
          <span>GetBotAI</span>
        </h1>
        <Popover
          trigger="click"
          placement="bottomLeft"
          content={
            <div className="flex flex-col gap-2 py-2 w-52 rounded-md bg-quinary overflow-hidden">
              <div
                onClick={onProfileClick}
                className="group flex items-center gap-2 px-2 truncate duration-100 cursor-pointer rounded"
              >
                <img
                  src={profileImage}
                  alt="profile image"
                  className="rounded-full w-6 h-6 shrink-0"
                />
                <div className="flex flex-col gap-1 flex-1 min-w-0">
                  <p className="text-secondary font-semibold text-sm truncate duration-100 group-hover:text-primary">
                    {me?.profile.first_name} {me?.profile.last_name}
                  </p>
                  <p className="text-gray-500 font-medium text-xs truncate duration-100 group-hover:text-gray-300">
                    {me?.profile?.email}
                  </p>
                </div>
              </div>
              <span className="bg-gray-700 h-[0.5px] w-full" />
              <div className="flex flex-col gap-1 px-2">
                <ProtectedScreenTopbar.Button onClick={onLogOut}>
                  <CgLogOut className="size-4" /> Log out
                </ProtectedScreenTopbar.Button>
                <ProtectedScreenTopbar.Button onClick={openNotifications}>
                  <IoNotificationsOutline className="size-4" /> Notifications
                </ProtectedScreenTopbar.Button>
              </div>
            </div>
          }
        >
          <RxHamburgerMenu className="w-5 h-5 text-secondary cursor-pointer duration-200 hover:text-primary" />
        </Popover>
      </div>
      <span className="bg-gray-700 h-[0.5px] w-full" />
    </div>
  );
}

interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {}

ProtectedScreenTopbar.Button = function ({ children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={clsx(
        "flex items-center gap-2 w-full text-secondary text-sm py-1.5 px-2",
        "text-left duration-100 hover:bg-hover rounded"
      )}
    >
      {children}
    </button>
  );
};

export default ProtectedScreenTopbar;
