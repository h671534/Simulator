"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var vscode = require("vscode");
var CodeLensProvider = /** @class */ (function () {
    function CodeLensProvider() {
    }
    CodeLensProvider.prototype.provideCodeLenses = function (document, token) {
        if (document.lineCount < 5)
            return [];
        var position = new vscode.Position(0, 0);
        return [
            {
                command: {
                    title: "Ask GetbotAI",
                    command: "getbot.explainCode",
                    tooltip: "Explain code",
                },
                isResolved: true,
                range: new vscode.Range(position, position),
            },
            // {
            //   command: {
            //     title: "Find Error",
            //     command: "getbot.findError",
            //     tooltip: "Find Error in Code",
            //   },
            //   isResolved: true,
            //   range: new vscode.Range(position, position),
            // },
            // {
            //   command: {
            //     title: "Find Resource Leaks",
            //     command: "getbot.findResourceLeaks",
            //     tooltip: "Find Resource Leaks in Code",
            //   },
            //   isResolved: true,
            //   range: new vscode.Range(position, position),
            // },
        ];
    };
    return CodeLensProvider;
}());
exports.default = CodeLensProvider;
