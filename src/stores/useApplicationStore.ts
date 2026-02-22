import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface ApplicationState {
  appliedIds: number[];
  hasApplied: (jobId: number) => boolean;
  markApplied: (jobId: number) => void;
}

export const useApplicationStore = create<ApplicationState>()(
  devtools(
    (set, get) => ({
      appliedIds: [],
      hasApplied: (jobId: number) => get().appliedIds.includes(jobId),
      markApplied: (jobId: number) =>
        set((s) => ({
          appliedIds: Array.from(new Set([...s.appliedIds, jobId])),
        })),
    }),
    { name: "application-store-devtools" },
  ),
);

export default useApplicationStore;
