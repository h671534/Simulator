"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getJSON = void 0;
function getJSON(data) {
    try {
        return JSON.parse(data);
    }
    catch (error) {
        return null;
    }
}
exports.getJSON = getJSON;
