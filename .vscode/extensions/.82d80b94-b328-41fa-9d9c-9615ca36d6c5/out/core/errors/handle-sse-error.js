"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleSSEError = void 0;
var vscode = require("vscode");
var env_1 = require("../../globals/env");
var open_external_1 = require("../utils/open-external");
var api_error_1 = require("./api-error");
function handleSSEError(_error) {
    if (_error.message.toLowerCase().includes("abort")) {
        return;
    }
    var err = _error;
    if (err.code === api_error_1.ErrorCode.AlreadyStreamLoading) {
        vscode.window.showErrorMessage("Please, wait for the previous request to complete");
        return;
    }
    if (err.code === api_error_1.ErrorCode.AccountNotActivated ||
        err.code === api_error_1.ErrorCode.ExpiredTrialAccount ||
        err.code === api_error_1.ErrorCode.SubscriptionQuotaReached ||
        err.code === api_error_1.ErrorCode.InsufficientCredits) {
        vscode.window.showErrorMessage(err.message, "Upgrade").then(function (value) {
            if (value === "Upgrade") {
                (0, open_external_1.openExternal)("".concat((0, env_1.getEnv)().BASE_URL, "/subscriptions"));
            }
        });
        return;
    }
    if (err.code === api_error_1.ErrorCode.UnauthorizedError) {
        vscode.window
            .showErrorMessage("Please, authenticate to continue", "Sign in")
            .then(function (value) {
            if (value === "Sign in") {
                vscode.commands.executeCommand("getbot.authenticate");
            }
        });
        return;
    }
    vscode.window
        .showErrorMessage("".concat(err.message, ". Please, contact us, if the problem persists"), "Contact Us")
        .then(function (value) {
        if (value === "Contact Us") {
            (0, open_external_1.openExternal)("".concat((0, env_1.getEnv)().BASE_URL, "/contact"));
        }
    });
}
exports.handleSSEError = handleSSEError;
