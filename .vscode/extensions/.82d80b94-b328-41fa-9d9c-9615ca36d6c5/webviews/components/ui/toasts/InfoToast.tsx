import { IToast } from "@/lib/store/toastStore";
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
      className="bg-blue-100"
      borderLeftClassname="bg-blue-300"
    >
      <ToastContainer.Icon className="bg-blue-200 text-blue-600">
        <BsInfoCircle className="size-5" />
      </ToastContainer.Icon>
      <ToastContainer.Message className="text-blue-600">
        {toast.message}
      </ToastContainer.Message>
      <ToastContainer.CloseButton
        onClick={onClose}
        className="bg-blue-200 text-blue-600 hover:opacity-70"
      />
    </ToastContainer>
  );
}

export default InfoToast;
