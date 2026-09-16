import { Tooltip } from "antd";
import { AiOutlineLinkedin } from "react-icons/ai";
import { FaSquareFacebook } from "react-icons/fa6";
import { SiInstagram } from "react-icons/si";
import { TbBrandTwitter } from "react-icons/tb";
import { postVsMessage } from "../../vscodeApi";

const instagramLink = "https://www.instagram.com/getbot.ai/";
const linkedinLink = "https://www.linkedin.com/company/getbotai/";
const twitterLink = "https://twitter.com/GetBotAI";
const facebookLink = "https://www.facebook.com/getbotai";

function SocialMediaLinks() {
  function navigateNewPage(link: string) {
    postVsMessage({
      type: "openExternal",
      id: crypto.randomUUID(),
      args: [{ target: link }],
    });
  }

  return (
    <div className="flex items-center gap-1">
      <Tooltip placement="top" title="Linkedin">
        <button
          onClick={() => navigateNewPage(linkedinLink)}
          className="text-primary hover:bg-hover p-1 rounded-md"
        >
          <AiOutlineLinkedin />
        </button>
      </Tooltip>
      <Tooltip placement="top" title="Instagram">
        <button
          onClick={() => navigateNewPage(instagramLink)}
          className="text-primary hover:bg-hover p-1 rounded-md"
        >
          <SiInstagram />
        </button>
      </Tooltip>
      <Tooltip placement="top" title="Twitter">
        <button
          onClick={() => navigateNewPage(twitterLink)}
          className="text-primary hover:bg-hover p-1 rounded-md"
        >
          <TbBrandTwitter />
        </button>
      </Tooltip>
      <Tooltip placement="top" title="Facebook">
        <button
          onClick={() => navigateNewPage(facebookLink)}
          className="text-primary hover:bg-hover p-1 rounded-md"
        >
          <FaSquareFacebook />
        </button>
      </Tooltip>
    </div>
  );
}

export default SocialMediaLinks;
