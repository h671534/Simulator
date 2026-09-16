"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMetaForApplyEdit = exports.getFileDetailsForMessageMeta = void 0;
var node_path_1 = require("node:path");
var consts_1 = require("../../globals/consts");
var get_position_details_1 = require("./get-position-details");
function getFileDetailsForMessageMeta(editor) {
    var selection = editor.selection, document = editor.document;
    var _a = (0, get_position_details_1.getPositionDetails)(selection, document), end = _a.end, start = _a.start;
    return {
        name: (0, node_path_1.parse)(editor.document.fileName).base,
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
function getMetaForApplyEdit(systemPrompt, userPrompt) {
    return {
        userPromptIndex: {
            start: systemPrompt.indexOf(consts_1.PLACEHOLDER.USER_INPUT),
            end: systemPrompt.indexOf(consts_1.PLACEHOLDER.USER_INPUT) + userPrompt.length,
        },
    };
}
exports.getMetaForApplyEdit = getMetaForApplyEdit;
