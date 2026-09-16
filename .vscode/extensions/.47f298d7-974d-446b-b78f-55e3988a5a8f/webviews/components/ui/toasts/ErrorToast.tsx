import { IToast } from "@/store/toastStore";
import { useState } from "react";
import { MdReportGmailerrorred } from "react-icons/md";
import ToastContainer from "./ToastContainer";

interface Props {
  toast: IToast;
  shouldExit: boolean;
}

function ErrorToast({ toast, shouldExit }: Props) {
  const [exit, setExit] = useState(shouldExit);

  function onClose() {
    setExit(true);
  }
  return (
    <ToastContainer
      toastId={toast.id}
      shouldExit={exit || shouldExit}
      duration={toast.duration as number}
      className="bg-red-100"
      borderLeftClassname="bg-red-400"
    >
      <ToastContainer.Icon className="bg-red-300">
        <MdReportGmailerrorred className="w-5 h-5" />
      </ToastContainer.Icon>
      <ToastContainer.Message>{toast.message}</ToastContainer.Message>
      <ToastContainer.CloseButton
        onClick={onClose}
        className="bg-red-300 hover:bg-red-400"
      />
    </ToastContainer>
  );
}

export default ErrorToast;
