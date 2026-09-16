import { IToast } from "@/lib/store/toastStore";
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
      borderLeftClassname="bg-red-300"
    >
      <ToastContainer.Icon className="bg-red-200 text-text-error">
        <MdReportGmailerrorred className="size-5" />
      </ToastContainer.Icon>
      <ToastContainer.Message className="text-text-error">
        {toast.message}
      </ToastContainer.Message>
      <ToastContainer.CloseButton
        onClick={onClose}
        className="bg-red-200 text-text-error hover:opacity-70"
      />
    </ToastContainer>
  );
}

export default ErrorToast;
