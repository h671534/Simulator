import { useModalStore } from "@/store/modalStore";
import { AnimatePresence } from "framer-motion";
import ModalBackdrop from "./ModalBackdrop";
import ModalContainer from "./ModalContainer";
import ModalDialog from "./ModalDialog";
import ErrorModal from "./modals/ErrorModal";
import ImageCropModal from "./modals/image-crop/ImageCropModal";

function Modal() {
  const isOpen = useModalStore((state) => state.isOpen);
  const closeDialog = useModalStore((state) => state.onCloseDialog);

  return (
    <AnimatePresence initial={false} onExitComplete={() => closeDialog()}>
      {isOpen ? (
        <ModalContainer>
          <ModalBackdrop>
            <ModalDialog>
              <ImageCropModal />
              <ErrorModal />
            </ModalDialog>
          </ModalBackdrop>
        </ModalContainer>
      ) : null}
    </AnimatePresence>
  );
}

export default Modal;
