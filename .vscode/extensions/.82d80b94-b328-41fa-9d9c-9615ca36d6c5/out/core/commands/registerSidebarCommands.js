"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSidebarCommands = void 0;
var vscode = require("vscode");
var TokenManager_1 = require("../../managers/TokenManager");
var meta_1 = require("../utils/meta");
var theme_1 = require("../utils/theme");
function registerSidebarCommands(sidebarProvider, context) {
    context.subscriptions.push(vscode.commands.registerCommand("getbot.authenticate", function () {
        sidebarProvider.makeVisible();
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.sendToPanel", function (args) {
        return handleSendPanel(sidebarProvider, args);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.openChat", function () {
        var token = TokenManager_1.default.getInstance().getToken();
        if (!token)
            return vscode.commands.executeCommand("getbot.authenticate");
        sidebarProvider.makeVisible();
    }));
    vscode.window.onDidChangeActiveColorTheme(function () {
        var _a;
        (_a = sidebarProvider._view) === null || _a === void 0 ? void 0 : _a.webview.postMessage({
            type: "getTheme",
            id: "getTheme",
            data: {
                theme: (0, theme_1.resolveTheme)(),
            },
        });
    });
}
exports.registerSidebarCommands = registerSidebarCommands;
function handleSendPanel(sidebarProvider, args) {
    var _a;
    if (!(args === null || args === void 0 ? void 0 : args.prompt))
        return;
    var activeEditor = vscode.window.activeTextEditor;
    var meta = JSON.stringify(__assign(__assign({}, (args.meta || {})), { vscode: {
            file: (0, meta_1.getFileDetailsForMessageMeta)(activeEditor),
        } }));
    sidebarProvider.setMessageData({ prompt: args.prompt, meta: meta });
    if (!((_a = sidebarProvider._view) === null || _a === void 0 ? void 0 : _a.visible)) {
        sidebarProvider.makeVisible();
        return;
    }
    sidebarProvider.sendPromptToPanel();
}
