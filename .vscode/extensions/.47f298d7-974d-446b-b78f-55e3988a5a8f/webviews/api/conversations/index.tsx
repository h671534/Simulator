import { authClient, baseURL } from "..";
import { Conversation, ConversationType, OpenAIModels } from "../../types";
import { ApiError } from "../apiError";
import { authorization } from "../authorization";

export interface ConversationStreamOptions {
  onChunk: (chunk: string) => void;
  onConversation: (conversation: Conversation) => void;
  onDone: () => void;
}

function getJSON(data: string) {
  try {
    return JSON.parse(data);
  } catch (error) {
    return null;
  }
}

type Chunk = { done: boolean; content: string };

class OpenAIStreamParser {
  parseChunk(chunk: string): Chunk[] | Conversation[] {
    const lines = chunk.split("\n\n");
    const completeChunks: Chunk[] = [];
    for (const line of lines) {
      const message = line.replace("\ndata: ", "").replace(/^data: /g, "");
      const json = getJSON(message);
      if (json) {
        completeChunks.push(json);
      }
    }
    return completeChunks;
  }
}

export interface ConversationStreamBody {
  signal: AbortSignal;
  message: string;
  type?: ConversationType;
  model?: OpenAIModels;
  doc_url?: string;
  media_url?: string;
  title?: string;
  prompt_title?: string;
  message_meta?: string;
}

interface ContinueConversationBody {
  signal: AbortSignal;
  prompt_title?: string;
  media_url?: string;
  message_meta?: string;
  message: string;
}

async function create_conversation_stream(
  url: string,
  {
    message,
    model,
    type,
    signal,
    doc_url,
    title,
    media_url,
    prompt_title,
    message_meta,
  }: ConversationStreamBody,
  { onChunk, onDone, onConversation }: ConversationStreamOptions
) {
  const headers = new Headers();
  const auth = await authorization();

  headers.append("Content-Type", "application/json");
  headers.append("Authorization", auth.credentials.Authorization);
  const response = await fetch(`${baseURL}${url}`, {
    body: JSON.stringify({
      message,
      model,
      type,
      doc_url,
      title,
      media_url,
      prompt_title,
      message_meta,
    }),
    method: "POST",
    headers,
    signal,
  });

  if (!response.ok) {
    const { code, message } = (await response.json()) as ApiError;
    throw new ApiError(code, message);
  }

  const reader = response.body?.getReader();

  if (reader) {
    const decoder = new TextDecoder();
    const streamParser = new OpenAIStreamParser();
    let isDone = false;
    do {
      const { done, value } = await reader.read();
      isDone = done;
      const decoded = decoder.decode(value);
      const completed = streamParser.parseChunk(decoded);
      for (const chunk of completed) {
        const conversation = chunk as Conversation;
        if (conversation?.user_id) {
          onConversation(conversation);
        } else {
          onChunk((chunk as Chunk).content);
        }
      }
    } while (isDone === false);
    onDone();
  }
  return response;
}

export async function stream_create_conversation(
  {
    message,
    signal,
    model,
    type,
    title,
    doc_url,
    media_url,
    prompt_title,
    message_meta,
  }: ConversationStreamBody,
  options: ConversationStreamOptions
) {
  return create_conversation_stream(
    "/v1/conversations",
    {
      message,
      prompt_title,
      model,
      type,
      signal,
      title,
      doc_url,
      media_url,
      message_meta,
    },
    options
  );
}

export async function stream_continue_conversation(
  conversationId: string,
  {
    message,
    media_url,
    signal,
    prompt_title,
    message_meta,
  }: ContinueConversationBody,
  options: ConversationStreamOptions
) {
  return create_conversation_stream(
    `/v1/conversations/${conversationId}/message`,
    { message, media_url, signal, prompt_title, message_meta },
    options
  );
}

export interface ImageToTextArgs extends ConversationStreamOptions {
  media_url: string;
  message: string;
  title?: string;

  signal: AbortSignal;
}

export async function getConversations(): Promise<Conversation[]> {
  try {
    const { data } = await authClient.get("/v1/conversations?type=vscode");
    return data;
  } catch (error: any) {
    throw new ApiError(error.code, error.message);
  }
}

interface EditConversationArgs {
  conId: string;
  title: string;
}

export const editConversationTitleApi = async ({
  conId,
  title,
}: EditConversationArgs) => {
  try {
    const { data } = await authClient.patch(`/v1/conversations/${conId}`, {
      title,
    });
    return data;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const deleteConversationApi = async (con_id: string) => {
  try {
    const { data } = await authClient.delete(`/v1/conversations/${con_id}`);
    return data;
  } catch (error) {
    return Promise.reject(error);
  }
};

export const getConversationMessagesApi = async (
  con_id: string,
  signal: AbortSignal
) => {
  try {
    const { data } = await authClient.get(`/v1/conversations/${con_id}`, {
      signal,
    });
    return data;
  } catch (error) {
    return Promise.reject(error);
  }
};
