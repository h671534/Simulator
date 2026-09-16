"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSidebarWebview = void 0;
var vscode = require("vscode");
var registerSidebarCommands_1 = require("../core/commands/registerSidebarCommands");
var SidebarProvider_1 = require("../providers/SidebarProvider");
function registerSidebarWebview(context) {
    var sidebarProvider = new SidebarProvider_1.default();
    context.subscriptions.push(vscode.window.registerWebviewViewProvider("getbot.chat", sidebarProvider, {
        webviewOptions: {
            retainContextWhenHidden: true,
        },
    }));
    (0, registerSidebarCommands_1.registerSidebarCommands)(sidebarProvider, context);
}
exports.registerSidebarWebview = registerSidebarWebview;
