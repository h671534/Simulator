import Link from "@/components/ui/link";

function InsufficientCreditsError() {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="text-md @xl/main:text-base">
        You don't have enough credits. Upgrade plan to unlock more credits.
      </p>

      <Link
        to="/subscriptions"
        className="font-semibold flex items-center justify-center mt-2 text-sm h-8 w-24 rounded-md bg-gradient-to-t from-black/80 to-black hover:scale-[0.98] active:scale-[0.97] duration-200"
      >
        <span className="flex items-center justify-center gap-1 text-red-100">
          Upgrade
        </span>
      </Link>
    </div>
  );
}

export default InsufficientCreditsError;
