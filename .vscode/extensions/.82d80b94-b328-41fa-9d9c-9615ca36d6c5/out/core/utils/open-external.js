"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openExternal = void 0;
var vscode = require("vscode");
function openExternal(url) {
    vscode.env.openExternal(vscode.Uri.parse(url));
}
exports.openExternal = openExternal;
