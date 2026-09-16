import { updateProfile } from "@/api/users";
import { useToastStore } from "@/lib/store/toastStore";
import GetBot, { UploadSignatureWithFile } from "@/lib/types/app.types";
import { useMutation } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";
import { PropsWithChildren, useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineLoading } from "react-icons/ai";
import { Button } from "../ui/button";
import Input from "../ui/Input";
import AuthContainer from "./AuthContainer";
import ProfileImageInput from "./ProfileImageInput";

type Profile = Pick<GetBot.User, "first_name" | "last_name" | "profile_image">;

interface Props extends PropsWithChildren {
  onCompleteProfileSuccess: (profile: Profile) => void;
}

export default function CompleteProfile({ onCompleteProfileSuccess }: Props) {
  const form = useForm({
    defaultValues: {
      first_name: "",
      last_name: "",
    },
  });

  const [image, setImage] = useState<UploadSignatureWithFile | null>(null);

  const toastError = useToastStore((state) => state.error);

  const completeProfileMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (done, vars) => {
      if (!done) return;
      onCompleteProfileSuccess(vars);
    },
    onError: (error: any) => {
      toastError({
        message: error.message || "Something went wrong, please try again ..",
      });
    },
  });

  const data = form.watch();

  const isDisabled = data.first_name.length < 2 || data.last_name.length < 2;

  async function onSubmit(data: { first_name: string; last_name: string }) {
    if (isDisabled) return;

    const profile_image = image ? image?.url + "/" + image?.fields.key : null;

    completeProfileMutation.mutateAsync({
      ...data,
      profile_image,
    });
  }

  const isLoading = form.formState.isSubmitting;

  return (
    <AuthContainer>
      <div className="flex items-start justify-between">
        <h3 className="mb-8 text-lg sm:text-xl font-semibold text-text-primary">
          Complete Your Profile
        </h3>
      </div>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-8"
      >
        <div className="w-full">
          <Input
            id="first_name"
            title="First Name *"
            autoComplete="off"
            type="text"
            placeholder="John"
            {...form.register("first_name")}
          />
          <p className="text-xs text-text-muted mt-1 pl-1">
            2 characters minimum
          </p>
        </div>
        <div className="w-full">
          <Input
            id="last_name"
            title="Last Name *"
            autoComplete="off"
            type="text"
            placeholder="Doe"
            {...form.register("last_name")}
          />
          <p className="text-xs text-text-muted mt-1 pl-1">
            2 characters minimum
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm leading-6 text-text-muted">
          <ProfileImageInput onChangeImage={setImage} />
        </div>
        <Button size="lg" type="submit" disabled={isLoading || isDisabled}>
          Save
          {isLoading ? (
            <AiOutlineLoading className="size-4 animate-spin" />
          ) : (
            <ChevronRight className="size-4 mb-[1px]" />
          )}
        </Button>
      </form>
    </AuthContainer>
  );
}
