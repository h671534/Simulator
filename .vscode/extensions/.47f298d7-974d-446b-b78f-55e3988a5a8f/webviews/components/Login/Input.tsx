import React, { InputHTMLAttributes, forwardRef } from "react";
import clsx from "../../utils/clsx";

interface Props
  extends InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  title: string;
  textField?: "input" | "textarea";
}

const Input = ({ title, textField = "input", ...props }: Props, ref: any) => {
  const isEmpty = String(props.value).replace(/\n/gi, "") === "";

  return (
    <fieldset className="group relative w-full">
      <legend
        className={clsx(
          "absolute rounded px-2 text-sm transition-[left,top] duration-200",
          "group-focus-within:left-3 group-focus-within:top-0 group-focus-within:z-10",
          "group-focus-within:-translate-y-1/2 group-focus-within:bg-white",
          "group-focus-within:text-gray-900",
          isEmpty
            ? "pointer-events-none left-2 top-3 bg-transparent text-gray-300"
            : "left-3 top-0 z-10 -translate-y-1/2 bg-white text-gray-900"
        )}
      >
        {title}
      </legend>
      {textField === "input" ? (
        <input
          {...props}
          className={clsx(
            "h-full w-full p-3 text-sm outline-none transition-[color,border] duration-200",
            "border border-gray-200 bg-white rounded",
            "placeholder:text-sm placeholder:duration-200",
            "focus:border-gray-400 focus:placeholder:opacity-0",
            "disabled:text-gray-400",
            props.className
          )}
          {...(ref ? { ref } : {})}
        />
      ) : (
        <textarea
          {...props}
          className={clsx(
            "h-full w-full p-3 text-sm outline-none transition-[color,border] duration-200",
            "border border-gray-200 bg-white rounded",
            "placeholder:text-sm placeholder:duration-200",
            "focus:border-gray-400 focus:placeholder:opacity-0",
            "disabled:text-gray-400",
            props.className
          )}
          {...(ref ? { ref } : {})}
        />
      )}
    </fieldset>
  );
};

export default React.memo(
  forwardRef(Input),
  (prev, next) => prev.value === next.value
);
