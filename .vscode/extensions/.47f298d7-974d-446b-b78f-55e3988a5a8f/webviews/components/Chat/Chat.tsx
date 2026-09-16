import { getConversationMessagesApi } from "@/api/conversations";
import { useChatImageStore } from "@/store/chatInput/chatImageStore";
import { useSelectedModelStore } from "@/store/chatInput/selectedModelStore";
import { useModalStore } from "@/store/modalStore";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { ApiError } from "../../api/apiError";
import { GetMe } from "../../api/users";
import { useDashboardPageContext } from "../../context/DashboardPageContext";
import { usePromptLibrary } from "../../context/PromptLibraryContext";
import { useReferMessageContext } from "../../context/ReferMessageContext";
import useChatStream from "../../hooks/useChatStream";
import useUserQuery from "../../hooks/useUserQuery";
import {
  Conversation,
  ConversationType,
  Message,
  OpenAIModels,
  VsCodeMessage,
} from "../../types";
import sendMessageToVsCode from "../../utils/sendMessageToVsCode";
import OpenAIModelSelection from "../ChatInput/OpenAIModel/OpenAIModelSelection";
import UserQuota from "../ChatInput/UserQuota";
import MessageExamples from "../Dashboard/MessageExamples/MessageExamples";
import Messages from "../Dashboard/Messages/Messages";
import PageContainer from "../ui/container/PageContainer";
import ScreenLoadingDisplay from "../ui/ScreenLoadingDisplay";
import ChatBottom from "./ChatBottom";

interface BuildMessageArgs {
  user_id: string;
  prompt: string;
  media_url: string | null;
  model: OpenAIModels;
  title: string | null;
  meta: string | null;
  conversation_id?: string;
}

function Chat() {
  const [chat, setChat] = useState<Conversation | null>(null);

  const client = useQueryClient();

  const { item: promptItem, resetPrompt } = usePromptLibrary();
  const { referMessage, setReferMessage } = useReferMessageContext();

  const openModal = useModalStore((state) => state.onOpen);

  const { data: me } = useUserQuery();

  const { dashboardPage, onPageChange } = useDashboardPageContext();

  const model = useSelectedModelStore((state) => state.model);

  const conversationQuery = useQuery({
    queryKey: ["conversations", dashboardPage.payload?.chatId],
    queryFn: async ({ signal }) => {
      const data = await getConversationMessagesApi(
        dashboardPage.payload?.chatId,
        signal as AbortSignal
      );
      setChat(data);
      tempCon.current = data;

      return data;
    },
    enabled: false,
  });

  const tempCon = useRef<null | Conversation>(null);

  const chatImage = useChatImageStore((state) => state.image);
  const setChatImage = useChatImageStore((state) => state.setImage);

  const chatStream = useChatStream({
    onChunk,
    onConversation,
    onDone,
    onError,
  });

  function onError(error: ApiError) {
    if (error.message.includes("aborted")) return;
    openModal({
      type: "errorModal",
      error,
    });
  }

  function updateTempCon(c: Conversation): Conversation | null {
    if (!tempCon.current) return null;

    return {
      ...c,
      id: c?.id,
      messages: tempCon.current.messages.slice(0, -2).concat(c.messages),
    };
  }

  function onChunk(chunk: string) {
    if (!tempCon.current) return null;
    const botMsg = tempCon.current.messages.at(-1);
    const messages = [
      ...tempCon.current.messages.slice(0, -1),
      { ...botMsg, prompt: botMsg?.prompt + chunk } as Message,
    ];
    tempCon.current = { ...tempCon.current, messages };
    setChat(tempCon.current);
  }

  function onConversation(conversation: Conversation) {
    tempCon.current = updateTempCon(conversation);
    setChat(conversation);
  }

  function onDone() {
    if (!tempCon.current) return;
    incrUserQuota();
    updateConversationCache(tempCon.current);
    if (dashboardPage.payload?.chatId) return;

    onPageChange("chatWithAI", { chatId: tempCon.current.id });
  }

  function onMessage(message: string, meta?: string) {
    if (!me) return;

    let metaValue: any = meta ? JSON.parse(meta) : null;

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

    const empty = createEmptyMessages({
      media_url: chatImage || null,
      model,
      prompt: message,
      user_id: me.profile.id as string,
      title: referMessage?.prompt ?? null,
      meta: metaValue,
      conversation_id: tempCon.current?.id,
    });

    const conversation_id = tempCon.current?.id;

    tempCon.current =
      tempCon.current === null
        ? empty
        : {
            ...tempCon.current,
            messages: [...tempCon.current.messages, ...empty.messages],
          };

    setChat(tempCon.current);

    const conversationType: ConversationType = "vscode";

    // Reset
    setReferMessage(null);
    setChatImage(null);

    chatStream.start({
      message,
      media_url: chatImage ?? undefined,
      prompt_title: referMessage?.prompt,
      message_meta: metaValue,
      ...(conversation_id
        ? {
            conversation_id,
          }
        : {
            model,
            type: conversationType,
          }),
    });
  }

  function updateConversationCache(con: Conversation) {
    client.setQueryData<Conversation>(["conversations", con.id], con);
    client.setQueryData<Conversation[]>(["conversations"], (data) => {
      if (dashboardPage.payload?.chatId) return data;
      return [con, ...(data || [])];
    });
  }

  function incrUserQuota() {
    client.setQueryData<GetMe>(["user", "me"], (me) => {
      if (!me) return me;
      return {
        ...me,
        quotas: me.quotas.map((quota) => {
          if (quota.name === model) {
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

  useEffect(() => {
    return () => {
      chatStream.stop();
    };
  }, []);

  useEffect(() => {
    function onWindowMessage(e: MessageEvent) {
      const data = e.data as VsCodeMessage;
      if (data.type === "sendToPanel") {
        const { prompt, meta = null } = data.args[0];
        onMessage(prompt, meta);
        onPageChange("chatWithAI");
      }
    }

    sendMessageToVsCode({
      type: "getPrompt",
      id: crypto.randomUUID(),
      args: [],
    }).then((msg) => {
      if (!msg.data?.prompt) return;
      const { prompt, meta } = msg.data;
      onMessage(prompt, meta);
    });

    window.addEventListener("message", onWindowMessage);
    return () => {
      window.removeEventListener("message", onWindowMessage);
    };
  }, []);

  useEffect(() => {
    if (chatStream.isLoading) return;

    if (!dashboardPage.payload?.chatId) {
      setChat(null);
      tempCon.current = null;
    } else if (dashboardPage.payload.chatId !== chat?.id) {
      conversationQuery.refetch();
    }
  }, [dashboardPage]);

  if (conversationQuery.isFetching) {
    return <ScreenLoadingDisplay title="Loading conversation" />;
  }

  return (
    <PageContainer>
      {!chat ? (
        <MessageExamples onMessage={onMessage} />
      ) : (
        <Messages isLoading={chatStream.isLoading} conversation={chat} />
      )}
      <ChatBottom
        onMessage={onMessage}
        onStop={chatStream.stop}
        isLoading={chatStream.isLoading}
        canBeStopped={!!chat?.messages.at(-1)?.prompt && chatStream.isLoading}
        header={<OpenAIModelSelection />}
        footer={
          me == null ? (
            <div className="w-12 h-5 bg-gray-500 rounded animate-pulse"></div>
          ) : (
            <UserQuota me={me} />
          )
        }
      />
    </PageContainer>
  );
}

function createEmptyMessages({
  user_id,
  prompt,
  media_url,
  model,
  title,
  meta,

  conversation_id,
}: BuildMessageArgs): Conversation {
  const conId = conversation_id ?? crypto.randomUUID();

  return {
    created_at: new Date().toISOString(),
    id: conId,
    title: prompt,
    user_id,
    model,
    type: "chat",
    messages: [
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
    ],
  };
}

export default Chat;
