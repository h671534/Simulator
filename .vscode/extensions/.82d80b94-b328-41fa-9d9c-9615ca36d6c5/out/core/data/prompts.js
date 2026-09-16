"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prompts = void 0;
function formatPrompt(str) {
    return str.replace(/\s+/g, " ").trim();
}
var Prompt = /** @class */ (function () {
    function Prompt(_a) {
        var name = _a.name, prompt = _a.prompt, id = _a.id, key = _a.key;
        this.name = name;
        this.prompt = formatPrompt(prompt);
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
    createUnitTests: new Prompt({
        id: "6eff0e1e-932f-45f5-a12c-02eb4ae9d93e",
        name: "Create Unit Tests",
        key: "CreateUnitTests",
        prompt: "\nYou are an expert software engineer. I\u2019ll provide a selected piece of code below.\nPlease generate a comprehensive unit test for it using $[[language]] test framework.\nRequirements:\nUse clear and readable test names.\nInclude setup and teardown if needed.\nTest edge cases, normal cases, and failure scenarios.\nAdd assertions for all returned values and side effects.\nIf dependencies are present, use mocking or stubbing.\nKeep test code runnable and self-contained.\nSelected Code:\n$[[code-snippet]]",
    }),
    improveCode: new Prompt({
        id: "2ebf4e4a-ffa2-4a30-b695-971d4c281b07",
        name: "Improve Code",
        key: "ImproveCode",
        prompt: "Analyze the given $[[language]] code for code smells and suggest improvements: $[[code-snippet]]",
    }),
    reviewSQLInjection: new Prompt({
        id: "050d4d37-9c48-4490-95bd-7d7bc0705e01",
        name: "Review SQL Injection",
        key: "ReviewSQLInjection",
        prompt: "Review the following $[[language]] code for potential SQL injection vulnerabilities: $[[code-snippet]]",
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
};
exports.prompts = prompts;
