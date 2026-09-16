import { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  error?: string;
  className?: string;
}

function TextFieldWrapper({ children, error, className = "" }: Props) {
  return (
    <div className={className}>
      {children}
      {error ? (
        <span className="text-sm text-feedback-error">{error}</span>
      ) : null}
    </div>
  );
}

export default TextFieldWrapper;
