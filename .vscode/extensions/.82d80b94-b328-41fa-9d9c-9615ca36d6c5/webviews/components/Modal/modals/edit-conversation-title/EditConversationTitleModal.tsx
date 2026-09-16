import { Button } from "@/components/ui/button";
import Input from "@/components/ui/Input";
import { useModalStore } from "@/lib/store/modalStore";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";

function EditConversationTitleModal() {
  const onClose = useModalStore((state) => state.onClose);
  const data = useModalStore((state) => state.data);
  const isOpen = useModalStore((state) => state.isDialogOpen);

  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const isModalOpen = isOpen && data?.type === "editConversationTitle";

  function onCancel() {
    if (!isModalOpen) return;
    if (data.onCancel) data.onCancel();
    onClose();
  }

  async function onConfirm(e: FormEvent) {
    e.preventDefault();

    if (!isModalOpen) return;

    if (title.trim() === "") {
      setError("Minimum 1 character is required");
      return;
    }

    try {
      setLoading(true);
      await data.onSuccess(title);
      onClose();
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }

  function onChange(e: ChangeEvent<HTMLInputElement>) {
    if (error) setError("");
    setTitle(e.target.value);
  }

  useEffect(() => {
    if (isModalOpen) {
      setTitle(data.data.title);
    }
  }, [data]);

  if (!isModalOpen) return null;

  return (
    <div className="bg-surface-secondary rounded-xl flex flex-col p-4 w-[min(100vw,400px)] mx-auto">
      <h2 className="text-text-primary text-lg font-medium mb-6">
        Edit conversation title
      </h2>

      <form onSubmit={onConfirm} className="flex flex-col gap-6">
        <Input
          type="text"
          value={title}
          onChange={onChange}
          placeholder="Type title"
          className="h-10 text-md"
        />

        {error && <span className="text-sm text-text-error">{error}</span>}

        <div className="flex justify-end gap-2">
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            Submit
          </Button>
        </div>
      </form>
    </div>
  );
}

export default EditConversationTitleModal;
