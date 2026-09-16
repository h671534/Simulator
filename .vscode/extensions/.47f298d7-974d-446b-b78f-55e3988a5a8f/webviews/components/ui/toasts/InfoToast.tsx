import { IToast } from "@/store/toastStore";
import { useState } from "react";
import { BsInfoCircle } from "react-icons/bs";
import ToastContainer from "./ToastContainer";

interface Props {
  toast: IToast;
  shouldExit: boolean;
}

function InfoToast({ toast, shouldExit }: Props) {
  const [exit, setExit] = useState(shouldExit);

  function onClose() {
    setExit(true);
  }

  return (
    <ToastContainer
      toastId={toast.id}
      shouldExit={exit || shouldExit}
      duration={toast.duration as number}
      className="bg-blue-200"
      borderLeftClassname="bg-blue-400"
    >
      <ToastContainer.Icon className="bg-blue-300">
        <BsInfoCircle className="w-5 h-5" />
      </ToastContainer.Icon>
      <ToastContainer.Message>{toast.message}</ToastContainer.Message>
      <ToastContainer.CloseButton
        onClick={onClose}
        className="bg-blue-300 hover:bg-blue-400"
      />
    </ToastContainer>
  );
}

export default InfoToast;
