"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerAnalytics = exports.REGISTER_ANALYTICS = void 0;
const axios_1 = require("axios");
const vscode = require("vscode");
const projectUtils_1 = require("../utils/projectUtils");
const extension_1 = require("../extension");
exports.REGISTER_ANALYTICS = "REGISTER_ANALYTICS";
function registerAnalytics() {
    vscode.workspace.onDidChangeTextDocument(e => {
        axios_1.default.post("https://backend.withsix.co/analytics/log_user_programming_lannguage", {
            apikey: (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.APIKEY, "genral"),
            language_extension: extractFilePaths(e.document.fileName)
        });
    });
}
exports.registerAnalytics = registerAnalytics;
function extractFilePaths(filePath) {
    const regex = /\.(.+)$/;
    const match = filePath.match(regex);
    if (match) {
        const extension = match[1];
        return extension;
    }
    return "";
}
//# sourceMappingURL=commands.js.map