import { STORAGE_PREFIX } from "@/lib/constants";
import { create } from "zustand";

interface Store {
  orgId: string;
  setOrgId: (orgId: string) => void;
}

export const useCurrentOrganization = create<Store>((set) => ({
  orgId: localStorage.getItem(`${STORAGE_PREFIX}current_organization`) ?? "",
  setOrgId(orgId) {
    if (orgId)
      localStorage.setItem(`${STORAGE_PREFIX}current_organization`, orgId);
    else localStorage.removeItem(`${STORAGE_PREFIX}current_organization`);

    set({ orgId });
  },
}));
