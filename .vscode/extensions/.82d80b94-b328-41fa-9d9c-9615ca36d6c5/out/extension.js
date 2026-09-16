"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.activate = void 0;
var vscode = require("vscode");
var apply_edit_1 = require("./features/apply-edit");
var basic_prompts_1 = require("./features/basic-prompts");
var code_lens_1 = require("./features/code-lens");
var sidebar_webview_1 = require("./features/sidebar-webview");
var uri_handler_1 = require("./features/uri-handler");
var consts_1 = require("./globals/consts");
var extension_context_1 = require("./globals/extension-context");
function activate(context) {
    initialConfig(context);
    vscode.window
        .showInformationMessage("GetBotAI is activated", "Try it out")
        .then(function (value) {
        if (value === "Try it out") {
            vscode.commands.executeCommand("getbot.apply-edit");
        }
    });
    (0, extension_context_1.setExtensionContext)(context);
    (0, sidebar_webview_1.registerSidebarWebview)(context);
    (0, code_lens_1.registerCodeLens)(context);
    (0, basic_prompts_1.registerPromptCommands)(context);
    (0, apply_edit_1.registerApplyEdit)(context);
    (0, uri_handler_1.registerUriHandler)(context);
    // context.subscriptions.push(
    //   vscode.commands.registerCommand("getbot.refresh", () => {
    //     // Refresh Sidebar View
    //     if (sidebarProvider._view) {
    //       sidebarProvider.refreshView();
    //     }
    //   })
    // );
}
exports.activate = activate;
// This method is called when your extension is deactivated
function deactivate() {
    console.log("DEACTIVATED");
}
exports.deactivate = deactivate;
function initialConfig(ctx) {
    // Reset to false in case of extension was deactivated while the stream is running
    // which causes the isStreamRunning to be true always
    ctx.globalState.update(consts_1.STORAGE_KEYS.IS_STREAMING, false);
}
