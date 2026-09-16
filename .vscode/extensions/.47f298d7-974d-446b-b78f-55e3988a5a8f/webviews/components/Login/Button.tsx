import React, { ButtonHTMLAttributes, type PropsWithChildren } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingIcon?: React.ReactNode;
  icon?: React.ReactNode;
}

function Button({
  loading,
  loadingIcon,
  icon = null,
  children,
  ...props
}: PropsWithChildren<Props>) {
  return (
    <button disabled={loading} {...props}>
      {children}
      {loading ? loadingIcon : icon}
    </button>
  );
}

export default Button;
