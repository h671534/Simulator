import { SERVER_URL } from "@/lib/constants";
import { ApiError } from "@/lib/error/ApiError";
import { parseError } from "@/lib/error/error";
import GetBot, {
  OpenAIModels,
  PaginationWithOrgId,
} from "@/lib/types/app.types";
import { authorization } from "@/lib/utils/authorization";
import { getSearchParams } from "@/lib/utils/getSearchParams";
import { authClient } from "..";

export interface ConversationStreamOptions {
  onChunk: (chunk: string) => void;
  onThought?: (thought: string) => void;
  onConversation: (conversation: GetBot.ConversationAndMessages) => void;
  onDone: () => void;
}

function getJSON(data: string) {
  try {
    return JSON.parse(data);
  } catch (error) {
    return null;
  }
}

type Chunk = {
  done: boolean;
  content: string;
  thought: string;
  isThinking: boolean;
};

class OpenAIStreamParser {
  parseChunk(chunk: string): Chunk[] | GetBot.ConversationAndMessages[] {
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

export interface BaseStreamBody {
  message_meta: string | null;
  organization_id?: string;
  prompt_title?: string;
  media_id?: string;
  media_ids?: string[];
  message: string;

  has_attachment?: boolean;
  signal: AbortSignal;
}

export type CreateConversationBody = BaseStreamBody & {
  model: OpenAIModels;
  type: GetBot.ConversationType;
};

export type ContinueConversationBody = BaseStreamBody;

export type StreamBody = CreateConversationBody | ContinueConversationBody;

async function create_conversation_stream(
  url: string,
  args: StreamBody,
  { onChunk, onDone, onConversation, onThought }: ConversationStreamOptions
) {
  const { signal, ...body } = args;
  const headers = new Headers();
  const credentials = await authorization();

  headers.append("Content-Type", "application/json");
  headers.append("Authorization", credentials.Authorization);
  const response = await fetch(`${SERVER_URL}${url}`, {
    body: JSON.stringify(body),
    method: "POST",
    headers,
    signal,
  });

  if (!response.ok) {
    const error = (await response.json()) as ApiError;
    throw parseError(error);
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
        const conversation = chunk as GetBot.ConversationAndMessages;
        if (conversation?.user_id) {
          onConversation(conversation);
        } else {
          const typedChunk = chunk as Chunk;
          if (typedChunk.content) {
            onChunk(typedChunk.content);
          }
          if (typedChunk.thought && onThought) {
            onThought(typedChunk.thought);
          }
        }
      }
    } while (isDone === false);
    onDone();
  }
  return response;
}

export async function stream_create_conversation(
  args: CreateConversationBody,
  options: ConversationStreamOptions
) {
  return create_conversation_stream("/v2/conversations", args, options);
}

export async function stream_continue_conversation(
  conversationId: string,
  args: ContinueConversationBody,
  options: ConversationStreamOptions
) {
  return create_conversation_stream(
    `/v2/conversations/${conversationId}/message`,
    args,
    options
  );
}

export interface ImageToTextArgs extends ConversationStreamOptions {
  media_url: string;
  message: string;
  title?: string;

  signal: AbortSignal;
}

export const getConversationsApi = async (
  type: GetBot.ConversationType = "vscode",
  query: PaginationWithOrgId,
  signal?: AbortSignal
): Promise<GetBot.ConversationWithLastMessage[]> => {
  const { searchParams } = getSearchParams(query);

  searchParams.set("type", type);

  try {
    const { data } = await authClient.get(
      `/v1/conversations?${searchParams.toString()}`,
      { signal }
    );
    return data;
  } catch (error) {
    return Promise.reject(error);
  }
};

interface EditConversationArgs {
  con_id: string;
  title: string;
}

export const editConversationTitleApi = async ({
  con_id,
  title,
}: EditConversationArgs) => {
  try {
    const { data } = await authClient.patch(`/v1/conversations/${con_id}`, {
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
