"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prompts = void 0;
function format(str) {
    return str.replace(/\s{2,}/g, " ");
}
var Prompt = /** @class */ (function () {
    function Prompt(_a) {
        var name = _a.name, prompt = _a.prompt, id = _a.id, key = _a.key;
        this.name = name;
        this.prompt = format(prompt);
        this.id = id;
        this.key = key;
    }
    return Prompt;
}());
var prompts = {
    explainCode: new Prompt({
        id: "6eff0e1e-932f-45f5-a12c-02eb4ae9d93e",
        name: "Explain Code",
        key: "ExplainCode",
        prompt: "$[[code-snippet]] Explain this code",
    }),
    optimizeCode: new Prompt({
        id: "36f228ee-d22d-4b30-86f7-58f729fddd3f",
        name: "Optimize Code",
        key: "OptimizeCode",
        prompt: "$[[code-snippet]] Optimize this code",
    }),
    improveCode: new Prompt({
        id: "2ebf4e4a-ffa2-4a30-b695-971d4c281b07",
        name: "Improve Code",
        key: "ImproveCode",
        prompt: "Analyze the given $[[language]] code for code smells and suggest improvements: $[[code-snippet]]",
    }),
    findDeadlockIssues: new Prompt({
        id: "26398eda-1c97-4844-bebb-46701910f42a",
        name: "Find Deadlock Issues",
        key: "FindDeadlockIssues",
        prompt: "Check for potential deadlock issues in the given $[[language]] code: $[[code-snippet]]",
    }),
    reviewSQLInjection: new Prompt({
        id: "050d4d37-9c48-4490-95bd-7d7bc0705e01",
        name: "Review SQL Injection",
        key: "ReviewSQLInjection",
        prompt: "Review the following $[[language]] code for potential SQL injection vulnerabilities: $[[code-snippet]]",
    }),
    findResourceLeaks: new Prompt({
        id: "c10047d0-af5d-459e-9294-9991b5356cfd",
        name: "Find Resource Leaks",
        key: "FindResourceLeaks",
        prompt: "Find any resource leaks in the following $[[language]] code and suggest fixes: $[[code-snippet]]",
    }),
    findError: new Prompt({
        id: "31814558-bb7c-486f-88ca-5573ac7fa5e4",
        name: "Find Error",
        key: "FindError",
        prompt: "Locate any logic errors in the following $[[language]] code snippet: $[[code-snippet]]",
    }),
    styleCheck: new Prompt({
        id: "040de3c9-cf7a-4528-96f2-ab154a217375",
        name: "Style Check",
        key: "StyleCheck",
        prompt: "Locate any style check in the following $[[language]] code snippet: $[[code-snippet]]. \n    Only give me the output and nothing else. Do not wrap responses in quotes.",
    }),
    createCucumberStepDefinition: new Prompt({
        id: "",
        name: "Create Cucumber Step Definition",
        key: "CreateCucumberStepDefinition",
        prompt: "Read the provided Cucumber Feature File and create Step definitions for: $[[code-snippet]] \n    in the $[[lang]] language. Provide only the output and no additional information.",
    }),
};
exports.prompts = prompts;
