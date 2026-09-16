import { useSearchStore } from "@/lib/store/conversationHistory/searchStore";
import { BiSearch } from "react-icons/bi";

function SearchConversation() {
  const search = useSearchStore((state) => state.search);
  const setSearch = useSearchStore((state) => state.setSearch);

  return (
    <div
      className="group flex items-center gap-2 px-3 h-10 w-full duration-100 rounded-lg
      bg-input-background border border-border-primary text-input-text"
    >
      <BiSearch className="size-[18px] duration-200 shrink-0" />
      <input
        type="text"
        className="w-full h-11 text-sm outline-none rounded-lg bg-transparent"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
export default SearchConversation;
