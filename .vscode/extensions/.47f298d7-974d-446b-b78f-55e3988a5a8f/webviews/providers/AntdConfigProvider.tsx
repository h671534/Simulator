import { ConfigProvider, theme } from "antd";
import { PropsWithChildren } from "react";

function AntdConfigProvider({ children }: PropsWithChildren) {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        components: {
          Tooltip: {
            zIndexBase: 25000,
            zIndexPopup: 25000,
            zIndexPopupBase: 25000,
          },
          Dropdown: {
            zIndexBase: 24000,
            zIndexPopup: 24000,
            zIndexPopupBase: 24000,
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}

export default AntdConfigProvider;
