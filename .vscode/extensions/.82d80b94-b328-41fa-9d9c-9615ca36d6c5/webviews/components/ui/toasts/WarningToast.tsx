import { IToast } from "@/lib/store/toastStore";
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
      className="bg-orange-100"
      borderLeftClassname="bg-orange-300"
    >
      <ToastContainer.Icon className="bg-orange-200 text-orange-500">
        <PiShieldWarning className="w-5 h-5" />
      </ToastContainer.Icon>
      <ToastContainer.Message className="text-orange-500">
        {toast.message}
      </ToastContainer.Message>
      <ToastContainer.CloseButton
        onClick={onClose}
        className="bg-orange-200 text-orange-500 hover:opacity-70"
      />
    </ToastContainer>
  );
}

export default WarningToast;
