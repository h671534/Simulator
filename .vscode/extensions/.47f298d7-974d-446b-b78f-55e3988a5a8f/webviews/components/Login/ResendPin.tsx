import { useMutation } from "@tanstack/react-query";
import React, { PropsWithChildren, useEffect, useState } from "react";
import { authenticate } from "../../api/auth";
import clsx from "../../utils/clsx";

interface ResendProps extends PropsWithChildren {
  email: string;
}

function Resend({ email }: ResendProps) {
  const [coolDown, setCoolDown] = useState(0);

  const { isPending, mutate } = useMutation({
    mutationFn: authenticate,
    onSuccess: () => {
      setCoolDown(0);
    },
    onError: (error) => {
      //handle error message and display it under text field in red
    },
  });

  function resendCode(e: React.FormEvent) {
    e.preventDefault();
    if (isPending || coolDown > 0) return;
    mutate(email);
    setCoolDown(30);
  }

  useEffect(() => {
    if (coolDown > 0) {
      setTimeout(() => setCoolDown((prev) => prev - 1), 1000);
    }
  }, [coolDown]);

  const disabled = isPending || coolDown > 0;
  return (
    <button
      className={clsx(
        "flex px-2 py-1 gap-2 text-sm disabled:opacity-50 text-primary",
        "rounded-md duration-200 hover:bg-hover"
      )}
      disabled={disabled}
      onClick={resendCode}
    >
      <span>Re-send Code</span>
      {coolDown > 0 && <span>({coolDown})</span>}
    </button>
  );
}

export default Resend;
