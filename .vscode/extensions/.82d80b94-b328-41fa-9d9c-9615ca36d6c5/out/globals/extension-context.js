"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExtensionContext = exports.setExtensionContext = void 0;
var getbotExtensionContext = null;
function setExtensionContext(context) {
    getbotExtensionContext = context;
}
exports.setExtensionContext = setExtensionContext;
function getExtensionContext() {
    if (!getbotExtensionContext) {
        throw new Error("Extension context not set");
    }
    return getbotExtensionContext;
}
exports.getExtensionContext = getExtensionContext;
