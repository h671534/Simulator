import Modal from "@/components/Modal/Modal";
import Toast from "@/components/ui/toasts/Toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import ThemeProvider from "@/core/context/ThemeContext";
import ScreenRouter from "@/pages/ScreenRouter";
import AntdProvider from "@/providers/AntdProvider";
import QueryProvider from "@/providers/QueryProvider";
import { Toaster } from "sonner";

function RootLayout() {
  return (
    <ThemeProvider>
      <TooltipProvider delayDuration={0}>
        <QueryProvider>
          <AntdProvider>
            <div className="w-screen h-screen overflow-hidden">
              <ScreenRouter />
              <Modal />
              {/* TODO: Use sonner for toast */}
              <Toast />
              <Toaster position="top-right" closeButton />
            </div>
          </AntdProvider>
        </QueryProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default RootLayout;
