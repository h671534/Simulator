"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerApiKeysCommandInContext = exports.CREATE_API_KEY_EXPOSED_FIX = exports.ADD_TO_TOP_OF_CODE = exports.STORE_KEY_IN_DOT_ENV = exports.CREATE_GIT_IGNORE = exports.CREATE_DOT_ENV = void 0;
const vscode = require("vscode");
const fs = require("fs");
const axios_1 = require("axios");
const repository_1 = require("./repository");
const stringUtils_1 = require("../../utils/stringUtils");
exports.CREATE_DOT_ENV = "CREATE_DOT_ENV";
exports.CREATE_GIT_IGNORE = "CREATE_GIT_IGNORE";
exports.STORE_KEY_IN_DOT_ENV = "STORE_KEY_IN_DOT_ENV";
exports.ADD_TO_TOP_OF_CODE = "ADD_TO_TOP_OF_CODE";
exports.CREATE_API_KEY_EXPOSED_FIX = "CREATE_API_KEY_EXPOSED_FIX";
const createDotEnvCommand = vscode.commands.registerCommand(exports.CREATE_DOT_ENV, (args) => {
    const wsedit = new vscode.WorkspaceEdit();
    if (vscode.workspace.workspaceFolders) {
        const wsPath = vscode.workspace.workspaceFolders[0].uri.fsPath; // gets the path of the first workspace folder
        vscode.commands.executeCommand(exports.STORE_KEY_IN_DOT_ENV, { apikey: args.apikey, varName: args.varName, filePath: wsPath + "/.env" });
        vscode.window.showInformationMessage(`Created a new file called .env`);
    }
});
const createApiKeyFix = vscode.commands.registerCommand(exports.CREATE_API_KEY_EXPOSED_FIX, (args) => {
    if (args.document !== null && args.range !== null) {
        const allDiagnostics = args.diagnostics;
        const diagJson = [];
        const threeLineSnippet = [];
        const document = args.document;
        const key = args.range;
        if (document.lineCount === 1) {
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text));
        }
        else if (document.lineCount === 2) {
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text));
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line + 1, document.lineAt(key.start.line + 1).text));
        }
        else if (key.start.line > 1 && key.start.line < document.lineCount - 1) {
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line - 1, document.lineAt(key.start.line - 1).text));
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text));
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line + 1, document.lineAt(key.start.line + 1).text));
        }
        else if (key.start.line === document.lineCount - 1) {
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text));
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line - 1, document.lineAt(key.start.line - 1).text));
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line - 2, document.lineAt(key.start.line - 2).text));
        }
        else {
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text));
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line + 1, document.lineAt(key.start.line + 1).text));
            threeLineSnippet.push(new repository_1.LineSnippet(key.start.line + 2, document.lineAt(key.start.line + 2).text));
        }
        diagJson.push(new repository_1.Diagnostic(new repository_1.LineSnippet(args.range.start.line, args.document.lineAt(args.range.start.line).text), args.document.fileName, "Daniel", threeLineSnippet, "SENSITIVE_DATA_EXOPSURE", true));
        deleteDiagnostics(diagJson);
    }
    vscode.commands.executeCommand(exports.CREATE_DOT_ENV, { apikey: args.apikey, varName: args.varName });
    vscode.commands.executeCommand(exports.CREATE_GIT_IGNORE, { file: ".env", diagnostics: null });
    const noSpaces = args.document.getText().replace(/\s/g, "");
    switch (args.document.fileName.substring(args.document.fileName.length - 2, args.document.fileName.length)) {
        case "js":
            if (!noSpaces.includes(`importdotenvfrom'dotenv'`)) {
                vscode.commands.executeCommand(exports.ADD_TO_TOP_OF_CODE, { document: args.document, newLine: `import dotenv from 'dotenv';\n// Load environment variables from .env file
            \ndotenv.config();` });
            }
        case "ts":
            if (!noSpaces.includes(`importdotenvfrom'dotenv'`)) {
                vscode.commands.executeCommand(exports.ADD_TO_TOP_OF_CODE, { document: args.document, newLine: `import dotenv from 'dotenv';\n// Load environment variables from .env file
            \ndotenv.config();` });
            }
        case "py":
            var replacement = "";
            if (!noSpaces.includes(`fromdotenvimportload_dotenv`)) {
                replacement += "from dotenv import load_dotenv";
            }
            if (!noSpaces.includes(`importos`)) {
                replacement = "import os\n" + replacement;
            }
            vscode.commands.executeCommand(exports.ADD_TO_TOP_OF_CODE, { document: args.document, newLine: replacement });
    }
});
const storeKeyInDotEnv = vscode.commands.registerCommand(exports.STORE_KEY_IN_DOT_ENV, (args) => {
    // Read the existing content of the file
    fs.readFile(args.filePath, 'utf-8', async (err, data) => {
        if (err) {
            vscode.window.showErrorMessage(`Error reading the file: ${err.message}`);
            const updatedContent = `${args.varName}=${args.apikey}`;
            fs.writeFile(args.filePath, updatedContent, 'utf-8', (err) => {
                if (err) {
                }
                else {
                }
            });
        }
        else {
            if ((0, stringUtils_1.removeWhitespaces)(data).includes(args.varName)) {
                const response = await vscode.window.showInformationMessage(`We found an env variable of name ${args.varName}, proceeding will overwrite this value`, { modal: true }, 'Proceed');
                if (response === 'Proceed') {
                    updateVariableAtFile(args.filePath, args.varName, args.apikey);
                    // User clicked 'OK', perform the desired action
                    vscode.window.showInformationMessage('Updated env variable.');
                }
                else {
                    // User closed the dialog
                    vscode.window.showInformationMessage('You canceled.');
                }
            }
            else {
                const updatedContent = data + '\n' + `${args.varName}=${args.apikey}`;
                fs.writeFile(args.filePath, updatedContent, 'utf-8', (err) => {
                    if (err) {
                        vscode.window.showErrorMessage(`Error writing to the file: ${err.message}`);
                    }
                    else {
                    }
                });
            }
        }
    });
});
function updateVariableAtFile(filePath, varName, newValue) {
    var lineToReplace = -1; // Replace with the line number you want to change (0-based)
    const replacementText = `${varName}=${newValue}`; // Replace with the word you want to use as a replacement
    // Read the file content
    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            return;
        }
        // Split the content into an array of lines
        const lines = data.split('\n');
        for (let i = 0; i <= lines.length; i++) {
            if ((0, stringUtils_1.removeWhitespaces)(lines[i]).startsWith(varName)) {
                lineToReplace = i;
                break;
            }
        }
        // Check if the line number is valid
        if (lineToReplace >= 0 && lineToReplace < lines.length) {
            // Modify the desired line
            lines[lineToReplace] = replacementText;
            // Join the lines back into a single string
            const updatedContent = lines.join('\n');
            // Write the modified content back to the file
            fs.writeFile(filePath, updatedContent, 'utf-8', (err) => {
                if (err) {
                }
                else {
                }
            });
        }
        else {
        }
    });
}
const addLineToTopCommand = vscode.commands.registerCommand(exports.ADD_TO_TOP_OF_CODE, (args) => {
    const editor = vscode.window.activeTextEditor;
    if (editor) {
        const currentContent = editor.document.getText();
        const updatedContent = `${args.newLine}\n`;
        editor.edit((editBuilder) => {
            const documentStart = new vscode.Position(0, 0);
            editBuilder.insert(documentStart, updatedContent);
        });
    }
});
function deleteDiagnostics(diagnostics) {
    const finals = diagnostics.map((diag) => { return diag.toJson(); });
    const headers = {
        'Content-Type': 'application/json',
        "x-api-key": "YVawS7tr1SaBmeG4NVZt3OniEw52"
    };
    axios_1.default.delete("https://backend.withsix.co/vs-code/delete-multiple-diagnostics", { headers, data: finals })
        .then((response) => {
    })
        .catch((error) => {
    });
}
const createGitIgnoreCommand = vscode.commands.registerCommand(exports.CREATE_GIT_IGNORE, (args) => {
    if (args.diagnostics !== null) {
        const allDiagnostics = args.diagnostics;
        const diagJson = [];
        allDiagnostics.map((diag) => {
            const document = args.document;
            const key = diag.range;
            const threeLineSnippet = [];
            if (document.lineCount === 1) {
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text));
            }
            else if (document.lineCount === 2) {
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text));
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line + 1, document.lineAt(key.start.line + 1).text));
            }
            else if (key.start.line > 1 && key.start.line < document.lineCount - 1) {
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line - 1, document.lineAt(key.start.line - 1).text));
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text));
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line + 1, document.lineAt(key.start.line + 1).text));
            }
            else if (key.start.line === document.lineCount - 1) {
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text));
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line - 1, document.lineAt(key.start.line - 1).text));
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line - 2, document.lineAt(key.start.line - 2).text));
            }
            else {
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text));
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line + 1, document.lineAt(key.start.line + 1).text));
                threeLineSnippet.push(new repository_1.LineSnippet(key.start.line + 2, document.lineAt(key.start.line + 2).text));
            }
            diagJson.push(new repository_1.Diagnostic(new repository_1.LineSnippet(key.start.line, document.lineAt(key.start.line).text), document.fileName, "Daniel", threeLineSnippet, "SENSITIVE_DATA_EXOPSURE", true));
        });
        deleteDiagnostics(diagJson);
    }
    if (vscode.workspace.workspaceFolders) {
        const wsPath = vscode.workspace.workspaceFolders[0].uri.fsPath; // gets the path of the first workspace folder
        fs.readFile(wsPath + '/.gitignore', 'utf-8', (err, data) => {
            if (err) {
                updatedContent = args.file;
                fs.writeFile(wsPath + '/.gitignore', updatedContent, 'utf-8', (err) => {
                    if (err) {
                        vscode.window.showErrorMessage(`Error writing to the file: ${err.message}`);
                    }
                    else {
                        vscode.window.showInformationMessage(`Added ${args.file} to git ignore`);
                    }
                });
            }
            else {
                var updatedContent = data;
                if (!updatedContent.includes(args.file)) {
                    updatedContent = updatedContent + "\n" + args.file;
                    fs.writeFile(wsPath + '/.gitignore', updatedContent, 'utf-8', (err) => {
                        if (err) {
                        }
                        else {
                            vscode.window.showInformationMessage(`Added ${args.file} to git ignore`);
                        }
                    });
                }
            }
        });
    }
});
function registerApiKeysCommandInContext(context) {
    context.subscriptions.push(createGitIgnoreCommand);
    context.subscriptions.push(createDotEnvCommand);
    context.subscriptions.push(addLineToTopCommand);
    context.subscriptions.push(createApiKeyFix);
    context.subscriptions.push(storeKeyInDotEnv);
}
exports.registerApiKeysCommandInContext = registerApiKeysCommandInContext;
//# sourceMappingURL=commands.js.map