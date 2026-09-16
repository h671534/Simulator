"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerCodeLens = void 0;
var vscode = require("vscode");
var CodeLensProvider_1 = require("../providers/CodeLensProvider");
function registerCodeLens(context) {
    context.subscriptions.push(vscode.languages.registerCodeLensProvider("*", new CodeLensProvider_1.default()));
}
exports.registerCodeLens = registerCodeLens;
