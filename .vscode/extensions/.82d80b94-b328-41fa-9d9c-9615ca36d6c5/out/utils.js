"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFileDetailsForMessageMeta = exports.getPositionDetails = void 0;
var path_1 = require("path");
function getPositionDetails(selection, document) {
    if (selection.isEmpty) {
        return {
            start: { line: 0, character: 0 },
            end: {
                line: document.lineCount,
                character: document.lineAt(document.lineCount - 1).text.length,
            },
        };
    }
    return {
        start: {
            line: selection.start.line,
            character: selection.start.character,
        },
        end: {
            line: selection.end.line,
            character: selection.end.character,
        },
    };
}
exports.getPositionDetails = getPositionDetails;
function getFileDetailsForMessageMeta(editor) {
    var selection = editor.selection, document = editor.document;
    var _a = getPositionDetails(selection, document), end = _a.end, start = _a.start;
    return {
        name: (0, path_1.parse)(editor.document.fileName).base,
        path: document.fileName,
        language: document.languageId,
        selection: {
            start: start,
            end: end,
            characters: document.getText(selection).length,
        },
    };
}
exports.getFileDetailsForMessageMeta = getFileDetailsForMessageMeta;
