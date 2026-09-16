import useRouterStore from "@/lib/store/routerStore";
import { VerificationResponse } from "@/lib/types";
import sendMessageToVsCode from "@/lib/utils/sendMessageToVsCode";
import { useEffect, useState } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import Authenticate from "../components/Login/Authenticate";
import CompleteProfile from "../components/Login/CompleteProfile";
import PinVerification from "../components/Login/PinVerification";
import useMe from "../hooks/useMe";
import { VsCodeApi } from "../vscode-api";

type AuthPages = "login" | "verification" | "profile_completion";

function Login() {
  const [page, setPage] = useState<AuthPages>("login");
  const [email, setEmail] = useState("");

  const { setView } = useRouterStore();

  const { data: me, isFetching } = useMe({ enabled: false });

  function onSuccess(token: string) {
    saveToken(token);
    setView("chatView");
  }

  function saveToken(token: string) {
    VsCodeApi.postMessage({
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
    if (!profile.is_complete) return setPage("profile_completion");
    onSuccess(token);
  }

  async function onCompleteProfileSuccess() {
    const { data } = await sendMessageToVsCode({
      type: "getToken",
      id: crypto.randomUUID(),
      args: [],
    });

    onSuccess(data.token);
  }

  const onBackToLogin = () => setPage("login");

  useEffect(() => {
    if (me && !me.profile.is_complete) {
      setPage("profile_completion");
      return;
    }
  }, [me, isFetching]);

  if (isFetching) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <AiOutlineLoading className="animate-spin text-gray-700 size-4" />
      </div>
    );
  }

  return (
    <div className="h-dvh w-full grid place-items-center">
      {page === "login" ? (
        <Authenticate onAuthenticateSuccess={onAuthenticateSuccess} />
      ) : page === "verification" ? (
        <PinVerification
          back={onBackToLogin}
          email={email}
          onVerificationSuccess={onVerificationSuccess}
        />
      ) : page === "profile_completion" ? (
        <CompleteProfile onCompleteProfileSuccess={onCompleteProfileSuccess} />
      ) : null}
    </div>
  );
}

export default Login;
