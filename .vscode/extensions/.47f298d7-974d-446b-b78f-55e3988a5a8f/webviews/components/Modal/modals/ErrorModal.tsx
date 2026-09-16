import Error from "@/components/ui/errors/Error";
import { useModalStore } from "@/store/modalStore";

function ErrorModal() {
  const onClose = useModalStore((state) => state.onClose);
  const data = useModalStore((state) => state.data);
  const isOpen = useModalStore((state) => state.isDialogOpen);

  const isModalOpen = isOpen && data?.type === "errorModal";

  if (!isModalOpen || data.error === null) return null;

  return <Error error={data.error} onClose={onClose} />;
}

export default ErrorModal;
