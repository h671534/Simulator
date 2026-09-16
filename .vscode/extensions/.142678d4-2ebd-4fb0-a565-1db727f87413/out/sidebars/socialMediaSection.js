"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readHtmlFile = exports.SocialMediaViewProvider = void 0;
const path = require("path");
const fs = require("fs");
class SocialMediaViewProvider {
    resolveWebviewView(webviewView) {
        this._view = webviewView;
        this._update();
        webviewView.onDidChangeVisibility(() => {
            if (webviewView.visible) {
                this._update();
            }
        });
    }
    _update() {
        if (this._view) {
            this._view.webview.html = this._getHtmlContent();
        }
    }
    _getHtmlContent() {
        return readHtmlFile(path.join(__filename, '..', '..', 'templates', 'socialMediaView.html'));
    }
}
exports.SocialMediaViewProvider = SocialMediaViewProvider;
function readHtmlFile(filePath) {
    try {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        return fileContent;
    }
    catch (error) {
        return "";
    }
}
exports.readHtmlFile = readHtmlFile;
//# sourceMappingURL=socialMediaSection.js.map