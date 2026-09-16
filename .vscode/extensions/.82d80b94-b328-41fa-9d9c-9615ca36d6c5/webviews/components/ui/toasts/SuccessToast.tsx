import { IToast } from "@/lib/store/toastStore";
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
      className="bg-green-100"
      borderLeftClassname="bg-green-300"
    >
      <ToastContainer.Icon className="bg-green-200 text-green-600">
        <IoShieldCheckmarkOutline className="w-5 h-5" />
      </ToastContainer.Icon>
      <ToastContainer.Message className="text-green-600">
        {toast.message}
      </ToastContainer.Message>
      <ToastContainer.CloseButton
        onClick={onClose}
        className="bg-green-200 text-green-600 hover:opacity-70"
      />
    </ToastContainer>
  );
}

export default SuccessToast;
