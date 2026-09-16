import { ConfigProvider } from "antd";
import React from "react";

function AntdProvider({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        components: {
          Tooltip: {
            zIndexBase: "32000 !important" as any,
            zIndexPopupBase: "32000 !important" as any,
            zIndexPopup: "32000 !important" as any,
          },
          Image: {
            zIndexBase: 25000,
            zIndexPopup: 25000,
            zIndexPopupBase: 25000,
          },
          Input: {
            colorBgTextHover: "hsl(var(--interactive-secondary-hover))",
            activeBg: "hsl(var(--interactive-secondary-hover))",
            activeBorderColor: "hsl(var(--border-primary))",
            hoverBorderColor: "hsl(var(--border-primary))",
            hoverBg: "hsl(var(--interactive-secondary-hover))",
            activeShadow: "none",
            colorText: "hsl(var(--text-primary))",
            colorTextPlaceholder: "hsl(var(--text-muted))",
            colorErrorBorder: "hsl(var(--feedback-error))",
          },
          Switch: {
            colorBgBase: "hsl(var(--text-muted))",
            colorPrimary: "hsl(var(--text-muted))",
            colorPrimaryHover: "hsl(var(--interactive-secondary-hover))",
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}

export default AntdProvider;
