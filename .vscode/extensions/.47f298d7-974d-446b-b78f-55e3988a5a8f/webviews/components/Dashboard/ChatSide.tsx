import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { ApiError } from "../../api/apiError";
import { stream_continue_conversation } from "../../api/conversations";
import { GetMe } from "../../api/users";
import { useDashboardPageContext } from "../../context/DashboardPageContext";
import { usePromptLibrary } from "../../context/PromptLibraryContext";
import { useReferMessageContext } from "../../context/ReferMessageContext";
import useUserQuery from "../../hooks/useUserQuery";
import { Conversation, Message } from "../../types";
import ChatInput from "../ChatInput/ChatInput";
import UserQuota from "../ChatInput/UserQuota";
import Messages from "./Messages/Messages";

interface Props {
  con: Conversation;
}

interface BuildMessageArgs {
  prompt: string;
  media_url?: string;
  title: string | null;
  meta: string | null;
}

function ChatSide({ con }: Props) {
  const [error, setError] = useState<null | ApiError>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [conversation, setConversation] = useState(con);
  const client = useQueryClient();

  const { item: promptItem, resetPrompt } = usePromptLibrary();
  const { referMessage, setReferMessage } = useReferMessageContext();

  useEffect(() => {
    setConversation(con);
  }, [con]);

  const ctrl = useRef(new AbortController());

  const { data: me } = useUserQuery();

  const { dashboardPage } = useDashboardPageContext();

  function buildTempMessages({
    prompt,
    media_url,
    title,
    meta,
  }: BuildMessageArgs): Message[] {
    const conId = crypto.randomUUID();
    const user_id = me?.profile?.id as string;
    return [
      {
        created_at: new Date().toISOString(),
        prompt,
        role_type: "USER",
        conversation_id: conId,
        id: crypto.randomUUID(),
        user_id,
        media_url,
        title: title ?? null,
        meta,
      },
      {
        created_at: new Date().toISOString(),
        prompt: "",
        role_type: "BOT",
        conversation_id: conId,
        id: crypto.randomUUID(),
        user_id,
        title: null,
        meta: null,
      },
    ];
  }

  function onMessage(message: string, media_url?: string, meta?: string) {
    let metaValue = meta ? JSON.parse(meta) : null;

    if (promptItem) {
      const placeholderIndex = promptItem.prompt.indexOf("$[{userInput}]");
      metaValue = metaValue ?? {};
      metaValue.userPromptIndex = {
        start: placeholderIndex,
        end: placeholderIndex + message.length,
      };
      metaValue.promptLibraryItemId = promptItem.id;

      message = promptItem.prompt.replace("$[{userInput}]", message);
      resetPrompt();
    }

    metaValue = metaValue ? JSON.stringify(metaValue) : null;

    // Reset
    setReferMessage(null);

    setIsLoading(true);
    let tempCon: Conversation = {
      ...conversation,
      messages: [
        ...conversation.messages,
        ...buildTempMessages({
          prompt: message,
          media_url,
          title: referMessage?.title ?? null,
          meta: metaValue,
        }),
      ],
    };

    setConversation(tempCon);

    stream_continue_conversation(
      dashboardPage.payload?.conId as string,
      {
        message,
        prompt_title: referMessage?.prompt,
        signal: ctrl.current.signal,
        media_url,
        message_meta: metaValue,
      },
      {
        onConversation(con) {
          tempCon = {
            ...tempCon,
            messages: [...tempCon.messages.slice(0, -2), ...con.messages],
          };
          setConversation(tempCon);
        },
        onChunk(chunk) {
          if (!tempCon) return null;
          const botMsg = tempCon.messages.at(-1) as Message;
          const messages = [
            ...tempCon.messages.slice(0, -1),
            { ...botMsg, prompt: botMsg?.prompt + chunk },
          ];
          tempCon = {
            ...tempCon,
            messages,
          };
          setConversation(tempCon);
        },
        onDone() {
          if (!tempCon) return;
          // Update current quota
          incrUserQuota();
          // update cache
          updateConversationCache(tempCon);
        },
      }
    )
      .catch((err: ApiError) => {
        if (err.message.includes("aborted")) return;
        setError(err);
      })
      .finally(() => {
        if (ctrl.current.signal.aborted) {
          ctrl.current = new AbortController();
        }
        setIsLoading(false);
      });
  }

  function updateConversationCache(con: Conversation) {
    client.setQueryData<Conversation>(["conversations", con.id], con);
  }

  function incrUserQuota() {
    client.setQueryData<GetMe>(["user", "me"], (me) => {
      if (!me) return me;
      return {
        ...me,
        quotas: me.quotas.map((quota) => {
          if (quota.name === conversation.model) {
            return {
              ...quota,
              current: quota.current + 1,
            };
          }

          return quota;
        }),
      };
    });
  }

  const onStop = () => {
    ctrl.current.abort();
  };

  useEffect(() => {
    return () => {
      onStop();
      ctrl.current = new AbortController();
    };
  }, []);

  return (
    <>
      <Messages isLoading={isLoading} conversation={conversation} />
      <ChatInput
        onMessage={onMessage}
        onStop={onStop}
        isLoading={isLoading}
        error={error}
        canBeStopped={isLoading}
        enableImageUpload
        enablePromptLibrary
        enableMicrophone
        footer={
          me == null ? (
            <div className="w-12 h-5 bg-gray-500 rounded animate-pulse"></div>
          ) : (
            <UserQuota me={me} />
          )
        }
      />
    </>
  );
}

export default ChatSide;
