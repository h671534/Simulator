"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.APIKeyQuickAction = exports.EMOJI_MENTION = void 0;
const vscode = require("vscode");
const stringUtils_1 = require("../../utils/stringUtils");
const path = require("path");
const COMMAND = 'opetest.command';
/** Code that is used to associate diagnostic entries with code actions. */
exports.EMOJI_MENTION = 'SENSITIVE_DATA_EXPOSURE';
const SENSITIVE_DATA_EXPOSURE = "SENSITIVE_DATA_EXPOSURE";
class APIKeyQuickAction {
    provideCodeActions(document, range, context) {
        const diagnostic = context.diagnostics.filter(diagnostic => diagnostic.code === SENSITIVE_DATA_EXPOSURE);
        const ans = diagnostic.filter(news => news.range.contains(range))[0];
        const codeActions = [];
        if (ans.source) {
            const supportedLanguages = ["py", "js", "ts"];
            if (supportedLanguages.includes(document.fileName.substring(document.fileName.length - 2, document.fileName.length))) {
                const dotEnvFix = this.createDotEnvFix(diagnostic, document, ans.range, ans.source);
                const gitIgnoreAction = this.createGitIgnoreFix(diagnostic, document, ans.range, ans.source);
                //TOODO comebaack and activate Sixth fix
                //const sixthFix = this.createSixthFix(document, ans.range, ans.source);
                //sixthFix.isPreferred = true;
                codeActions.push(dotEnvFix);
                codeActions.push(gitIgnoreAction);
                //codeActions.push(sixthFix);
            }
        }
        // Marking a single fix as `preferred` means that users can apply it with a
        // single keyboard shortcut using the `Auto Fix` command.
        const commandAction = this.createCommand();
        codeActions.push(commandAction);
        return codeActions;
    }
    createDotEnvFix(diagostics, document, range, apikey) {
        const varname = (0, stringUtils_1.getVariableNamefromLine)(document.lineAt(range.start.line).text, apikey);
        const fix = new vscode.CodeAction(`Move ${apikey} to .env`, vscode.CodeActionKind.QuickFix);
        fix.command = { command: `CREATE_API_KEY_EXPOSED_FIX`, title: 'This will create .env file', tooltip: 'This will create a .env file and move this variable to .', arguments: [{ apikey: apikey, varName: varname, document: document, range: range }] };
        fix.edit = new vscode.WorkspaceEdit();
        var replacement = "";
        switch (document.fileName.substring(document.fileName.length - 2, document.fileName.length)) {
            case "js":
                replacement = `process.env.${varname.toString()}`;
                break;
            case "ts":
                replacement = `process.env.${varname.toString()}`;
                break;
            case "tsx":
                replacement = `process.env.${varname.toString()}`;
                break;
            case "jsx":
                replacement = `process.env.${varname.toString()}`;
                break;
            case "py":
                replacement = `os.getenv("${varname.toString()}")`;
                break;
        }
        fix.edit.replace(document.uri, new vscode.Range(new vscode.Position(range.start.line, range.start.character - 1), new vscode.Position(range.end.line, range.end.character)), replacement, {
            label: `Code replacement for ${apikey} to ${replacement}`,
            needsConfirmation: true
        });
        return fix;
    }
    createSixthFix(document, range, apikey) {
        const fix = new vscode.CodeAction(`Securely store ${apikey} with Sixth (Recommended)`, vscode.CodeActionKind.QuickFix);
        fix.edit = new vscode.WorkspaceEdit();
        fix.edit.replace(document.uri, new vscode.Range(range.start, range.start.translate(0, 2)), apikey);
        return fix;
    }
    createGitIgnoreFix(diagnostics, document, range, apikey) {
        const fix = new vscode.CodeAction(`Add this file to your gitignore`, vscode.CodeActionKind.QuickFix);
        fix.edit = new vscode.WorkspaceEdit();
        const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri);
        var relativePath = "";
        if (workspaceFolder) {
            relativePath = path.relative(workspaceFolder.uri.fsPath, document.uri.fsPath);
        }
        fix.command = { command: `CREATE_GIT_IGNORE`, title: 'This will create .env file', tooltip: 'This will create a .env file and move this variable to .', arguments: [{ file: relativePath, diagnostics: diagnostics, document: document, delete: false }] };
        return fix;
    }
    createCommand() {
        const action = new vscode.CodeAction('Learn more...', vscode.CodeActionKind.Empty);
        action.command = { command: COMMAND, title: 'Learn more about emojis', tooltip: 'This will open the unicode emoji page.' };
        return action;
    }
}
exports.APIKeyQuickAction = APIKeyQuickAction;
APIKeyQuickAction.providedCodeActionKinds = [
    vscode.CodeActionKind.QuickFix
];
//# sourceMappingURL=quickActions.js.map