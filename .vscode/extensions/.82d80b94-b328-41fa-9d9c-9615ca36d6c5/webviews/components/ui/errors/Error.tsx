import { ApiError, ErrorCode } from "@/lib/error/ApiError";
import AccountNotActivatedError from "./AccountNotActivatedError";
import ErrorDefault from "./ErrorDefault";
import SubscriptionLimitError from "./SubscriptionLimitErr";

interface Props {
  error: ApiError;
  onClose: () => void;
}

function Error({ error, onClose }: Props) {
  if (error.code === ErrorCode.InsufficientCredits) {
    return <SubscriptionLimitError onClose={onClose} />;
  }

  if (error.code === "AccountNotActivated") {
    return <AccountNotActivatedError onClose={onClose} />;
  }

  return <ErrorDefault error={error} handleClose={onClose} />;
}

export default Error;
