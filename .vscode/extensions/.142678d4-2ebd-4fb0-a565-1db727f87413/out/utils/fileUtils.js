"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectFolder = exports.insertMultilineSnippet = exports.createFileInDirectory = void 0;
const fs = require("fs/promises");
const vscode = require("vscode");
const codeLens_1 = require("../gpt3/codeLens");
function checkFileExists(filePath) {
    try {
        fs.access(filePath);
    }
    catch (error) {
    }
}
function createFileInDirectory(directory, fileName, fileContent) {
    const baseDirectory = './'; // Use the base directory as the current working directory
    try {
        const filePath = `${directory}/${fileName}`;
        fs.writeFile(filePath, fileContent);
    }
    catch (error) {
    }
}
exports.createFileInDirectory = createFileInDirectory;
function insertMultilineSnippet(snippetText, line, needsConfirmation = false) {
    // Define the range where the snippet should be inserted (line 10 in this example)
    const range = new vscode.Range(new vscode.Position(line - 1, 0), new vscode.Position(line + countLines(snippetText) - 1, 0));
    // Create a TextEdit object
    const edit = new vscode.TextEdit(range, snippetText);
    // Apply the TextEdit to the document
    var editBuilder = new vscode.WorkspaceEdit();
    console.log("Current Document file name is editor is ", codeLens_1.curDocument);
    if (codeLens_1.curDocument) {
        console.log("Current Document file name is ", codeLens_1.curDocument.fileName);
        if (codeLens_1.curDocument.fileName.endsWith(".git")) {
            const doc = getDocumentByFilename(codeLens_1.curDocument.fileName.replace(".git", ""));
            if (doc !== undefined) {
                editBuilder.replace(doc.uri, range, snippetText, { needsConfirmation: needsConfirmation, label: " sixth" });
                vscode.workspace.applyEdit(editBuilder).then(success => {
                    if (success) {
                    }
                    else {
                        console.log("Adding file was not success");
                    }
                });
            }
        }
        else {
            editBuilder.replace(codeLens_1.curDocument.uri, range, snippetText, { needsConfirmation: needsConfirmation, label: " sixth" });
            vscode.workspace.applyEdit(editBuilder).then(success => {
                if (success) {
                }
                else {
                }
            });
        }
    }
}
exports.insertMultilineSnippet = insertMultilineSnippet;
async function selectFolder() {
    // Show folder selection dialog
    const uri = await vscode.window.showOpenDialog({
        canSelectFiles: false,
        canSelectFolders: true,
        canSelectMany: false,
        openLabel: 'Select Destination Folder'
    });
    // Check if a folder was selected
    if (uri && uri.length > 0) {
        // Return the path of the selected folder
        return uri[0].fsPath;
    }
    else {
        return undefined; // Return undefined if no folder was selected
    }
}
exports.selectFolder = selectFolder;
function countLines(multilineString) {
    // Split the string by newline characters
    const lines = multilineString.split('\n');
    // Count the number of lines
    const lineCount = lines.length;
    return lineCount;
}
// Example
function getDocumentByFilename(filename) {
    // Iterate through all open documents
    for (const document of vscode.workspace.textDocuments) {
        // Check if the filename matches
        if (document.fileName === filename) {
            return document;
        }
    }
    return undefined; // If no matching document is found
}
//# sourceMappingURL=fileUtils.js.map