import { useMutation } from "@tanstack/react-query";
import { PropsWithChildren, useRef, useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { BiChevronLeft } from "react-icons/bi";
import PinField from "react-pin-field";
import { ApiError } from "../../api/apiError";
import { verifyPinCode } from "../../api/auth";
import { VerificationResponse } from "../../types";
import clsx from "../../utils/clsx";
import AuthContainer from "./AuthContainer";
import Button from "./Button";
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
    onError: (err: any) => {
      const { message } = err.response.data as ApiError;
      setError(message);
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

  const isConfirmButtonDisabled = isPending || pin.length !== PIN_LEN;

  return (
    <AuthContainer>
      <h3 className="mb-8 text-lg font-semibold text-primary">
        Verify Pin Code
      </h3>
      <p className="mb-8 text-center text-sm text-primary">
        We have sent verification pin code to {email}. Please check your mail
        and enter pin code.
      </p>
      <form
        onSubmit={validatePin}
        className="item-center flex w-full flex-col gap-4 text-sm"
      >
        <TextFieldWrapper error={error} className="flex flex-col gap-2">
          <div className="mx-auto flex flex-wrap items-center justify-center gap-3 ">
            <PinField
              ref={pinRef}
              className={clsx(
                "pin-field",
                "outline-none duration-200 text-center h-10 w-10 text-2xl",
                "text-gray-700 border border-gray-400",
                "md:h-12 md:w-12"
              )}
              length={PIN_LEN}
              validate="0123456789"
              inputMode="numeric"
              onChange={handleChange}
              style={{ borderRadius: "8px" }}
            />
          </div>
        </TextFieldWrapper>
        <Button
          className={clsx(
            "mb-5 flex gap-2 w-full items-center justify-center p-4 duration-100",
            "text-sm uppercase text-white rounded bg-purple-500 shadow-sm",
            "hover:bg-purple-400 disabled:bg-gray-400 disabled:text-gray-700"
          )}
          loading={isPending}
          disabled={isConfirmButtonDisabled}
          loadingIcon={
            <AiOutlineLoading3Quarters className="text-white size-5 animate-spin" />
          }
          onClick={validatePin}
          type="submit"
        >
          Confirm
        </Button>
      </form>
      <div className="item-center flex w-full justify-between text-sm">
        <button
          className={clsx(
            "flex items-center gap-1 px-2 py-1 rounded-md text-blue-400",
            "hover:bg-hover duration-200 text-xs cursor-pointer"
          )}
          onClick={onBack}
        >
          <BiChevronLeft className="w-4 h-4" />
          Back
        </button>
        <Resend email={email} />
      </div>
    </AuthContainer>
  );
}
