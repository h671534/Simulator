import { useMutation } from "@tanstack/react-query";
import { ChangeEvent, FormEvent, PropsWithChildren } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { ApiError } from "../../api/apiError";
import { authenticate } from "../../api/auth";
import useFormData from "../../hooks/useFormData";
import clsx from "../../utils/clsx";
import formErrorHandler from "../../utils/formErrorHandler";
import { postVsMessage } from "../../vscodeApi";
import AuthContainer from "./AuthContainer";
import Button from "./Button";
import Input from "./Input";
import TextFieldWrapper from "./TextFieldWrapper";

interface Props extends PropsWithChildren {
  onAuthenticateSuccess: (email: string) => void;
  onSuccess: (token: string) => void;
}

export default function Authenticate({
  onAuthenticateSuccess,
  onSuccess,
}: Props) {
  const { data, setError, onChange, error } = useFormData({
    defaultValues: { email: "" },
  });

  const { mutate, isPending } = useMutation<boolean, any, string>({
    mutationFn: authenticate,
    onSuccess(done, email) {
      if (done) return;
      onAuthenticateSuccess(email);
    },
    onError(err) {
      const { message } = err.response.data as ApiError;
      setError({ email: message });
    },
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (error.email) setError({ email: "" });
    onChange(e);
  };

  async function auth(e: FormEvent) {
    e.preventDefault();
    const body = { email: data.email.toLowerCase() };
    const formError = formErrorHandler(body);
    if (formError !== null) return setError(formError);
    await mutate(body.email);
  }

  function openExternal(path: string) {
    const domain = "https://getbot.ai";
    const url = domain + path;
    postVsMessage({
      type: "openExternal",
      id: crypto.randomUUID(),
      args: [{ target: url }],
    });
  }

  return (
    <AuthContainer>
      <div className="flex items-start justify-between">
        <h3 className="mb-5 text-lg font-semibold text-primary">
          Sign Up or Login with Email
        </h3>
      </div>
      <form onSubmit={auth} className="flex flex-col gap-5" noValidate>
        <TextFieldWrapper error={error.email} className="flex flex-col gap-2">
          <Input
            id="email"
            type="email"
            value={data.email}
            onChange={handleChange}
            title="Email"
            className="text-gray-800"
          />
        </TextFieldWrapper>
        <Button
          className={clsx(
            "flex gap-2 items-center justify-center w-full p-2 mb-2 cursor-pointer",
            "rounded shadow-sm text-sm uppercase leading-6 duration-200",
            "text-white bg-purple-500 hover:bg-purple-700 active:bg-purple-800"
          )}
          loading={isPending}
          loadingIcon={
            <AiOutlineLoading3Quarters className="text-white size-4 animate-spin" />
          }
          type="submit"
        >
          Sign In
        </Button>
      </form>
      <p className="mt-2 text-xs text-center text-secondary font-semibold mb-6">
        By clicking Continue, you agree to the GetBotAI{" "}
        <span
          className="text-blue-400 underline underline-offset-1 cursor-pointer"
          onClick={() => openExternal("/terms&services")}
        >
          Terms of Service
        </span>{" "}
        and acknowledge the{" "}
        <span
          className="text-blue-400 underline underline-offset-1 cursor-pointer"
          onClick={() => openExternal("/privacy&policy")}
        >
          Privacy
        </span>{" "}
        Statement
      </p>
    </AuthContainer>
  );
}
