import { getConversationMessagesApi } from "@/api/messages";
import { useCurrentOrganization } from "@/lib/store/organizations/currentOrganizations";
import { useQuery } from "@tanstack/react-query";

interface Args {
  offset?: number;
  limit?: number;
  chatId: string;
}

function useChatDetailsQuery({ chatId, limit, offset }: Args) {
  const { orgId } = useCurrentOrganization();

  const query = useQuery({
    queryKey: ["conversations", { chatId, orgId, limit, offset }],
    queryFn: ({ signal }) =>
      getConversationMessagesApi(
        { conId: chatId, orgId, limit, offset },
        signal as AbortSignal
      ),
    enabled: !!chatId,
  });

  return query;
}

export default useChatDetailsQuery;
