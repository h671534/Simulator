import Toast from "@/components/ui/toasts/Toast";
import { createRoot } from "react-dom/client";
import Modal from "../components/Modal/Modal";
import "../index.css";
import AntdConfigProvider from "../providers/AntdConfigProvider";
import ContextProviders from "../providers/ContextProviders";
import QueryProvider from "../providers/QueryProvider";
import MainScreen from "./MainScreen";

const root = document.getElementById("root") as HTMLElement;

createRoot(root).render(
  <QueryProvider>
    <ContextProviders>
      <AntdConfigProvider>
        <MainScreen />
        <Modal />
        <Toast />
      </AntdConfigProvider>
    </ContextProviders>
  </QueryProvider>
);
