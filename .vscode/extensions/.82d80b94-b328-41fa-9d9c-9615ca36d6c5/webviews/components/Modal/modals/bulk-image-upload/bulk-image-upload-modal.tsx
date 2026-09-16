import { useModalStore } from "@/lib/store/modalStore";
import BulkImageUpload from "./bulk-image-upload";

function BulkImageUploadModal() {
  const data = useModalStore((state) => state.data);

  if (data?.type !== "bulkImageUpload") return null;

  return <BulkImageUpload {...data} />;
}

export default BulkImageUploadModal;
