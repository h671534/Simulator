"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveTheme = void 0;
var vscode = require("vscode");
function resolveTheme() {
    var activeTheme = vscode.window.activeColorTheme;
    switch (activeTheme.kind) {
        case vscode.ColorThemeKind.Light:
            return "light";
        case vscode.ColorThemeKind.Dark:
            return "dark";
        case vscode.ColorThemeKind.HighContrast:
            return "hc";
        default:
            return "light";
    }
}
exports.resolveTheme = resolveTheme;
