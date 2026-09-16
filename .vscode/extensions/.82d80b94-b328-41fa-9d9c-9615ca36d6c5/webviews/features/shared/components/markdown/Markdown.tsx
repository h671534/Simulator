// @ts-ignore
import ReactMarkdown from "react-markdown";

import { Prism as Highlighter } from "react-syntax-highlighter";
// @ts-ignore
import remarkGfm from "remark-gfm";

import { useTheme } from "@/core/context/ThemeContext";
import {
  vs,
  vscDarkPlus,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import PreElement from "./PreElement";
import Table from "./Table";
interface Props {
  text: string;
}

function Markdown({ text }: Props) {
  const { theme } = useTheme();

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      className="prose prose-sm max-w-full text-text-primary w-full prose-h1:text-[1.6em]
      prose-headings:text-text-primary prose-p:text-text-primary prose-a:text-interactive-primary prose-hr:border-border-muted"
      components={{
        pre({ children }) {
          return <pre className="w-ful min-w-0 not-prose">{children}</pre>;
        },

        code({ node, className, children, lang, ref, ...props }) {
          const match = /language-(\w+)/.exec(className || "") || [];
          const content = String(children);

          const inline =
            node &&
            node.position &&
            node.position.start.line === node.position.end.line;

          return inline ? (
            <code className="code-block not-prose">
              {(Array.isArray(children) ? children : [children]).map(
                (child) => {
                  const key = child?.toString();
                  return (
                    <span key={key} className="font-semibold">
                      {child}
                    </span>
                  );
                }
              )}
            </code>
          ) : (
            <PreElement prompt={content} lang={match[1] || "code block"}>
              <Highlighter
                {...props}
                children={content.replace(/\n$/, "")}
                style={theme === "dark" ? vscDarkPlus : vs}
                language={match[1] || "javascript"}
                PreTag="pre"
                customStyle={{
                  margin: 0,
                  borderRadius: "0 0 0.375rem",
                  fontSize: "14px",
                  background: "hsl(var(--surface-primary))",
                  border: "none",
                }}
              />
            </PreElement>
          );
        },
        table({ children }) {
          return (
            <div className="my-4 overflow-x-auto rounded-lg border border-border">
              <Table>{children}</Table>
            </div>
          );
        },
        tr({ children }) {
          return <tr className="odd:bg-surface-secondary">{children}</tr>;
        },
        a(props) {
          return <a {...props} target="_blank" />;
        },
        strong({ children, ...props }) {
          return (
            <span
              className="font-semibold text-text-primary not-prose"
              {...props}
            >
              {children}
            </span>
          );
        },
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

export default Markdown;
