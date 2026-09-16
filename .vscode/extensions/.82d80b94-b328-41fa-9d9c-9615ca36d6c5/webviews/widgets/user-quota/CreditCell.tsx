import GetBot from "@/lib/types/app.types";
import { removeKebabCase } from "@/lib/utils/string";
import { Sparkle, Zap } from "lucide-react";
import { useMemo } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../components/ui/tooltip";

interface Props {
  credit: GetBot.ICredit;
  i: number;
}

function CreditCell({ credit, i }: Props) {
  const Icon = i % 2 === 0 ? Sparkle : Zap;

  const name = useMemo(() => {
    return removeKebabCase(credit.name);
  }, []);

  if (credit.children.length <= 1) {
    return (
      <div className="flex items-center justify-between">
        <p className="font-semibold text-sm truncate">{name}</p>
        <span className="text-sm font-semibold">
          {Math.max(0, credit.remaining)}
        </span>
      </div>
    );
  }

  return (
    <Tooltip delayDuration={0}>
      <TooltipTrigger asChild>
        <div className="flex gap-2">
          <Icon className="size-4 fill-purple-400 stroke-purple-400 shrink-0 mt-1" />
          <div className="flex flex-col gap-1 truncate grow">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-base truncate">{name}</p>
              <span className="text-sm font-semibold">
                {Math.max(0, credit.remaining)}
              </span>
            </div>
            <p className="text-text-muted text-xs truncate">
              {credit.children.map((item, i, arr) => (
                <span key={item.name}>
                  {item.name}
                  {i < arr.length - 1 && ", "}
                </span>
              ))}
            </p>
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent className="max-w-[250px] bg-black/80" align="start">
        <p className="text-neutral-100 text-xs leading-[18px]">
          {credit.children.map((item, i, arr) => (
            <span key={item.name}>
              {item.name}
              {i < arr.length - 1 && ", "}
            </span>
          ))}
        </p>
      </TooltipContent>
    </Tooltip>
  );
}

export default CreditCell;
