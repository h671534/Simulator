"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var cors = require("cors");
var express = require("express");
var vscode = require("vscode");
var AuthManager = /** @class */ (function () {
    function AuthManager() {
    }
    AuthManager.openWeb = function () {
        vscode.env.openExternal(vscode.Uri.parse("https://getbot.ai/login?next=vscode"));
    };
    AuthManager.onRequest = function (onComplete) {
        var _this = this;
        var app = express();
        var PORT = process.env.PORT || 54321;
        app.use(express.json());
        app.use(cors());
        if (!this.server) {
            this.server = app.listen(PORT, function () {
                _this.openWeb();
            });
        }
        else {
            this.openWeb();
        }
        this.server.on("close", function () {
            _this.server = null;
        });
        app.get("/auth/:token", function (req, res) {
            var _a;
            var token = req.params.token;
            if (!token) {
                return res.status(500).send("No token provided");
            }
            onComplete(token);
            res.status(200).send("Authenticated");
            (_a = _this.server) === null || _a === void 0 ? void 0 : _a.close();
            return;
        });
    };
    return AuthManager;
}());
exports.default = AuthManager;
