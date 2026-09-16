"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var crypto_1 = require("crypto");
var vscode = require("vscode");
var sidebar_webview_handlers_1 = require("../core/message-handlers/sidebar-webview-handlers");
var getNonce_1 = require("../core/utils/getNonce");
var theme_1 = require("../core/utils/theme");
var env_1 = require("../globals/env");
var extension_context_1 = require("../globals/extension-context");
var SidebarProvider = /** @class */ (function () {
    function SidebarProvider() {
        this.messageData = null;
        var context = (0, extension_context_1.getExtensionContext)();
        this._extensionUri = context.extensionUri;
    }
    SidebarProvider.prototype.resolveWebviewView = function (webviewView) {
        var _this = this;
        this._view = webviewView;
        webviewView.webview.options = {
            enableScripts: true,
            localResourceRoots: [
                vscode.Uri.joinPath(this._extensionUri, "build"),
                vscode.Uri.joinPath(this._extensionUri, "resources"),
            ],
        };
        webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);
        webviewView.onDidChangeVisibility(function () {
            if (webviewView.visible && _this.messageData) {
                _this.sendPromptToPanel();
                _this.setMessageData(null);
            }
        });
        webviewView.webview.onDidReceiveMessage(function (message) { return __awaiter(_this, void 0, void 0, function () {
            var response;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        // Handle getPrompt message inside the sidebarMessageManager
                        if (message.type === "getPrompt") {
                            this.postMessage({
                                type: "getPrompt",
                                id: message.id,
                                data: this.messageData,
                            });
                            this.setMessageData(null);
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, sidebar_webview_handlers_1.default.manage(message.type, message)];
                    case 1:
                        response = _a.sent();
                        if (response)
                            return [2 /*return*/, this.postMessage(response)];
                        return [2 /*return*/];
                }
            });
        }); });
        vscode.window.onDidChangeActiveTextEditor(function (editor) { return __awaiter(_this, void 0, void 0, function () {
            var d, name, _a;
            var _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        if (!editor) {
                            this.postMessage({
                                type: "onActiveTextEditorChange",
                                id: (0, crypto_1.randomBytes)(16).toString("utf8"),
                                data: undefined,
                            });
                            return [2 /*return*/];
                        }
                        d = editor.document;
                        name = d.fileName.split("/").pop();
                        _a = this.postMessage;
                        _b = {
                            type: "onActiveTextEditorChange",
                            id: (0, crypto_1.randomBytes)(16).toString("utf8")
                        };
                        _c = {
                            name: name,
                            path: d.uri.path
                        };
                        return [4 /*yield*/, vscode.workspace.fs.stat(d.uri)];
                    case 1:
                        _a.apply(this, [(_b.data = (_c.size = (_d.sent()).size,
                                _c.absolutePath = d.uri.fsPath,
                                _c),
                                _b)]);
                        return [2 /*return*/];
                }
            });
        }); });
    };
    SidebarProvider.prototype.setMessageData = function (data) {
        if (!data)
            return (this.messageData = null);
        return (this.messageData = data);
    };
    SidebarProvider.prototype.sendPromptToPanel = function () {
        this.postMessage({
            type: "sendToPanel",
            id: (0, crypto_1.randomBytes)(16).toString("utf8"),
            args: [this.messageData],
        });
        this.setMessageData(null);
    };
    SidebarProvider.prototype.makeVisible = function () {
        vscode.commands.executeCommand("workbench.view.extension.getbot");
    };
    SidebarProvider.prototype.postMessage = function (message) {
        var _a;
        (_a = this._view) === null || _a === void 0 ? void 0 : _a.webview.postMessage(message);
    };
    SidebarProvider.prototype.revive = function (view) {
        this._view = view;
    };
    SidebarProvider.prototype.refreshView = function () {
        if (this._view) {
            var webview = this._view.webview;
            webview.html = this._getHtmlForWebview(webview);
        }
    };
    SidebarProvider.prototype._getHtmlForWebview = function (webview) {
        var scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "build", "sidepanel.js"));
        var stylesUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "build", "sidepanel.css"));
        var resourcesUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "resources"));
        var nonce = (0, getNonce_1.getNonce)();
        var theme = (0, theme_1.resolveTheme)();
        return "<!DOCTYPE html>\n\t\t\t<html lang=\"en\" data-theme=\"".concat(theme, "\">\n\t\t\t<head>\n\t\t\t\t<meta charset=\"UTF-8\">\n\t\t\t\t<meta http-equiv=\"Content-Security-Policy\" \n                    content=\"default-src 'none'; \n                        style-src ").concat(webview.cspSource, " 'unsafe-inline';\n                        img-src ").concat(webview.cspSource, " https: blob: data:;\n                        media-src ").concat(webview.cspSource, " https: blob: data:;\n                        script-src 'nonce-").concat(nonce, "';\n                        connect-src ").concat((0, env_1.getEnv)().API_URL, " https://s3.us-east-2.amazonaws.com/getbot.ai.image.uploads\n                    \">\n\t\t\t\t<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n\t\t\t\t<link href=\"").concat(stylesUri, "\" rel=\"stylesheet\">\n        <style nonce=\"").concat(nonce, "\">\n          body {\n            overflow: hidden;\n            padding: 0px;\n            margin: 0px;\n            boxSizing: \"border-box\"\n          }\n        </style>\n\t\t\t\t<title>GetBot Conversations</title>\n\t\t\t</head>\n\t\t\t<body data-theme=\"").concat(theme, "\" class=\"").concat(theme, "-theme\">\n\t\t\t\t<div id=\"root\" data-nonce=\"").concat(nonce, "\"><div>\n        <script nonce=\"").concat(nonce, "\">\n          const resourcesUri = \"").concat(resourcesUri, "\"\n        </script>\n\t\t\t\t<script type=\"module\" nonce=\"").concat(nonce, "\" src=\"").concat(scriptUri, "\"></script>\n\t\t\t</body>\n\t\t\t</html>");
    };
    return SidebarProvider;
}());
exports.default = SidebarProvider;
