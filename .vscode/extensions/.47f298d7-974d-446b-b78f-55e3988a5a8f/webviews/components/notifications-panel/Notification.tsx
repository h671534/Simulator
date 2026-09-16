import { INotification } from "@/types";
import { formatDistance } from "date-fns";
import Markdown from "react-markdown";
import rehypeDomStringify from "rehype-dom-stringify";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";

interface Props {
  notification: INotification;
}

function Notification({ notification }: Props) {
  return (
    <div className="w-full p-2 pb-4 text-sm border-b border-primary">
      <div className="flex flex-col gap-1">
        <Markdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw, rehypeDomStringify] as any}
          components={{
            a: ({ className, ...props }) => {
              return <a className="text-blue-600" {...props} />;
            },
            h1: ({ className, ...props }) => {
              return <h1 className="text-lg font-semibold" {...props} />;
            },
            h2: ({ className, ...props }) => {
              return <h2 className="text-base font-medium" {...props} />;
            },
          }}
        >
          {notification.text}
        </Markdown>
      </div>
      <span className="block text-xs text-right font-medium text-secondary mt-2">
        {formatDistance(notification.created_at, new Date(), {
          addSuffix: true,
          includeSeconds: true,
        })}
      </span>
    </div>
  );
}

export default Notification;
