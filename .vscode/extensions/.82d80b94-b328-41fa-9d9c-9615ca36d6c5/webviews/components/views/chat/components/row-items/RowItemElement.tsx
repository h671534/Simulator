import { OpenAIModels } from "@/lib/types";
import { RowItem } from "@/lib/types/ui.types";
import { memo } from "react";
import Message from "../message-bubble/Message";

interface Props {
  rowItem: RowItem;
  model: OpenAIModels;
}

function RowItemElement({ rowItem, model }: Props) {
  if (rowItem.type === "message") {
    return <Message model={model} msg={rowItem.data} />;
  }

  if (rowItem.type === "error") {
    return (
      <p className="mt-6 last-of-type:mb-6">{JSON.stringify(rowItem.data)}</p>
    );
  }

  if (rowItem.type === "ads") {
    return (
      <p className="mt-6 last-of-type:mb-6 text-sm text-gray-500 text-center">
        {rowItem.data.text}
      </p>
    );
  }

  return null;
}

export default memo(RowItemElement);
