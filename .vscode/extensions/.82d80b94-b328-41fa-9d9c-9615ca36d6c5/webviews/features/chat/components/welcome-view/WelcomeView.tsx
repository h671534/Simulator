import useMe from "@/hooks/useMe";
import RecentChats from "./recent-chats/RecentChats";

function WelcomeView() {
  const { data: me } = useMe({ enabled: false });

  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12
      ? "Good morning"
      : currentHour < 18
      ? "Good afternoon"
      : "Good evening";

  return (
    <div className="wrapper grow shrink-0 pl-1 pt-12 pb-8 w-full min-h-0 flex flex-col gap-10 overflow-y-auto">
      <div className="flex flex-col gap-3 px-1">
        <div className="flex items-center gap-2.5">
          <h1 className="text-text-primary text-3xl font-bold tracking-tight">
            {greeting}, {me?.profile.first_name}
          </h1>
          <span className="text-2xl">👋</span>
        </div>
        <p className="text-text-muted text-lg font-medium">
          What would you like to explore today?
        </p>
      </div>

      <RecentChats />
    </div>
  );
}

export default WelcomeView;
