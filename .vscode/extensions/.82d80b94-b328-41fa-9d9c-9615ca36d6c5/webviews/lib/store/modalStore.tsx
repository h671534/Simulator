import GetBot, { IGeneratedImageSettings } from "@/lib/types/app.types";
import { ReactNode } from "react";
import { create } from "zustand";
import { ApiError } from "../error/ApiError";

export interface ImageDownloadModalData {
  type: "imageDownloadModal";
  src: string;
  generatedImage: GetBot.GeneratedImage;
}

export interface ImageCropModalData {
  type: "imageCropModal";
  file: File | null;
  cropFeature?: { enableAllAnchors?: boolean };
  onSetPicture: (args: { media: GetBot.Media }) => void;
}

export interface BulkImageUploadModalData {
  type: "bulkImageUpload";
  files: File[];
  onUploadComplete: (media: GetBot.Media[]) => void;
  onClose?: () => void;
}

export interface ImageGenerationSettingsModalData {
  type: "imageGenerationSettingsModal";
  onSaveSettings(settings: Omit<IGeneratedImageSettings, "prompt">): void;
  savedSettings: Omit<IGeneratedImageSettings, "prompt">;
}

export interface ErrorModalData {
  type: "errorModal";
  error: ApiError | null;
}

export interface InviteUserModalData {
  type: "inviteUser";
  orgId: string;
}

export interface OrgMembersModalData {
  type: "organizationMembers";
  orgId: string;
}

export interface OrgSettingsModalData {
  type: "organizationSettingsModal";
  orgId: string;
}

export interface OrgInvitationsData {
  type: "organizationInvitations";
  orgId: string;
}

export interface CreateOrgModalData {
  type: "createOrganization";
}

export interface ConfirmModalData {
  type: "confirm";
  title: ReactNode;
  onSuccess: () => void | Promise<void>;
  onCancel?: () => void;
}

export interface EditModalData {
  type: "editConversationTitle";
  data: {
    title: string;
  };
  onSuccess: (title: string) => void | Promise<void>;
  onCancel?: () => void;
}

export interface MyInvitationsModal {
  type: "myInvitations";
}

export type ModalData =
  | ImageDownloadModalData
  | ImageCropModalData
  | BulkImageUploadModalData
  | ConfirmModalData
  | EditModalData
  | CreateOrgModalData
  | MyInvitationsModal
  | InviteUserModalData
  | OrgMembersModalData
  | OrgInvitationsData
  | OrgSettingsModalData
  | ImageGenerationSettingsModalData
  | ErrorModalData;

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
