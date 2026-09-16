"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEnv = void 0;
var extension_context_1 = require("./extension-context");
var DEV_URL = "http://localhost:3001";
var DEV_BASE_URL = "http://localhost:3000";
var PROD_URL = "https://api.getbot.ai";
var PROD_BASE_URL = "https://getbot.ai";
function getEnv() {
    var extensionMode = (0, extension_context_1.getExtensionContext)().extensionMode;
    // const __prod__ = extensionMode === vscode.ExtensionMode.Production;
    // const API_URL = __prod__ ? PROD_URL : DEV_URL;
    // const BASE_URL = __prod__ ? PROD_BASE_URL : DEV_BASE_URL;
    return {
        API_URL: PROD_URL,
        BASE_URL: PROD_BASE_URL,
    };
}
exports.getEnv = getEnv;
