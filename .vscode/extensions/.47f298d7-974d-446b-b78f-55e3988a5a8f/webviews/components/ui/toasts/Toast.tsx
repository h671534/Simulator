import {
  IToast,
  MAX_TOASTS,
  ToastType,
  useToastStore,
} from "@/store/toastStore";
import cn from "@/utils/clsx";
import { useMemo } from "react";
import ErrorToast from "./ErrorToast";
import InfoToast from "./InfoToast";
import SuccessToast from "./SuccessToast";
import WarningToast from "./WarningToast";

const toastComponentMap: Record<
  ToastType,
  (props: { toast: IToast; shouldExit: boolean }) => JSX.Element
> = {
  error: ErrorToast,
  info: InfoToast,
  success: SuccessToast,
  warning: WarningToast,
};

function Toast() {
  const toasts = useToastStore((state) => state._toasts);

  const removableToasts = useMemo(() => {
    return toasts.slice(MAX_TOASTS).reduce((acc, toast) => {
      return {
        ...acc,
        [toast.id]: true,
      };
    }, {});
  }, [toasts]);

  return (
    <div
      className={cn(
        "fixed inset-0 overflow-hidden pointer-events-none z-[999999]"
      )}
    >
      <div className="absolute right-5 top-5 flex flex-col gap-4 pointer-events-auto">
        {toasts.map((toast) => {
          const ToastComponent = toastComponentMap[toast.type];
          toast.duration = toast.duration ?? 5000;
          const shouldExit = toast.id in removableToasts;
          return (
            <ToastComponent
              key={toast.id}
              toast={toast}
              shouldExit={shouldExit}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Toast;
