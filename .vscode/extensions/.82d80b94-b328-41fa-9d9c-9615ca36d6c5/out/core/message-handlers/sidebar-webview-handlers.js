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
var vscode = require("vscode");
var _1 = require(".");
var consts_1 = require("../../globals/consts");
var extension_context_1 = require("../../globals/extension-context");
var regex_1 = require("../../globals/regex");
var TokenManager_1 = require("../../managers/TokenManager");
var file_cache_1 = require("../utils/file-cache");
var theme_1 = require("../utils/theme");
var sidebarMessageManager = (0, _1.createMessageManager)();
sidebarMessageManager.on("login", function () {
    vscode.commands.executeCommand("getbot.authenticate");
});
sidebarMessageManager.on("getData", function (message) {
    var _a = message.args[0], name = _a.name, defaultValue = _a.defaultValue;
    var ctx = (0, extension_context_1.getExtensionContext)();
    var data = ctx.globalState.get(name, defaultValue);
    return {
        type: "getData",
        id: message.id,
        data: {
            name: name,
            data: data,
        },
    };
});
sidebarMessageManager.on("setData", function (message) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, name, value, ctx;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _a = message.args[0], name = _a.name, value = _a.value;
                ctx = (0, extension_context_1.getExtensionContext)();
                return [4 /*yield*/, ctx.globalState.update(name, value)];
            case 1:
                _b.sent();
                return [2 /*return*/, {
                        type: "setData",
                        id: message.id,
                        data: {
                            ok: true,
                        },
                    }];
        }
    });
}); });
sidebarMessageManager.on("loginSuccess", function (message) {
    TokenManager_1.default.getInstance().setToken(message.args[0].token);
});
sidebarMessageManager.on("logout", function (message) {
    TokenManager_1.default.getInstance().setToken(null);
    return {
        type: "logout",
        id: message.id,
        data: {},
    };
});
sidebarMessageManager.on("openExternal", function (m) {
    return vscode.env.openExternal(m.args[0].target);
});
sidebarMessageManager.on("findFiles", function (m) { return __awaiter(void 0, void 0, void 0, function () {
    var search_1, files, relativeFiles, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, file_cache_1.fileCache.update()];
            case 1:
                _a.sent();
                search_1 = m.args[0].search;
                files = file_cache_1.fileCache.files
                    .filter(function (file) {
                    var name = file.fsPath.split("/").pop();
                    var isExcluded = regex_1.FILE_SEARCH_EXCLUDE_PATTERNS_REGEX.test(name);
                    if (isExcluded)
                        return false;
                    return name.toLocaleLowerCase().includes(search_1.toLocaleLowerCase());
                })
                    .slice(0, consts_1.FILE_SEARCH_MAX_RESULTS);
                return [4 /*yield*/, Promise.all(files.flatMap(function (file) { return __awaiter(void 0, void 0, void 0, function () {
                        return __generator(this, function (_a) {
                            return [2 /*return*/, {
                                    path: vscode.workspace.asRelativePath(file),
                                    absolutePath: file.fsPath,
                                    name: file.fsPath.split("/").pop(),
                                }];
                        });
                    }); }))];
            case 2:
                relativeFiles = _a.sent();
                return [2 /*return*/, {
                        type: "findFiles",
                        id: m.id,
                        data: { files: relativeFiles },
                    }];
            case 3:
                error_1 = _a.sent();
                console.error("Error finding files:", error_1);
                return [2 /*return*/, {
                        type: "findFiles",
                        id: m.id,
                        data: {
                            files: [],
                            error: error_1 instanceof Error ? error_1.message : "Unknown error occurred",
                        },
                    }];
            case 4: return [2 /*return*/];
        }
    });
}); });
sidebarMessageManager.on("readFileContent", function (m) { return __awaiter(void 0, void 0, void 0, function () {
    var paths, content;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                paths = m.args[0].paths;
                return [4 /*yield*/, Promise.all(paths.map(function (path) { return __awaiter(void 0, void 0, void 0, function () {
                        var textDocument;
                        return __generator(this, function (_a) {
                            switch (_a.label) {
                                case 0: return [4 /*yield*/, vscode.workspace.fs.readFile(vscode.Uri.file(path))];
                                case 1:
                                    textDocument = _a.sent();
                                    return [2 /*return*/, textDocument.toString()];
                            }
                        });
                    }); }))];
            case 1:
                content = _a.sent();
                return [2 /*return*/, {
                        type: "readFileContent",
                        id: m.id,
                        data: { content: content.join("\n\n") },
                    }];
        }
    });
}); });
sidebarMessageManager.on("openTextEditor", function (m) { return __awaiter(void 0, void 0, void 0, function () {
    var params, _a, path, _b, position, textDocument, editor, end, start, selection, error_2;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                _c.trys.push([0, 2, , 3]);
                params = m.args[0];
                _a = params, path = _a.path, _b = _a.position, position = _b === void 0 ? null : _b;
                return [4 /*yield*/, vscode.workspace.openTextDocument(path)];
            case 1:
                textDocument = _c.sent();
                vscode.window.showTextDocument(textDocument, vscode.ViewColumn.Active, true);
                editor = vscode.window.activeTextEditor;
                if (editor && position) {
                    end = position.end, start = position.start;
                    selection = new vscode.Selection(new vscode.Position(start.line, start.character), new vscode.Position(end.line, end.character));
                    editor.revealRange(selection);
                    editor.selection = selection;
                }
                return [2 /*return*/, {
                        type: "openTextEditor",
                        id: m.id,
                        data: {
                            error: null,
                        },
                    }];
            case 2:
                error_2 = _c.sent();
                console.error("Error opening text editor:", error_2);
                return [2 /*return*/, {
                        type: "openTextEditor",
                        id: m.id,
                        data: {
                            error: error_2,
                        },
                    }];
            case 3: return [2 /*return*/];
        }
    });
}); });
sidebarMessageManager.on("sendToChatPanel", function (m) {
    vscode.commands.executeCommand("getbot.sendToChatPanel", m.args[0]);
});
sidebarMessageManager.on("getToken", function (m) {
    var token = TokenManager_1.default.getInstance().getToken();
    return {
        type: "getToken",
        id: m.id,
        data: { token: token },
    };
});
sidebarMessageManager.on("getTheme", function (m) {
    var theme = (0, theme_1.resolveTheme)();
    return {
        type: "getTheme",
        id: m.id,
        data: { theme: theme },
    };
});
exports.default = sidebarMessageManager;
