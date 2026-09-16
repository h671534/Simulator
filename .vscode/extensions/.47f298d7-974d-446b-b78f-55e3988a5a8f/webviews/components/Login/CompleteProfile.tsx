import { useMutation } from "@tanstack/react-query";
import { FormEvent, PropsWithChildren, useRef, useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { updateProfile } from "../../api/users";
import useFormData from "../../hooks/useFormData";
import { AWSImageReturnPayloadWithFile, User } from "../../types";
import clsx from "../../utils/clsx";
import AuthContainer from "./AuthContainer";
import Button from "./Button";
import Input from "./Input";
import ProfileImageInput from "./ProfileImageInput";

type Profile = Pick<User, "first_name" | "last_name" | "profile_image">;

interface Props extends PropsWithChildren {
  onCompleteProfileSuccess: (profile: Profile) => void;
}

export default function CompleteProfile({ onCompleteProfileSuccess }: Props) {
  const [isSaving, setIsSaving] = useState(false);
  const { data, onChange } = useFormData({
    defaultValues: {
      first_name: "",
      last_name: "",
    },
  });
  const image = useRef<AWSImageReturnPayloadWithFile | null>(null);

  const profile = useMutation({
    mutationFn: updateProfile,
    onMutate: () => setIsSaving(true),
    onSuccess: (done, vars) => {
      if (!done) return;
      onCompleteProfileSuccess(vars);
    },
    onError: (error: any) => {
      alert(error.response.data.message);
    },
    onSettled: () => setIsSaving(false),
  });

  const isDisabled = data.first_name.length < 2 || data.last_name.length < 2;

  function onSave() {
    if (isDisabled) return;

    let profile_image = image.current
      ? image.current?.url + "/" + image.current?.fields.key
      : null;
    profile.mutate({
      ...data,
      profile_image,
    });
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave();
  };

  return (
    <AuthContainer>
      <div className="flex items-start justify-between">
        <h3 className="mb-8 text-lg font-semibold text-primary">
          Complete Your Profile
        </h3>
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-8">
        <div className="text-sm leading-6 text-gray-700">
          <Input
            className="text-black"
            id="first_name"
            title="First Name *"
            value={data.first_name}
            onChange={onChange}
            autoComplete="off"
            type="text"
          />
        </div>
        <div className="text-sm leading-6 text-gray-700">
          <Input
            className="text-black"
            id="last_name"
            title="Last Name *"
            value={data.last_name}
            onChange={onChange}
            autoComplete="off"
            type="text"
          />
        </div>
        <div className="flex flex-col gap-2 text-sm leading-6 text-gray-600">
          <ProfileImageInput ref={image} />
        </div>
        <Button
          className={clsx(
            "mb-2 flex gap-2 w-full items-center justify-center p-2 text-sm uppercase",
            "rounded bg-gray-300 text-white leading-6 shadow-sm duration-200",
            "enabled:bg-purple-500 enabled:hover:bg-purple-700 enabled:cursor-pointer",
            "disabled:text-gray-700"
          )}
          loading={isSaving}
          loadingIcon={
            <AiOutlineLoading3Quarters className="text-white size-4 animate-spin" />
          }
          type="submit"
          disabled={isDisabled}
        >
          Save
        </Button>
      </form>
    </AuthContainer>
  );
}
