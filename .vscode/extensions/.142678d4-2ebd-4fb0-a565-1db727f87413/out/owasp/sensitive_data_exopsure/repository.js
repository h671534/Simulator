"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setUp = exports.Diagnostic = exports.LineSnippet = exports.apiKeyListener = exports.EMOJI_MENTION = void 0;
const vscode = require("vscode");
const apiKeyDetector_1 = require("./apiKeyDetector");
const path = require("path");
const axios_1 = require("axios");
const projectUtils_1 = require("../../utils/projectUtils");
exports.EMOJI_MENTION = 'SENSITIVE_DATA_EXPOSURE';
const SENSITIVE_DATA_EXPOSURE = "SENSITIVE_DATA_EXPOSURE";
function apiKeyListener(context, sixthDiagnostics) {
    if (vscode.window.activeTextEditor) {
        updateDiagnostics(context, vscode.window.activeTextEditor.document, sixthDiagnostics);
    }
    context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(editor => {
        if (editor) {
            updateDiagnostics(context, editor.document, sixthDiagnostics);
        }
    }));
    context.subscriptions.push(vscode.workspace.onDidChangeTextDocument(e => updateDiagnostics(context, e.document, sixthDiagnostics)));
    context.subscriptions.push(vscode.workspace.onDidCloseTextDocument(doc => sixthDiagnostics.delete(doc.uri)));
}
exports.apiKeyListener = apiKeyListener;
class LineSnippet {
    constructor(line, code) {
        this.line = line;
        this.code = code;
    }
    toJson() {
        return {
            "line": this.line,
            "code": this.code
        };
    }
}
exports.LineSnippet = LineSnippet;
class Diagnostic {
    constructor(error, fileName, owner, threeLineSnippet, category, isResolved) {
        this.error = error;
        this.fileName = fileName;
        this.owner = owner;
        this.threeLineSnippet = threeLineSnippet;
        this.category = category;
        this.isResolved = isResolved;
    }
    toJson() {
        const finalSnippets = this.threeLineSnippet.map((snipppet) => {
            return snipppet.toJson();
        });
        return {
            "error": this.error,
            "file_name": this.fileName,
            "owner": this.owner,
            "three_line_snippet": finalSnippets,
            "category": SENSITIVE_DATA_EXPOSURE,
            "is_resolved": false
        };
    }
}
exports.Diagnostic = Diagnostic;
const prevDiags = [];
class HardCodedKeys {
    constructor(code, message, range, severity, source) {
        this.code = code;
        this.message = message;
        this.range = range;
        this.severity = severity;
        this.source = source;
    }
}
function updateDiagnostics(context, document, collection) {
    const hardCodedKeys = [];
    const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri);
    var relativePath = "";
    if (workspaceFolder) {
        relativePath = path.relative(workspaceFolder.uri.fsPath, document.uri.fsPath);
    }
    if (document && !document.fileName.endsWith(".env")) {
        for (let i = 0; i <= document.lineCount - 1; i++) {
            for (const key of (0, apiKeyDetector_1.findApiKeys)(document.lineAt(i).text, relativePath)) {
                hardCodedKeys.push({
                    code: SENSITIVE_DATA_EXPOSURE,
                    message: 'Hard coded secret (Sensitive data exposure)`',
                    range: new vscode.Range(new vscode.Position(i, key.start), new vscode.Position(i, key.end + 1)),
                    severity: vscode.DiagnosticSeverity.Information,
                    source: key.value,
                    relatedInformation: [
                        new vscode.DiagnosticRelatedInformation(new vscode.Location(document.uri, new vscode.Range(new vscode.Position(i, key.start), new vscode.Position(i, key.end + 1))), `hardcoded secretsof value ${key.value}`)
                    ]
                });
            }
        }
        collection.set(document.uri, hardCodedKeys.concat(collection
            .get(document.uri)));
        const targetArrayList = hardCodedKeys.map((key) => {
            const threeLineSnippet = [];
            if (document.lineCount === 1) {
                threeLineSnippet.push(new LineSnippet(key.range.start.line, document.lineAt(key.range.start.line).text));
            }
            else if (document.lineCount === 2) {
                threeLineSnippet.push(new LineSnippet(key.range.start.line, document.lineAt(key.range.start.line).text));
                threeLineSnippet.push(new LineSnippet(key.range.start.line + 1, document.lineAt(key.range.start.line + 1).text));
            }
            else if (key.range.start.line > 1 && key.range.start.line < document.lineCount - 1) {
                threeLineSnippet.push(new LineSnippet(key.range.start.line - 1, document.lineAt(key.range.start.line - 1).text));
                threeLineSnippet.push(new LineSnippet(key.range.start.line, document.lineAt(key.range.start.line).text));
                threeLineSnippet.push(new LineSnippet(key.range.start.line + 1, document.lineAt(key.range.start.line + 1).text));
            }
            else if (key.range.start.line === document.lineCount - 1) {
                threeLineSnippet.push(new LineSnippet(key.range.start.line, document.lineAt(key.range.start.line).text));
                threeLineSnippet.push(new LineSnippet(key.range.start.line - 1, document.lineAt(key.range.start.line - 1).text));
                threeLineSnippet.push(new LineSnippet(key.range.start.line - 2, document.lineAt(key.range.start.line - 2).text));
            }
            else {
                threeLineSnippet.push(new LineSnippet(key.range.start.line, document.lineAt(key.range.start.line).text));
                threeLineSnippet.push(new LineSnippet(key.range.start.line + 1, document.lineAt(key.range.start.line + 1).text));
                threeLineSnippet.push(new LineSnippet(key.range.start.line + 2, document.lineAt(key.range.start.line + 2).text));
            }
            return new Diagnostic(new LineSnippet(key.range.start.line, document.lineAt(key.range.start.line).text), document.fileName, "Daniel", threeLineSnippet, SENSITIVE_DATA_EXPOSURE, false).toJson();
        });
        var apiKey;
        const realApikey = (0, projectUtils_1.getDataFromCache)(context, projectUtils_1.APIKEY, "");
        const tempApikey = (0, projectUtils_1.getDataFromCache)(context, projectUtils_1.TEMP_APIKEY, "");
        if (realApikey) {
            apiKey = realApikey;
        }
        else {
            apiKey = tempApikey;
        }
        const headers = {
            'Content-Type': 'application/json',
            "x-api-key": apiKey
        };
        axios_1.default.post("https://backend.withsix.co/vs-code/add-diagnostics", targetArrayList, { headers })
            .then((response) => {
        })
            .catch((error) => {
        });
    }
    else {
        collection.clear();
    }
}
function setUp(apiKey) {
    const headers = {
        'Content-Type': 'application/json',
        "x-api-key": apiKey
    };
    axios_1.default
        .get("https://backend.withsix.co/vs-code/get-all-diagnostics-vs-code-internal", { headers })
        .then((response) => {
        prevDiags.push(response.data());
    })
        .catch((error) => {
    });
}
exports.setUp = setUp;
//# sourceMappingURL=repository.js.map