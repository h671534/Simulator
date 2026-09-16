import cn from "@/lib/utils/clsx";
import { openExternal } from "@/lib/utils/open-external";
import { MouseEvent, ReactNode } from "react";

interface Props {
  className?: string;
  to: string;
  children: ReactNode;
}

function Link({ to, children, className }: Props) {
  function onClick(e: MouseEvent) {
    openExternal(to);
  }

  return (
    <span role="link" onClick={onClick} className={cn(className)}>
      {children}
    </span>
  );
}

export default Link;
