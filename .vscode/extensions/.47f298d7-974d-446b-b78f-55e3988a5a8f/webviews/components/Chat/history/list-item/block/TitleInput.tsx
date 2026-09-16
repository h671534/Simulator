import { ChangeEvent, FormEvent } from "react";

interface Props {
  onSubmit: (e: FormEvent) => void;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  value: string;
}

function TitleInput({ onSubmit, onChange, value }: Props) {
  return (
    <form onSubmit={onSubmit}>
      <input
        value={value}
        onChange={onChange}
        onClick={(e) => e.stopPropagation()}
        className="block w-full rounded border bg-transparent p-1 text-sm text-secondary outline-0
              duration-100 valid:border-gray-500 invalid:border-red-500 max-w-[500px]"
        required
        placeholder="Type conversation title"
      />
    </form>
  );
}

export default TitleInput;
