import { PropsWithChildren } from "react";

function PageContainer({ children }: PropsWithChildren) {
  return (
    <div className="bg-primary overflow-hidden flex flex-col w-full h-full">
      {children}
    </div>
  );
}

export default PageContainer;
