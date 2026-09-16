"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var KEY = "token";
var TokenManager = /** @class */ (function () {
    function TokenManager() {
    }
    TokenManager.setToken = function (token) {
        return this.globalState.update(KEY, token);
    };
    TokenManager.getToken = function () {
        var _a;
        return (_a = this.globalState.get(KEY)) !== null && _a !== void 0 ? _a : null;
    };
    return TokenManager;
}());
exports.default = TokenManager;
