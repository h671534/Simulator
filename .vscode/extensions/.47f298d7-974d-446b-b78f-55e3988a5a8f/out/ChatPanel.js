"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var vscode = require("vscode");
var TokenManager_1 = require("./TokenManager");
var getNonce_1 = require("./getNonce");
var ChatPanel = /** @class */ (function () {
    function ChatPanel(panel, context, _a) {
        var path = _a.path, query = _a.query;
        var _this = this;
        this._disposables = [];
        this._panel = panel;
        this._extensionUri = context.extensionUri;
        this._panel.onDidDispose(function () { return _this.dispose(); }, null, this._disposables);
        this._panel.webview.onDidReceiveMessage(function (message) {
            switch (message.type) {
                case "logout":
                    TokenManager_1.default.setToken(null);
                    _this.dispose();
                    break;
                case "login":
                    TokenManager_1.default.setToken(message.args[0]);
                    break;
                case "getToken":
                    var token = TokenManager_1.default.getToken();
                    _this.postMessage({
                        type: "getToken",
                        id: message.id,
                        data: { token: token },
                    });
                    break;
                case "openExternal":
                    var params = message.args[0];
                    vscode.env.openExternal(params.target);
                    break;
            }
        }, null, this._disposables);
        panel.webview.html = this._getHtmlForWebview(panel.webview, {
            path: path,
            query: query,
        });
    }
    ChatPanel.createOrShow = function (context, _a) {
        var path = _a.path, query = _a.query;
        var extensionUri = context.extensionUri;
        // If we already have a panel, show it.
        if (ChatPanel.currentPanel) {
            // Reset webview HTML if we have new path and query
            ChatPanel.currentPanel.resetHTML({ path: path, query: query });
            ChatPanel.currentPanel._panel.reveal(vscode.ViewColumn.Beside);
            return;
        }
        // Otherwise, create a new panel.
        var panel = vscode.window.createWebviewPanel(ChatPanel.viewType, "GetBot AI", vscode.ViewColumn.Beside, {
            enableScripts: true,
            localResourceRoots: [vscode.Uri.joinPath(extensionUri, "build")],
        });
        ChatPanel.currentPanel = new ChatPanel(panel, context, { path: path, query: query });
    };
    ChatPanel.prototype.postMessage = function (message) {
        this._panel.webview.postMessage(message);
    };
    ChatPanel.prototype.isVisible = function () {
        return this._panel.visible;
    };
    ChatPanel.prototype.resetHTML = function (_a) {
        var path = _a.path, query = _a.query;
        this._panel.webview.html = this._getHtmlForWebview(this._panel.webview, {
            path: path,
            query: query,
        });
    };
    ChatPanel.prototype.dispose = function () {
        ChatPanel.currentPanel = undefined;
        this._panel.dispose();
        while (this._disposables.length) {
            var x = this._disposables.pop();
            if (x) {
                x.dispose();
            }
        }
    };
    ChatPanel.prototype._getHtmlForWebview = function (webview, _a) {
        var path = _a.path, query = _a.query;
        var scriptUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "build", "ChatApp.js"));
        var stylesMainUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "build", "index.css"));
        var nonce = (0, getNonce_1.getNonce)();
        var webUrl = new URL(path || "/dashboard/chat", "https://getbot.ai");
        if (query)
            webUrl.searchParams.set("q", query);
        var webUrlString = webUrl.toString();
        return "<!DOCTYPE html>\n\t\t\t<html lang=\"en\">\n\t\t\t<head>\n\t\t\t\t<meta charset=\"UTF-8\">\n\t\t\t\t<meta http-equiv=\"Content-Security-Policy\" \n                    content=\"\n                        default-src 'none'; \n                        style-src ".concat(webview.cspSource, "; \n                        img-src ").concat(webview.cspSource, " https:; \n                        script-src 'nonce-").concat(nonce, "';\n                        frame-src http://localhost:3000/ https://getbot.ai/;\n                    \">\n\t\t\t\t<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n\t\t\t\t<link href=\"").concat(stylesMainUri, "\" rel=\"stylesheet\">\n\t\t\t\t<title>GetBot AI</title>\n\t\t\t</head>\n\t\t\t<body>\n\t\t\t\t<div id=\"root\" data-url=\"").concat(encodeURIComponent(webUrlString), "\"><div>\n\t\t\t\t<script type=\"module\" nonce=\"").concat(nonce, "\" src=\"").concat(scriptUri, "\"></script>\n\t\t\t</body>\n\t\t\t</html>");
    };
    ChatPanel.viewType = "GetBotAI";
    return ChatPanel;
}());
exports.default = ChatPanel;
