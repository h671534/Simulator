import { motion } from "framer-motion";
import clsx from "../../../../utils/clsx";
import { ResponseJson } from "./MessagePrompt";

interface Props {
  json: ResponseJson;
}

function QuestionsDisplay({ json }: Props) {
  // const navigate = useNavigate();
  // const location = useLocation();

  function onMessage(question: string) {
    // TODO: Handle question response
    // navigate(location.pathname, { replace: true, state: { question } });
  }

  return (
    <div className="w-full min-w-0 flex flex-col gap-3 font-sans whitespace-pre-wrap">
      <p className="text-sm text-gray-800">{json.summary}</p>
      <div className="flex flex-col gap-2 shadow-inner p-2 bg-white rounded-md w-full">
        <h3 className="font-semibold">Questions</h3>
        <ul className="flex flex-col gap-1 rounded-md list-inside list-decimal w-full">
          {json.questions.map((question) => (
            <motion.li
              key={question.question}
              whileTap={{ scale: 0.99 }}
              whileHover={{ scale: 1.01 }}
              onClick={() => onMessage(question.question)}
              className={clsx(
                "p-1 rounded cursor-pointer duration-100 select-none",
                "hover:bg-blue-400 hover:text-white w-full"
              )}
            >
              <p className="text-xs font-semibold inline">
                {question.question}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default QuestionsDisplay;
