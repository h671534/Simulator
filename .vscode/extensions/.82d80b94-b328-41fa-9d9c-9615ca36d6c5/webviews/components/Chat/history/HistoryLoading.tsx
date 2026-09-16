import { Skeleton } from "antd";
import { PropsWithChildren } from "react";

interface Props {
  isLoading: boolean;
}

function HistoryLoading({ children, isLoading }: PropsWithChildren<Props>) {
  if (isLoading) {
    return (
      <>
        {new Array(5).fill(0).map((_, i) => (
          <div key={i}>
            <Skeleton active round className="my-3" />
          </div>
        ))}
      </>
    );
  }

  return <>{children}</>;
}

export default HistoryLoading;
