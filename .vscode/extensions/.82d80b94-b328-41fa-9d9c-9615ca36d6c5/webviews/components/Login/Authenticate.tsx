import { useMutation } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";
import { PropsWithChildren } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineLoading } from "react-icons/ai";
import { z } from "zod";
import { authenticate } from "../../api/auth";
import { Button } from "../ui/button";
import Input from "../ui/Input";
import Link from "../ui/link";
import AuthContainer from "./AuthContainer";
import TextFieldWrapper from "./TextFieldWrapper";

interface Props extends PropsWithChildren {
  onAuthenticateSuccess: (email: string) => void;
}

export default function Authenticate({ onAuthenticateSuccess }: Props) {
  const form = useForm({
    defaultValues: { email: "" },
  });

  const { mutateAsync } = useMutation<boolean, any, string>({
    mutationFn: authenticate,
    onSuccess(done, email) {
      if (done) return;
      onAuthenticateSuccess(email);
    },
    onError(err) {
      form.setError("email", { message: err.message });
    },
  });

  async function onSubmit(data: { email: string }) {
    const validation = z.string().email().safeParse(data.email);

    if (validation.error) {
      const message = validation.error.flatten().formErrors[0];
      form.setError("email", { message });
      return;
    }

    await mutateAsync(data.email);
  }

  const isLoading = form.formState.isSubmitting;

  const errors = form.formState.errors;

  return (
    <AuthContainer>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg sm:text-xl font-semibold text-primary">
          Sign Up or Login with Email
        </h3>
        <img src={`${resourcesUri}/logo.png`} width={36} height={36} />
      </div>
      <p className="text-sm text-center text-gray-500 mb-6">
        Create a new account or login to your existing account
      </p>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-5"
        noValidate
      >
        <TextFieldWrapper
          error={errors.email?.message}
          className="flex flex-col gap-2"
        >
          <Input
            id="email"
            type="email"
            title="Email"
            placeholder="user@example.com"
            {...form.register("email")}
          />
        </TextFieldWrapper>
        <Button size="lg" type="submit" disabled={isLoading}>
          Sign In
          {isLoading ? (
            <AiOutlineLoading className="size-4 animate-spin" />
          ) : (
            <ChevronRight className="size-4" />
          )}
        </Button>
      </form>

      <p className="mt-6 text-xs text-text-primary text-center">
        If you don't have an account, you can sign up for{" "}
        <Link
          to="/login"
          className="text-interactive-primary cursor-pointer underline underline-offset-1"
        >
          here
        </Link>
        .
      </p>

      <p className="mt-6 text-xs text-center text-text-muted mb-2">
        By clicking Continue, you agree to the GetBotAI{" "}
        <Link
          className="text-interactive-primary cursor-pointer underline underline-offset-1"
          to="/terms&services"
        >
          Terms of Service
        </Link>{" "}
        and acknowledge the{" "}
        <Link
          className="text-interactive-primary cursor-pointer underline underline-offset-1"
          to="/privacy&policy"
        >
          Privacy
        </Link>{" "}
        Statement
      </p>
    </AuthContainer>
  );
}
