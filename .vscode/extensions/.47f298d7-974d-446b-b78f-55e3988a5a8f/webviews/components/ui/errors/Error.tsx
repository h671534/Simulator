import { ApiError } from "@/api/apiError";
import ErrorDefault from "./ErrorDefault";
import SubscriptionLimitError from "./SubscriptionLimitErr";

interface Props {
  error: ApiError;
  onClose: () => void;
}

function Error({ error, onClose }: Props) {
  if (error.code === "SubscriptionQuotaReached") {
    return <SubscriptionLimitError />;
  }

  return <ErrorDefault error={error} handleClose={onClose} />;
}

export default Error;
