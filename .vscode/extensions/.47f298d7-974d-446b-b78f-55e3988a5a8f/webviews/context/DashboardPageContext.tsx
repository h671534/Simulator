import {
  PropsWithChildren,
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

export type DashboardPages =
  | "chatWithAI"
  | "documentReader"
  | "imageGeneration";

interface DashboardPageContext {
  dashboardPage: { page: DashboardPages; payload: null | Record<string, any> };
  onPageChange: (
    page: DashboardPages,
    payload?: Record<string, any> | null
  ) => void;
}

const DashboardPageContext = createContext<DashboardPageContext>({
  dashboardPage: { page: "chatWithAI", payload: null },
  onPageChange: () => null,
});

const DashboardPageProvider = ({ children }: PropsWithChildren) => {
  const [dashboardPage, setDashboardPage] = useState<
    DashboardPageContext["dashboardPage"]
  >({
    page: "chatWithAI",
    payload: null,
  });

  function onPageChange(
    page: DashboardPages,
    payload?: Record<string, any> | null
  ) {
    setDashboardPage({
      page,
      payload: payload ?? null,
    });
  }

  const value = useMemo(
    () => ({ onPageChange, dashboardPage }),
    [dashboardPage]
  );

  return (
    <DashboardPageContext.Provider value={value}>
      {children}
    </DashboardPageContext.Provider>
  );
};

export const useDashboardPageContext = () => useContext(DashboardPageContext);
export default DashboardPageProvider;
