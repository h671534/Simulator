import { verifyPinCode } from "@/api/auth";
import { VerificationResponse } from "@/lib/types";
import { useMutation } from "@tanstack/react-query";
import { ChevronLeft } from "lucide-react";
import React, { PropsWithChildren, useRef, useState } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import { IoIosArrowForward } from "react-icons/io";
import PinField from "react-pin-field";
import { Button } from "../ui/button";
import AuthContainer from "./AuthContainer";
import Resend from "./ResendPin";
import TextFieldWrapper from "./TextFieldWrapper";

interface Props extends PropsWithChildren {
  back: () => void;
  email: string;
  onVerificationSuccess: (verification: VerificationResponse) => void;
}

const PIN_LEN = 6;

export default function PinVerification({
  email,
  back,
  onVerificationSuccess,
}: Props) {
  const pinRef = useRef<HTMLInputElement[]>([]);

  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  const { isPending, mutate } = useMutation({
    mutationFn: verifyPinCode,
    onSuccess: (verification) => {
      if (!verification) return;
      onVerificationSuccess(verification);
    },
    onError: (err) => {
      setError(err.message);
    },
  });

  function validatePin(e: React.FormEvent) {
    e.preventDefault();
    if (pin.length !== PIN_LEN) return;
    mutate({ email, pin });
  }

  function onBack(e: React.FormEvent) {
    e.preventDefault();
    back();
  }

  const handleChange = (code: string) => {
    if (error) setError("");
    setPin(code);
  };

  const isDisabled = isPending || pin.length !== PIN_LEN;

  return (
    <AuthContainer>
      <h3 className="mb-8 text-lg sm:text-xl font-semibold text-text-primary">
        Verify Pin Code
      </h3>
      <p className="mb-8 text-center text-sm text-text-muted">
        We have sent verification pin code to {email}. Please check your mail
        and enter pin code.
      </p>
      <form
        onSubmit={validatePin}
        className="item-center flex w-full flex-col gap-8 text-sm"
      >
        <TextFieldWrapper error={error} className="flex flex-col gap-2">
          <div className="mx-auto flex flex-wrap items-center justify-center gap-3 ">
            <PinField
              ref={pinRef}
              className="outline-none duration-200 text-center h-10 w-10 text-2xl bg-input-background
                text-input-text border border-border-primary md:h-12 md:w-12"
              length={PIN_LEN}
              validate="0123456789"
              inputMode="numeric"
              onChange={handleChange}
              style={{ borderRadius: "8px" }}
            />
          </div>
        </TextFieldWrapper>
        <Button
          size="lg"
          disabled={isDisabled}
          onClick={validatePin}
          type="submit"
        >
          Confirm
          {isPending ? (
            <AiOutlineLoading className="size-4 animate-spin" />
          ) : (
            <IoIosArrowForward className="w-4 h-4 mb-[1px]" />
          )}
        </Button>
      </form>
      <div className="item-center mt-4 mb-3 flex w-full justify-between text-sm">
        <button
          onClick={onBack}
          className="flex items-center gap-1 p-2 hover:bg-interactive-secondary-hover rounded text-text-muted"
        >
          <ChevronLeft className="size-4" />
          Back
        </button>
        <Resend email={email} />
      </div>
    </AuthContainer>
  );
}
