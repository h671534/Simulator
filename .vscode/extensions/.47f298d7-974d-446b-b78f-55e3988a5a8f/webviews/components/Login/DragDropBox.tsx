import {
  ChangeEventHandler,
  DragEventHandler,
  PropsWithChildren,
  useId,
  useState,
} from "react";
import clsx from "../../utils/clsx";

interface Props extends PropsWithChildren {
  handleDrop: DragEventHandler<HTMLLabelElement>;
  handleChange: ChangeEventHandler<HTMLInputElement>;
  containerClassname: string;
  accepts: string;
}

function DragDropBox({
  handleChange,
  handleDrop,
  accepts,
  containerClassname,
  children,
}: Props) {
  const inputId = useId();

  const [isDropping, setIsDropping] = useState(false);

  const leave = () => setIsDropping(false);
  const over = () => setIsDropping(true);

  return (
    <label
      className={clsx(
        "bg-primary border-dashed border-2 border-white rounded cursor-pointer",
        "text-gray-800 duration-200 hover:bg-hover hover:text-primary",
        isDropping && "hover:bg-hover animate-pulse",
        containerClassname
      )}
      htmlFor={inputId}
      onDragLeave={leave}
      onDragOver={(e) => {
        e.preventDefault();
        over();
      }}
      onDrop={(e) => {
        handleDrop(e);
        leave();
      }}
    >
      <input
        type="file"
        accept={accepts}
        className="hidden"
        id={inputId}
        key={Math.random()}
        onChange={handleChange}
      />

      {children}
    </label>
  );
}

export default DragDropBox;
