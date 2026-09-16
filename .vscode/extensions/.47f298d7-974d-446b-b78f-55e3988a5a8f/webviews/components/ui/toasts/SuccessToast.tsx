import { IToast } from "@/store/toastStore";
import { useState } from "react";
import { IoShieldCheckmarkOutline } from "react-icons/io5";
import ToastContainer from "./ToastContainer";

interface Props {
  toast: IToast;
  shouldExit: boolean;
}

function SuccessToast({ toast, shouldExit }: Props) {
  const [exit, setExit] = useState(shouldExit);

  function onClose() {
    setExit(true);
  }

  return (
    <ToastContainer
      toastId={toast.id}
      shouldExit={exit || shouldExit}
      duration={toast.duration as number}
      className="bg-green-200"
      borderLeftClassname="bg-green-400"
    >
      <ToastContainer.Icon className="bg-green-300">
        <IoShieldCheckmarkOutline className="w-5 h-5" />
      </ToastContainer.Icon>
      <ToastContainer.Message>{toast.message}</ToastContainer.Message>
      <ToastContainer.CloseButton
        onClick={onClose}
        className="bg-green-300 hover:bg-green-400"
      />
    </ToastContainer>
  );
}

export default SuccessToast;
