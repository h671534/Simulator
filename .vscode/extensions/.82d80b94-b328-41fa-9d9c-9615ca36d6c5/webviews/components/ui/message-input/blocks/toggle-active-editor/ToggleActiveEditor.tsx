import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { Switch } from "antd";

function ToggleActiveEditor() {
  const isActiveEditorEnabled = useChatSettings(
    (state) => state.isActiveEditorEnabled
  );

  const setIsActiveEditorEnabled = useChatSettings(
    (state) => state.setIsActiveEditorEnabled
  );

  function onChange(checked: boolean) {
    setIsActiveEditorEnabled(checked);
  }

  return (
    <div className="flex items-center justify-between flex-wrap gap-2">
      <p className="text-text-primary font-medium text-sm">Current Editor</p>

      <Switch checked={isActiveEditorEnabled} onChange={onChange} />
    </div>
  );
}

export default ToggleActiveEditor;
