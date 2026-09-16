"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var consts_1 = require("../globals/consts");
var extension_context_1 = require("../globals/extension-context");
var ConfigManager = /** @class */ (function () {
    function ConfigManager() {
        this.memento = (0, extension_context_1.getExtensionContext)().globalState;
    }
    ConfigManager.getInstance = function () {
        if (this.instance === null) {
            this.instance = new ConfigManager();
        }
        return this.instance;
    };
    Object.defineProperty(ConfigManager.prototype, "isStreamLoading", {
        get: function () {
            return this.memento.get(consts_1.STORAGE_KEYS.IS_STREAMING, false);
        },
        set: function (value) {
            this.memento.update(consts_1.STORAGE_KEYS.IS_STREAMING, value);
        },
        enumerable: false,
        configurable: true
    });
    ConfigManager.instance = null;
    return ConfigManager;
}());
exports.default = ConfigManager;
