import { websiteUrl } from "@/constants";
import cn from "@/utils/clsx";
import { Tooltip } from "antd";
import { FaRegQuestionCircle } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import { MdOutlineLocalPostOffice } from "react-icons/md";

function Button({
  title,
  className,
  target = "_blank",
  ...props
}: JSX.IntrinsicElements["a"]) {
  return (
    <Tooltip title={title}>
      <a
        target={target}
        className={cn(
          "cursor-pointer p-1 rounded-full duration-100 text-gray-500",
          "hover:bg-quinary hover:text-gray-300",
          className
        )}
        {...props}
      />
    </Tooltip>
  );
}

function GeneralLinks() {
  return (
    <div className="flex items-center gap-1">
      <Button
        title="Give us a 5-star"
        href="https://marketplace.visualstudio.com/items?itemName=FutureTechNexus.getbotai"
        className="group hover:text-red-500"
      >
        <FaRegHeart className="size-4" />
      </Button>
      <Button title="Help Center" href={`${websiteUrl}/tutorial`}>
        <FaRegQuestionCircle className="size-4" />
      </Button>
      <Button title="Feedback" href={`${websiteUrl}/profile/contact_us`}>
        <MdOutlineLocalPostOffice className="size-4" />
      </Button>
    </div>
  );
}

export default GeneralLinks;
