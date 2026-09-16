// import { ApiError } from "@/lib/error/ApiError";
// import {
//   CredentialResponse,
//   GoogleLogin,
//   GoogleOAuthProvider,
// } from "@react-oauth/google";
// import { useMutation } from "@tanstack/react-query";
// import { useEffect, useState } from "react";

// interface Props {
//   onAuthenticateSuccess: (email: string) => void;
//   onSuccess: (token: string) => void;
// }

// const GOOGLE_CLIENT_ID =
//   "583914156012-9452qiephj7an9smeg5qj0acufpib675.apps.googleusercontent.com";

// function GoogleLoginButton({ onAuthenticateSuccess, onSuccess }: Props) {
//   const [error, setError] = useState<ApiError | null>(null);

//   const { isLoading, mutate } = useMutation({
//     mutationFn: googleAuthenticate,
//     onSuccess: (done) => {
//       const response = done as { email: string };
//       // email is not verified, user must verify it manually
//       if (response.email) {
//         onAuthenticateSuccess(response.email);
//       } else {
//         const { token } = done as VerificationResponse;
//         onSuccess(token);
//       }
//     },
//     onError: (error: ApiError) => {
//       setError(error);
//     },
//   });

//   function onOAuthSuccess(credential: CredentialResponse) {
//     if (credential.credential && credential.clientId) {
//       mutate({ token: credential.credential, client_id: credential.clientId });
//     }
//   }

//   function onClick() {}

//   useEffect(() => {
//     if (error) {
//       setTimeout(() => {
//         setError(null);
//       }, 2500);
//     }
//   }, [error]);

//   return (
//     <div className="flex flex-col gap-2 items-center justify-center">
//       <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
//         {isLoading ? (
//           <div>Authenticating...</div>
//         ) : (
//           <GoogleLogin
//             onSuccess={onOAuthSuccess}
//             click_listener={onClick}
//             theme="outline"
//             text="continue_with"
//             logo_alignment="left"
//             width="300px"
//           />
//         )}
//       </GoogleOAuthProvider>
//       {error && <p className="text-xs text-red-700">{error.message}</p>}
//     </div>
//   );
// }

// export default GoogleLoginButton;
