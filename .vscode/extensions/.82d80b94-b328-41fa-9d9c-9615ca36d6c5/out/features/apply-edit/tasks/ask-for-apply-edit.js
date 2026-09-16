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
exports.askForApplyEdit = void 0;
var vscode = require("vscode");
var chat_1 = require("../../../core/api/chat");
var api_error_1 = require("../../../core/errors/api-error");
var handle_sse_error_1 = require("../../../core/errors/handle-sse-error");
var get_json_1 = require("../../../core/utils/get-json");
var meta_1 = require("../../../core/utils/meta");
var consts_1 = require("../../../globals/consts");
var extension_context_1 = require("../../../globals/extension-context");
var regex_1 = require("../../../globals/regex");
var system_prompts_1 = require("../../../globals/system-prompts");
var ConfigManager_1 = require("../../../managers/ConfigManager");
var disposables = [];
function askForApplyEdit() {
    return __awaiter(this, void 0, void 0, function () {
        var context, input;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    context = (0, extension_context_1.getExtensionContext)();
                    return [4 /*yield*/, getInput()];
                case 1:
                    input = _a.sent();
                    if (!input)
                        return [2 /*return*/];
                    vscode.window.withProgress({
                        location: vscode.ProgressLocation.Notification,
                        title: "Applying edit...",
                        cancellable: true,
                    }, function (progress, token) { return __awaiter(_this, void 0, void 0, function () {
                        var configManager, controller_1, _a, message, messageMeta, error_1;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    configManager = ConfigManager_1.default.getInstance();
                                    _b.label = 1;
                                case 1:
                                    _b.trys.push([1, 4, 5, 6]);
                                    if (configManager.isStreamLoading) {
                                        throw new api_error_1.ApiError(api_error_1.ErrorCode.AlreadyStreamLoading, "Already stream loading");
                                    }
                                    progress.report({ message: "Generating response..." });
                                    controller_1 = new AbortController();
                                    disposables.push(token.onCancellationRequested(function () {
                                        controller_1.abort();
                                    }));
                                    return [4 /*yield*/, getMessage(input)];
                                case 2:
                                    _a = _b.sent(), message = _a[0], messageMeta = _a[1];
                                    configManager.isStreamLoading = true;
                                    return [4 /*yield*/, handleApplyEdit(context, controller_1.signal, message, messageMeta)];
                                case 3:
                                    _b.sent();
                                    return [3 /*break*/, 6];
                                case 4:
                                    error_1 = _b.sent();
                                    (0, handle_sse_error_1.handleSSEError)(error_1);
                                    return [3 /*break*/, 6];
                                case 5:
                                    cleanUpDisposables();
                                    configManager.isStreamLoading = false;
                                    return [7 /*endfinally*/];
                                case 6: return [2 /*return*/];
                            }
                        });
                    }); });
                    return [2 /*return*/];
            }
        });
    });
}
exports.askForApplyEdit = askForApplyEdit;
function handleApplyEdit(context, signal, message, messageMeta) {
    return __awaiter(this, void 0, void 0, function () {
        var ctx;
        var _this = this;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    ctx = {
                        response: "",
                        metadata: null,
                        lastTime: 0,
                        editor: null,
                    };
                    // Await the stream, so caller can catch the error
                    return [4 /*yield*/, (0, chat_1.createStreamSSE)({
                            message: message,
                            signal: signal,
                            type: "vscode",
                            message_meta: JSON.stringify(messageMeta),
                            onConversation: function (conversation) {
                                return __awaiter(this, void 0, void 0, function () {
                                    return __generator(this, function (_a) {
                                        context.workspaceState.update(consts_1.STORAGE_KEYS.APPLY_EDIT_LAST_CONVERSATION, {
                                            id: conversation.id,
                                        });
                                        return [2 /*return*/];
                                    });
                                });
                            },
                            onChunk: function (chunk) { return __awaiter(_this, void 0, void 0, function () {
                                return __generator(this, function (_a) {
                                    switch (_a.label) {
                                        case 0:
                                            ctx.response += chunk.content;
                                            return [4 /*yield*/, onMetadata(ctx)];
                                        case 1:
                                            _a.sent();
                                            if (!ctx.editor)
                                                return [2 /*return*/];
                                            if (ctx.lastTime && Date.now() - ctx.lastTime < consts_1.DEBOUNCE_TIME)
                                                return [2 /*return*/];
                                            ctx.lastTime = Date.now();
                                            return [4 /*yield*/, applyEdit(ctx)];
                                        case 2:
                                            _a.sent();
                                            return [2 /*return*/];
                                    }
                                });
                            }); },
                        })];
                case 1:
                    // Await the stream, so caller can catch the error
                    _a.sent();
                    if (!ctx.editor)
                        return [2 /*return*/];
                    return [4 /*yield*/, applyEdit(ctx)];
                case 2:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
function getInput() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, vscode.window.showInputBox({
                        placeHolder: "Create a boilerplate Express.js server",
                        ignoreFocusOut: false,
                        prompt: "Your prompt will be sent to GetBot AI and it will create a new file containing your code",
                        title: "Quick Create",
                        validateInput: function (value) {
                            if (value.trim() === "")
                                return "Please enter a value";
                            return null;
                        },
                    })];
                case 1: return [2 /*return*/, _a.sent()];
            }
        });
    });
}
function onMetadata(ctx) {
    var _a;
    return __awaiter(this, void 0, void 0, function () {
        var _b;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    if (!!ctx.metadata) return [3 /*break*/, 2];
                    // Parse the first line of response to get metadata
                    ctx.metadata = (0, get_json_1.getJSON)((_a = ctx.response.match(regex_1.JSON_REGEX)) === null || _a === void 0 ? void 0 : _a[0]);
                    if (!ctx.metadata) return [3 /*break*/, 2];
                    _b = ctx;
                    return [4 /*yield*/, createTempEditor(ctx.metadata)];
                case 1:
                    _b.editor = _c.sent();
                    ctx.response = ctx.response.replace(regex_1.JSON_REGEX, "");
                    _c.label = 2;
                case 2: return [2 /*return*/];
            }
        });
    });
}
function createTempEditor(metadata) {
    return __awaiter(this, void 0, void 0, function () {
        var fileUri, editor;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    fileUri = vscode.Uri.joinPath(vscode.workspace.workspaceFolders[0].uri, metadata.filename);
                    return [4 /*yield*/, vscode.workspace.fs.writeFile(fileUri, new Uint8Array())];
                case 1:
                    _a.sent();
                    return [4 /*yield*/, vscode.workspace.openTextDocument(fileUri)];
                case 2:
                    editor = _a.sent();
                    return [4 /*yield*/, vscode.window.showTextDocument(editor)];
                case 3:
                    _a.sent();
                    return [2 /*return*/, editor];
            }
        });
    });
}
function applyEdit(ctx) {
    return __awaiter(this, void 0, void 0, function () {
        var edit;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    edit = new vscode.WorkspaceEdit();
                    edit.replace(ctx.editor.uri, new vscode.Range(ctx.editor.positionAt(0), ctx.editor.positionAt(ctx.editor.getText().length)), ctx.response);
                    return [4 /*yield*/, vscode.workspace.applyEdit(edit)];
                case 1:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
function cleanUpDisposables() {
    disposables.forEach(function (d) { return d.dispose(); });
    disposables = [];
}
function getMessage(input) {
    return __awaiter(this, void 0, void 0, function () {
        var systemPrompt, readDirResult, messageMeta, message;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    systemPrompt = system_prompts_1.SYSTEM_PROMPTS.APPLY_EDIT;
                    return [4 /*yield*/, vscode.workspace.fs.readDirectory(vscode.workspace.workspaceFolders[0].uri)];
                case 1:
                    readDirResult = _a.sent();
                    systemPrompt.replace(consts_1.PLACEHOLDER.FOLDER_FILE_NAMES, readDirResult
                        .filter(function (r) {
                        return r[1] === vscode.FileType.File || r[1] === vscode.FileType.SymbolicLink;
                    })
                        .map(function (r) { return r[0]; })
                        .join(", "));
                    messageMeta = (0, meta_1.getMetaForApplyEdit)(systemPrompt, input);
                    message = systemPrompt.replace(consts_1.PLACEHOLDER.USER_INPUT, input);
                    return [2 /*return*/, [message, messageMeta]];
            }
        });
    });
}
