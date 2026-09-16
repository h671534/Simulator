import { ReactNode } from "react";

interface Props {
  title: string;
  icon: ReactNode;
}

function NoFound({ title, icon }: Props) {
  return (
    <div className="grid place-items-center flex-1">
      <p className="flex flex-col items-center text-center gap-2 text-sm text-text-muted">
        {title}
        {icon}
      </p>
    </div>
  );
}

export default NoFound;
