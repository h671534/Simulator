import { authenticate } from "@/api/auth";
import { useMutation } from "@tanstack/react-query";
import React, { PropsWithChildren, useEffect, useState } from "react";

interface ResendProps extends PropsWithChildren {
  email: string;
}

function Resend({ email }: ResendProps) {
  const [coolDown, setCoolDown] = useState(0);

  const { mutate } = useMutation({
    mutationFn: authenticate,
    onError: (error) => {
      //
    },
  });

  const disabled = coolDown > 0;

  function resendCode(e: React.FormEvent) {
    e.preventDefault();
    if (disabled) return;
    mutate(email);
    setCoolDown(30);
  }

  useEffect(() => {
    if (coolDown > 0) {
      setTimeout(() => setCoolDown(coolDown - 1), 1000);
    }
  }, [coolDown]);

  return (
    <button
      className="flex gap-1 text-xs text-text-muted p-2 rounded hover:bg-interactive-secondary-hover"
      disabled={disabled}
      onClick={resendCode}
    >
      <span>Re-send Code</span>
      {coolDown > 0 && <span>({coolDown})</span>}
    </button>
  );
}

export default Resend;
