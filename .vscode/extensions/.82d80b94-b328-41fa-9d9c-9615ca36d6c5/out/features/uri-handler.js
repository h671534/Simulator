"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerUriHandler = void 0;
var vscode = require("vscode");
var ACTIONS = {
    signin: handleSignIn,
};
function registerUriHandler(context) {
    context.subscriptions.push(vscode.window.registerUriHandler({
        handleUri: function (uri) {
            var searchParams = new URLSearchParams(uri.query);
            var action = searchParams.get("action");
            var handler = ACTIONS[action];
            if (!handler)
                return;
            handler(searchParams);
        },
    }));
}
exports.registerUriHandler = registerUriHandler;
function handleSignIn(searchParams) {
    var token = searchParams.get("token");
    if (!token)
        return;
    // handler sign in
}
