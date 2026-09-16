import { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {}

function DashboardContainer({ children }: Props) {
  return (
    <div
      id="dashboard"
      className="relative flex h-screen p-1 w-full overflow-hidden bg-primary"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="w-full flex-1 min-h-0">{children}</div>
      </div>
    </div>
  );
}

export default DashboardContainer;
