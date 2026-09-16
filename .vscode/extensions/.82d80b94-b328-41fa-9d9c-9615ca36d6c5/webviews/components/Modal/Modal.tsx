import { useModalStore } from "@/lib/store/modalStore";
import { AnimatePresence } from "framer-motion";
import DialogContainer from "./dialog-container";
import DialogContent from "./dialog-content";
import DialogOverlay from "./dialog-overlay";
import BulkImageUploadModal from "./modals/bulk-image-upload/bulk-image-upload-modal";
import ConfirmModal from "./modals/confirm/ConfirmModal";
import EditConversationTitleModal from "./modals/edit-conversation-title/EditConversationTitleModal";
import ErrorModal from "./modals/ErrorModal";
import ImageCropModal from "./modals/image-crop/ImageCropModal";

function Modal() {
  const isOpen = useModalStore((state) => state.isOpen);
  const closeDialog = useModalStore((state) => state.onCloseDialog);

  return (
    <AnimatePresence initial={false} onExitComplete={() => closeDialog()}>
      {isOpen ? (
        <DialogContainer>
          <DialogOverlay />
          <DialogContent>
            <ImageCropModal />
            <BulkImageUploadModal />
            <ErrorModal />

            <ConfirmModal />
            <EditConversationTitleModal />
          </DialogContent>
        </DialogContainer>
      ) : null}
    </AnimatePresence>
  );
}

export default Modal;
