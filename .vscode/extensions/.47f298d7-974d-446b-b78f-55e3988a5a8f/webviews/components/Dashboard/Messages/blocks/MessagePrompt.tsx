import { memo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import clsx from "../../../../utils/clsx";
import { postVsMessage } from "../../../../vscodeApi";
import QuestionsDisplay from "./QuestionsDisplay";
import SyntaxHighlighter from "./SyntaxHighlighter";
import Table from "./Table";

interface Props {
  isDocumentMessage?: boolean;
  isLoading?: boolean;
  text: string;
}

export interface ResponseJson {
  summary: string;
  questions: { question: string; answer: string }[];
}

function getJSON(str: string): ResponseJson | null {
  try {
    return JSON.parse(str);
  } catch (error) {
    return null;
  }
}

function MessagePrompt({ text, isDocumentMessage, isLoading }: Props) {
  const trimNewLines = (input: any[]) => {
    try {
      let l = 0,
        r = input.length - 1;
      while (input[l] === "\n" || input[r] === "\n") {
        if (input[l] === "\n") l++;
        if (input[r] === "\n") r--;
      }

      return input.slice(l, r + 1);
    } catch (error) {
      return input;
    }
  };

  const listClasses = "flex flex-col gap-2 marker:font-semibold list-inside";

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ className, children, lang, ...props }) {
          const match = /language-(\w+)/.exec(className || "");

          if (!match && String(children).split("\n").length < 5)
            return (
              <code className="font-mono font-medium !py-0.5 !px-1">
                {children}
              </code>
            );

          if (isDocumentMessage && match && match[1] === "json") {
            const json = getJSON(children as string);
            const shouldDisplayQuestions =
              json != null && json.summary && json.questions;

            if (shouldDisplayQuestions) {
              return <QuestionsDisplay json={json} />;
            }
          }

          return (
            <SyntaxHighlighter
              prompt={String(children)}
              isLoading={!!isLoading}
              lang={match ? match[1] : "code block"}
            />
          );
        },
        a({ children, href }) {
          return (
            <span
              className="duration-200 text-blue-400 hover:text-blue-200 inline-block cursor-pointer"
              onClick={() =>
                postVsMessage({
                  type: "openExternal",
                  id: crypto.randomUUID(),
                  args: [{ target: href }],
                })
              }
            >
              {children}
            </span>
          );
        },
        li({ children }) {
          if (!children) return <></>;
          return (
            <li className="[&_p]:inline [&>*]:py-2 text-sm text-primary">
              {trimNewLines(children)}
            </li>
          );
        },
        ol({ start, children }) {
          if (!children) return <></>;
          return (
            <ol
              start={start || 1}
              className={clsx(
                listClasses,
                "[&_ul]:ml-2.5 [&_ol]:ml-2.5 list-decimal"
              )}
            >
              {children}
            </ol>
          );
        },
        ul({ children }) {
          if (!children) return <></>;
          return (
            <ul className={clsx(listClasses, "[&_ul]:ml-2.5 list-disc")}>
              {children}
            </ul>
          );
        },
        p({ children }) {
          return <p className="text-sm text-primary">{children}</p>;
        },
        table({ children }) {
          return <Table>{children}</Table>;
        },
        tr({ children }) {
          return <tr className="odd:bg-white">{children}</tr>;
        },
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

export default memo(MessagePrompt);
