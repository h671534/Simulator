"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var extension_context_1 = require("../globals/extension-context");
var KEY = "token";
var TokenManager = /** @class */ (function () {
    function TokenManager() {
        this.globalState = (0, extension_context_1.getExtensionContext)().globalState;
    }
    TokenManager.getInstance = function () {
        if (!this._instance) {
            this._instance = new TokenManager();
        }
        return this._instance;
    };
    TokenManager.prototype.setToken = function (token) {
        return this.globalState.update(KEY, token);
    };
    TokenManager.prototype.getToken = function () {
        var _a;
        return (_a = this.globalState.get(KEY)) !== null && _a !== void 0 ? _a : null;
    };
    return TokenManager;
}());
exports.default = TokenManager;
