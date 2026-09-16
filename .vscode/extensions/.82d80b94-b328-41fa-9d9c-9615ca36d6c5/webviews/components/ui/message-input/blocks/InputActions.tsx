import { PropsWithChildren } from "react";

function InputActions({ children }: PropsWithChildren) {
  return <div className="flex items-center gap-1 ml-auto">{children}</div>;
}

InputActions.UploadImage = () => {};

export default InputActions;
