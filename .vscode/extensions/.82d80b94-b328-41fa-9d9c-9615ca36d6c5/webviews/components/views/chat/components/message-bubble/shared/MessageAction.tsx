import { Tooltip } from "antd";

type Props = JSX.IntrinsicElements["button"] & { title: string };

function MessageAction({ children, title, ...props }: Props) {
  return (
    <Tooltip title={title}>
      <button
        className="inline-flex cursor-pointer items-center justify-center gap-1 p-1
          rounded border-none text-md text-text-muted outline-none hover:bg-interactive-secondary-hover 
          hover:text-text-primary active:opacity-80"
        {...props}
      >
        {children}
      </button>
    </Tooltip>
  );
}

export default MessageAction;
