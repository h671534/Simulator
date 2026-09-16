import { Button } from "@/components/ui/button";
import { useModalStore } from "@/lib/store/modalStore";
import { useState } from "react";

function ConfirmModal() {
  const onClose = useModalStore((state) => state.onClose);
  const data = useModalStore((state) => state.data);
  const isOpen = useModalStore((state) => state.isDialogOpen);

  const [loading, setLoading] = useState(false);

  const isModalOpen = isOpen && data?.type === "confirm";

  function onCancel() {
    if (!isModalOpen) return;
    if (data.onCancel) data.onCancel();
    onClose();
  }

  async function onConfirm() {
    if (!isModalOpen) return;
    try {
      setLoading(true);
      await data.onSuccess();
      onClose();
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }

  if (!isModalOpen) return null;

  return (
    <div className="bg-surface-secondary rounded-xl flex flex-col p-4 w-[min(100vw,400px)] mx-auto">
      <h2 className="text-text-primary text-lg font-semibold">Confirm</h2>
      <p className="text-text-muted text-sm mt-2">{data.title}</p>

      <div className="flex items-center justify-end gap-2 mt-6">
        <Button
          onClick={onCancel}
          variant="secondary"
          className="p-1 px-4 text-sm"
        >
          No
        </Button>
        <Button
          onClick={onConfirm}
          className="p-1 px-4 text-sm"
          disabled={loading}
        >
          Confirm
        </Button>
      </div>
    </div>
  );
}

export default ConfirmModal;
