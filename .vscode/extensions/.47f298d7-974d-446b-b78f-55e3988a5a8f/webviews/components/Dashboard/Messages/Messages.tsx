import { PropsWithChildren } from "react";
import { BsStars } from "react-icons/bs";
import { quotaHeaderMap } from "../../../constants";
import useUserQuery from "../../../hooks/useUserQuery";
import { Conversation } from "../../../types";
import Message from "./Message";
import MessengerLayout from "./MessengerLayout";

interface Props extends PropsWithChildren {
  conversation: Conversation;
  isLoading: boolean;
}

function Messages({ conversation, isLoading }: Props) {
  const { data: me } = useUserQuery();

  return (
    <MessengerLayout isStreamRunning={isLoading} conversation={conversation}>
      <div className="flex items-center justify-center my-3 gap-2">
        <BsStars className="w-4 h-4 text-primary" />
        <h2 className="font-semibold text-lg text-primary">
          {quotaHeaderMap[conversation.model]}
        </h2>
      </div>
      {(conversation.messages || []).map((message) => {
        return (
          <Message
            key={message.id}
            isLoading={isLoading}
            user={me?.profile}
            msg={message}
          />
        );
      })}
    </MessengerLayout>
  );
}

export default Messages;
