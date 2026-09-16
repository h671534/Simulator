import { IToast } from "@/store/toastStore";
import { useState } from "react";
import { PiShieldWarning } from "react-icons/pi";
import ToastContainer from "./ToastContainer";

interface Props {
  toast: IToast;
  shouldExit: boolean;
}

function WarningToast({ toast, shouldExit }: Props) {
  const [exit, setExit] = useState(shouldExit);

  function onClose() {
    setExit(true);
  }

  return (
    <ToastContainer
      toastId={toast.id}
      shouldExit={exit || shouldExit}
      duration={toast.duration as number}
      className="bg-orange-200"
      borderLeftClassname="bg-orange-400"
    >
      <ToastContainer.Icon className="bg-orange-300">
        <PiShieldWarning className="w-5 h-5" />
      </ToastContainer.Icon>
      <ToastContainer.Message>{toast.message}</ToastContainer.Message>
      <ToastContainer.CloseButton
        onClick={onClose}
        className="bg-orange-300 hover:bg-orange-400"
      />
    </ToastContainer>
  );
}

export default WarningToast;
