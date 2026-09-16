import { ApiError } from "@/api/apiError";
import { AWSImageReturnPayloadWithFile } from "@/types";
import { create } from "zustand";

export interface ImageCropModalData {
  type: "imageCropModal";
  file: File | null;
  enabledAllAnchors?: boolean;
  cropFeature?: { enableAllAnchors?: boolean };
  onSetPicture: (payload: AWSImageReturnPayloadWithFile) => void;
}

export interface ErrorModalData {
  type: "errorModal";
  error: ApiError | null;
}

type ModalData = ImageCropModalData | ErrorModalData;

interface State {
  isOpen: boolean;
  isDialogOpen: boolean;
  data: null | ModalData;
}

interface Actions {
  onOpen(data: ModalData): void;
  onClose(): void;
  onCloseDialog(): void;
}

export const useModalStore = create<State & Actions>((set, get) => ({
  isOpen: false,
  isDialogOpen: false,
  data: null,
  onOpen(data) {
    set((state) => ({ ...state, isOpen: true, isDialogOpen: true, data }));
  },
  onClose() {
    set((state) => ({ ...state, isOpen: false }));
  },
  onCloseDialog() {
    set((state) => ({ ...state, isDialogOpen: false, data: null }));
  },
}));
