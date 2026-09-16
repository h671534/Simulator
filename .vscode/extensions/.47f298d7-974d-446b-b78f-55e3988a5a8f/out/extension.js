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
exports.deactivate = exports.activate = void 0;
var vscode = require("vscode");
var CodeLensProvider_1 = require("./CodeLensProvider");
var PromptManager_1 = require("./PromptManager");
var QuickPicker_1 = require("./QuickPicker");
var SidebarProvider_1 = require("./SidebarProvider");
var TokenManager_1 = require("./TokenManager");
var prompts_1 = require("./prompts");
var utils_1 = require("./utils");
function activate(context) {
    var _this = this;
    TokenManager_1.default.globalState = context.globalState;
    PromptManager_1.default.context = context;
    var sidebarProvider = new SidebarProvider_1.default(context);
    context.subscriptions.push(vscode.window.registerWebviewViewProvider("getbot.conversations.view", sidebarProvider, {
        webviewOptions: {
            retainContextWhenHidden: true,
        },
    }));
    // CodeLens
    context.subscriptions.push(vscode.languages.registerCodeLensProvider("*", new CodeLensProvider_1.default()));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.authenticate", function () {
        sidebarProvider.makeVisible();
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.sendToPanel", function (args) {
        var _a;
        var meta = null;
        var editor = vscode.window.activeTextEditor;
        meta = JSON.stringify(__assign(__assign({}, (args.meta || {})), { vscode: {
                file: (0, utils_1.getFileDetailsForMessageMeta)(editor),
            } }));
        sidebarProvider.setMessageData(args.prompt
            ? {
                prompt: args.prompt,
                meta: meta,
            }
            : null);
        if (!((_a = sidebarProvider._view) === null || _a === void 0 ? void 0 : _a.visible)) {
            return vscode.commands.executeCommand("workbench.view.extension.getbot-conversations");
        }
        if (args === null || args === void 0 ? void 0 : args.prompt) {
            sidebarProvider.sendPromptToPanel();
        }
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.openChat", function (opts) {
        var token = TokenManager_1.default.getToken();
        if (!token)
            return vscode.commands.executeCommand("getbot.authenticate");
        sidebarProvider.makeVisible();
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.explainCode", function () { return __awaiter(_this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            PromptManager_1.default.onHandlePrompt(prompts_1.prompts.explainCode.prompt);
            return [2 /*return*/];
        });
    }); }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.optimizeCode", function () {
        PromptManager_1.default.onHandlePrompt(prompts_1.prompts.optimizeCode.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.improveCode", function () {
        PromptManager_1.default.onHandlePrompt(prompts_1.prompts.improveCode.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.reviewSQLInjection", function () {
        PromptManager_1.default.onHandlePrompt(prompts_1.prompts.reviewSQLInjection.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.findDeadlockIssues", function () {
        PromptManager_1.default.onHandlePrompt(prompts_1.prompts.findDeadlockIssues.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.findResourceLeaks", function () {
        PromptManager_1.default.onHandlePrompt(prompts_1.prompts.findResourceLeaks.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.findError", function () {
        PromptManager_1.default.onHandlePrompt(prompts_1.prompts.findError.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.styleCheck", function () {
        PromptManager_1.default.onHandlePrompt(prompts_1.prompts.styleCheck.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.createCucumberStepDefinition", function () { return __awaiter(_this, void 0, void 0, function () {
        var lang;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, QuickPicker_1.default.pickLanguage()];
                case 1:
                    lang = _a.sent();
                    if (!lang)
                        return [2 /*return*/];
                    PromptManager_1.default.onHandlePrompt(prompts_1.prompts.createCucumberStepDefinition.prompt.replace("$[[lang]]", lang));
                    return [2 /*return*/];
            }
        });
    }); }));
    context.subscriptions.push(vscode.window.registerUriHandler({
        handleUri: function (uri) {
            // console.log({ uri });
        },
    }));
    // console.log(context.extension.extensionPath)
    context.subscriptions.push(vscode.commands.registerCommand("getbot.refresh", function () {
        // Refresh Sidebar View
        if (sidebarProvider._view) {
            sidebarProvider.refreshView();
        }
    }));
}
exports.activate = activate;
// This method is called when your extension is deactivated
function deactivate() {
    console.log("DEACTIVATED");
}
exports.deactivate = deactivate;
