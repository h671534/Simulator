import ScreenLoadingDisplay from "@/components/ui/ScreenLoadingDisplay";
import { useEffect, useState } from "react";
import Authenticate from "../components/Login/Authenticate";
import CompleteProfile from "../components/Login/CompleteProfile";
import PinVerification from "../components/Login/PinVerification";
import useUserQuery from "../hooks/useUserQuery";
import { VerificationResponse } from "../types";
import sendMessageToVsCode from "../utils/sendMessageToVsCode";
import { postVsMessage } from "../vscodeApi";

type AuthPages = "login" | "verification" | "profile_completion" | "refetching";

interface Props {
  refetchUser: () => void;
}

function Login({ refetchUser }: Props) {
  const [page, setPage] = useState<AuthPages>("login");
  const [email, setEmail] = useState("");

  const { data: me } = useUserQuery({ options: { enabled: false } });

  function onSuccess(token: string) {
    saveToken(token);
    refetchUser();
    setPage("refetching");
  }

  function saveToken(token: string) {
    postVsMessage({
      type: "loginSuccess",
      id: crypto.randomUUID(),
      args: [{ token }],
    });
  }

  function onAuthenticateSuccess(email: string) {
    setEmail(email);
    setPage("verification");
  }

  function onVerificationSuccess(verification: VerificationResponse) {
    const { token, profile } = verification;
    saveToken(token);
    if (profile.is_complete == false) return setPage("profile_completion");
    onSuccess(token);
  }

  function onCompleteProfileSuccess() {
    sendMessageToVsCode({
      type: "getToken",
      id: crypto.randomUUID(),
      args: [],
    }).then(({ data }) => {
      onSuccess(data.token);
    });
  }

  const onBackToLogin = () => setPage("login");

  useEffect(() => {
    if (me && me.profile.is_complete == false) setPage("profile_completion");
  }, [me]);

  return page === "login" ? (
    <Authenticate
      onSuccess={onSuccess}
      onAuthenticateSuccess={onAuthenticateSuccess}
    />
  ) : page === "verification" ? (
    <PinVerification
      back={onBackToLogin}
      email={email}
      onVerificationSuccess={onVerificationSuccess}
    />
  ) : page === "profile_completion" ? (
    <CompleteProfile onCompleteProfileSuccess={onCompleteProfileSuccess} />
  ) : page === "refetching" ? (
    <div className="h-screen w-full">
      <ScreenLoadingDisplay title="GetBotAI" />
    </div>
  ) : null;
}

export default Login;
