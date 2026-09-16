"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodelensProvider = exports.curDocument = void 0;
const vscode = require("vscode");
const socket_1 = require("../utils/socket");
const projectUtils_1 = require("../utils/projectUtils");
const extension_1 = require("../extension");
const commands_1 = require("./commands");
/**
 * CodelensProvider
 */
class CodelensProvider {
    constructor() {
        this.codeLenses = [];
        this._onDidChangeCodeLenses = new vscode.EventEmitter();
        this.onDidChangeCodeLenses = this._onDidChangeCodeLenses.event;
        this.jsonSet = [];
        this.funNamesLinesSet = new Set();
        this.funNamesSet = new Set();
        this.curCodeLensDoc = [];
        this.ws = new socket_1.WebSocketManager("ws://127.0.0.1:5011/ast", (socket) => {
            this.ws.setSocket(socket);
            if (this.ws.socket !== null) {
                this.ws.socket.onmessage = (event) => {
                    const json = JSON.parse(event.data.toString());
                    console.log("Got file from backend ", json["flag"], this.ws.url);
                    if (json["flag"] === "DETECT_AST") {
                        var functions = json["message"];
                        console.log("Got file from backend ", json["flag"], " lenght of functions is ", functions.length);
                        functions.forEach((item) => {
                            //copy codeLens to Set
                            item["filename"] = json["filename"];
                            this.jsonSet.push(item);
                            this.funNamesLinesSet.add(item.start_line);
                            this.funNamesSet.add(item.name);
                        });
                        this.jsonSet.forEach((item) => {
                            const range = new vscode.Range(item.start_line, 0, item.start_line, 0);
                            this.codeLenses.push(new vscode.CodeLens(range, {
                                title: "Detect and fix Vulnerabilities",
                                tooltip: "Click here to automatically detect and fix potential vulnerabilities in this function",
                                command: commands_1.DETECT_VULNERABILITY_V2,
                                arguments: [item, false]
                            }));
                            this.codeLenses.push(new vscode.CodeLens(range, {
                                title: "Explain this function to me",
                                tooltip: "You don't understand what this code does anymore? Don't stress, just click this button",
                                command: commands_1.EXPLAIN_CODE,
                                arguments: [item, false]
                            }));
                            this.codeLenses.push(new vscode.CodeLens(range, {
                                title: "Optimize this function's Speed",
                                tooltip: "This code takes forever to run? Let ChatGPT4 decrease the space and time complexity of this code for you! ",
                                command: commands_1.OPTIMIZE_CODE,
                                arguments: [item, false]
                            }));
                            this.codeLenses.push(new vscode.CodeLens(range, {
                                title: "Generate Doc String",
                                tooltip: "Don't stress yourself generating doc strings anymore, just click this button",
                                command: commands_1.GENERATE_DOC_STRING,
                                arguments: [item, false]
                            }));
                            this.codeLenses.push(new vscode.CodeLens(range, {
                                title: "Generate Unit test",
                                tooltip: "Unit tests shouldn't take much of your time!, don't let it either!",
                                command: commands_1.GENERATE_UNIT_TEST,
                                arguments: [item, false]
                            }));
                        });
                        var docCodeLens = this.curCodeLensDoc.filter(codelens => codelens.fileName === json["fileName"]);
                        if (docCodeLens.length > 0) {
                            //delete previous codelens
                            this.curCodeLensDoc = this.curCodeLensDoc.filter(codelens => codelens.fileName !== json["fileName"]);
                            this.curCodeLensDoc.push({
                                fileName: json["filename"],
                                codeLenses: this.codeLenses
                            });
                        }
                        else {
                            this.curCodeLensDoc.push({
                                fileName: json["filename"],
                                codeLenses: this.codeLenses
                            });
                        }
                        this.jsonSet = [];
                        this.codeLenses = [];
                        this._onDidChangeCodeLenses.fire();
                    }
                };
            }
        }, "chat");
        this.ws.initWebSocket();
        this.createFileSenderConnector((0, extension_1.getExtensionContext)());
        this.createASTFileListener();
    }
    createASTFileListener() {
        if (this.ws.socket !== null) {
            this.ws.socket.onmessage = (event) => {
                const json = JSON.parse(event.data.toString());
                console.log("Got file from backend ", json["flag"], this.ws.url);
                if (json["flag"] === "DETECT_AST") {
                    var functions = json["message"];
                    console.log("Got file from backend ", json["flag"], " lenght of functions is ", functions.length);
                    functions.forEach((item) => {
                        //copy codeLens to Set
                        item["filename"] = json["filename"];
                        this.jsonSet.push(item);
                        this.funNamesLinesSet.add(item.start_line);
                        this.funNamesSet.add(item.name);
                    });
                    this.jsonSet.forEach((item) => {
                        const range = new vscode.Range(item.start_line, 0, item.start_line, 0);
                        this.codeLenses.push(new vscode.CodeLens(range, {
                            title: "Detect and fix Vulnerabilities",
                            tooltip: "Click here to automatically detect and fix potential vulnerabilities in this function",
                            command: commands_1.DETECT_VULNERABILITY_V2,
                            arguments: [item, false]
                        }));
                        this.codeLenses.push(new vscode.CodeLens(range, {
                            title: "Explain this function to me",
                            tooltip: "You don't understand what this code does anymore? Don't stress, just click this button",
                            command: commands_1.EXPLAIN_CODE,
                            arguments: [item, false]
                        }));
                        this.codeLenses.push(new vscode.CodeLens(range, {
                            title: "Optimize this function's Speed",
                            tooltip: "This code takes forever to run? Let ChatGPT4 decrease the space and time complexity of this code for you! ",
                            command: commands_1.OPTIMIZE_CODE,
                            arguments: [item, false]
                        }));
                        this.codeLenses.push(new vscode.CodeLens(range, {
                            title: "Generate Doc String",
                            tooltip: "Don't stress yourself generating doc strings anymore, just click this button",
                            command: commands_1.GENERATE_DOC_STRING,
                            arguments: [item, false]
                        }));
                        this.codeLenses.push(new vscode.CodeLens(range, {
                            title: "Generate Unit test",
                            tooltip: "Unit tests shouldn't take much of your time!, don't let it either!",
                            command: commands_1.GENERATE_UNIT_TEST,
                            arguments: [item, false]
                        }));
                    });
                    var docCodeLens = this.curCodeLensDoc.filter(codelens => codelens.fileName === json["fileName"]);
                    if (docCodeLens.length > 0) {
                        //delete previous codelens
                        this.curCodeLensDoc = this.curCodeLensDoc.filter(codelens => codelens.fileName !== json["fileName"]);
                        this.curCodeLensDoc.push({
                            fileName: json["filename"],
                            codeLenses: this.codeLenses
                        });
                    }
                    else {
                        this.curCodeLensDoc.push({
                            fileName: json["filename"],
                            codeLenses: this.codeLenses
                        });
                    }
                    this.jsonSet = [];
                    this.codeLenses = [];
                    this._onDidChangeCodeLenses.fire();
                }
            };
        }
    }
    createFileSenderConnector(context) {
        let timer;
        //this.syncDocument();
        vscode.workspace.onDidChangeTextDocument((e) => {
            if (e) {
                exports.curDocument = e.document;
            }
            this.syncDocument();
        });
    }
    syncDocument() {
        const editor = vscode.window.activeTextEditor;
        var apiKey;
        const realApikey = (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.APIKEY, "");
        const tempApikey = (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.TEMP_APIKEY, "");
        if (realApikey) {
            apiKey = realApikey;
        }
        else {
            apiKey = tempApikey;
        }
        if (editor) {
            var curDocument = editor.document;
            if (curDocument && curDocument.fileName.endsWith("py")
                || curDocument.fileName.endsWith("js")
                || curDocument.fileName.endsWith("jsx")
                || curDocument.fileName.endsWith("go")
                || curDocument.fileName.endsWith("ts")
                || curDocument.fileName.endsWith("tsx")
                || curDocument.fileName.endsWith("php")
                || curDocument.fileName.endsWith("php3")
                || curDocument.fileName.endsWith("php4")
                || curDocument.fileName.endsWith("php5")
                || curDocument.fileName.endsWith("inc")) {
                console.log("Sent file to AST websocket");
                this.ws.send(JSON.stringify({
                    "command": "DETECT_AST",
                    "code": curDocument.getText(),
                    "filename": curDocument.fileName,
                    "apikey": apiKey,
                    "vscode_version": "0.1.30"
                }));
            }
        }
    }
    provideCodeLenses(document, token) {
        if (vscode.workspace.getConfiguration("codelens-sample").get("enableCodeLens", true)) {
            var docCodeLens = this.curCodeLensDoc.filter(codelens => codelens.fileName === document.fileName);
            if (docCodeLens) {
                if (docCodeLens !== undefined) {
                    var res = docCodeLens[docCodeLens.length - 1];
                    if (res) {
                        if (res !== undefined) {
                            return res.codeLenses;
                        }
                        else {
                            return [];
                        }
                    }
                    else {
                        return [];
                    }
                }
                else {
                    return [];
                }
            }
            else {
                return [];
            }
        }
        return [];
    }
    resolveCodeLens(codeLens, token) {
        return codeLens;
    }
}
exports.CodelensProvider = CodelensProvider;
//# sourceMappingURL=codeLens.js.map