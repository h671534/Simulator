import type { PropsWithChildren } from "react";

function AuthContainer({ children }: PropsWithChildren) {
  return (
    <div className="w-full h-screen relative flex items-center justify-center rounded-t-md bg-primary">
      <div className="w-[clamp(200px,90%,450px)] overflow-hidden rounded-md shadow-[0_0_3px_0_#00000047] bg-quinary p-4">
        {children}
      </div>
      <span className="absolute top-5 left-5 flex items-center gap-2">
        <img
          className="w-8 h-8 rounded-full drop-shadow-md"
          src={`${resourcesUri}/VSLogo.png`}
          alt="GetBotAI logo"
        />
        <span className="text-[15px] text-primary font-semibold">GetBotAI</span>
      </span>
    </div>
  );
}

export default AuthContainer;
