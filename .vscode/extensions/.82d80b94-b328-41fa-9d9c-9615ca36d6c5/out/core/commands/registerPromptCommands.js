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
exports.registerPromptCommands = void 0;
var vscode = require("vscode");
var PromptManager_1 = require("../../managers/PromptManager");
var QuickPicker_1 = require("../../providers/QuickPicker");
var prompts_1 = require("../data/prompts");
function registerPromptCommands(context) {
    var _this = this;
    var promptManager = PromptManager_1.default.getInstance(context);
    context.subscriptions.push(vscode.commands.registerCommand("getbot.explainCode", function () { return __awaiter(_this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            promptManager.handlePrompt(prompts_1.prompts.explainCode.prompt);
            return [2 /*return*/];
        });
    }); }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.optimizeCode", function () {
        promptManager.handlePrompt(prompts_1.prompts.optimizeCode.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.improveCode", function () {
        promptManager.handlePrompt(prompts_1.prompts.improveCode.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.reviewSQLInjection", function () {
        promptManager.handlePrompt(prompts_1.prompts.reviewSQLInjection.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.findDeadlockIssues", function () {
        promptManager.handlePrompt(prompts_1.prompts.findDeadlockIssues.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.findResourceLeaks", function () {
        promptManager.handlePrompt(prompts_1.prompts.findResourceLeaks.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.findError", function () {
        promptManager.handlePrompt(prompts_1.prompts.findError.prompt);
    }));
    context.subscriptions.push(vscode.commands.registerCommand("getbot.styleCheck", function () {
        promptManager.handlePrompt(prompts_1.prompts.styleCheck.prompt);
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
                    promptManager.handlePrompt(prompts_1.prompts.createCucumberStepDefinition.prompt.replace("$[[lang]]", lang));
                    return [2 /*return*/];
            }
        });
    }); }));
}
exports.registerPromptCommands = registerPromptCommands;
