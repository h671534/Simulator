import { ApiError } from "@/lib/error/ApiError";

interface Props {
  error: ApiError;
}

function DefaultError({ error }: Props) {
  return <p className="text-md @xl/main:text-base text-sm">{error.message}</p>;
}

export default DefaultError;
