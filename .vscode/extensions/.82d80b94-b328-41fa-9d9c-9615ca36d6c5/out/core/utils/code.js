"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPositionDetails = void 0;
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
