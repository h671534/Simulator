import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BsArrowsExpand } from "react-icons/bs";
import { Prism } from "react-syntax-highlighter";
import { coldarkDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import clsx from "../../../../utils/clsx";
import MessageActions from "./MessageActions";

interface Props {
  prompt: string;
  lang: string;
  isLoading: boolean;
}

function SyntaxHighlighter({ prompt, isLoading, lang }: Props) {
  const [isCollapsed, setCollapsed] = useState(true);
  const [isCollapsable, setCollapsable] = useState(false);

  const domNode = useRef<HTMLDivElement | null>(null);

  function onToggleCollapse() {
    setCollapsed((prev) => !prev);
  }

  function checkContainerCollapsable() {
    const maxHeight = 200;
    const element = domNode.current as HTMLDivElement;
    if (element.scrollHeight > maxHeight) setCollapsable(true);
  }

  useEffect(() => {
    const isStreamEnded = !isLoading;
    if (isStreamEnded) checkContainerCollapsable();
  }, [isLoading]);

  return (
    <div className="overflow-hidden rounded-lg font-sans">
      <div className="flex items-center justify-between bg-gray-700 px-3 py-1">
        <span className="font-mono text-[13px] text-gray-100">{lang}</span>
        <MessageActions>
          <MessageActions.Collapse
            isCollabsable={isCollapsable}
            isCollapsed={isCollapsed}
            onToggleCollapse={onToggleCollapse}
          />
          <MessageActions.Copy prompt={prompt} />
        </MessageActions>
      </div>
      <motion.div
        ref={domNode}
        animate={{ height: isCollapsable && isCollapsed ? "200px" : "auto" }}
        transition={{ height: { duration: 0.2 } }}
        className="relative w-full bg-black"
      >
        <Prism
          children={prompt.replace(/\n$/, "")}
          style={coldarkDark}
          language={lang === "code block" ? "javascript" : lang}
          showLineNumbers
          PreTag="pre"
          customStyle={{
            margin: 0,
            padding: "12px 0px",
            background: "black",
          }}
        />
        {isCollapsable ? (
          <div
            className={clsx(
              "absolute left-0 top-0 w-full h-full bg-black/50 duration-200",
              isCollapsed
                ? "opacity-100 pointer-events-auto z-50"
                : "opacity-0 pointer-events-none"
            )}
          >
            <div
              onClick={onToggleCollapse}
              className="w-full h-full grid place-items-center cursor-pointer text-secondary"
            >
              <div className="flex items-center gap-2 bg-primary rounded-full px-2 py-1">
                <p className="font-medium text-xs">Click to expand</p>
                <BsArrowsExpand className="w-5 h-5" />
              </div>
            </div>
          </div>
        ) : null}
      </motion.div>
    </div>
  );
}

export default SyntaxHighlighter;
