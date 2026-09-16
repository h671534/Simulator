"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleError = exports.ApiError = exports.ErrorCode = void 0;
var ErrorCode;
(function (ErrorCode) {
    ErrorCode["ValidationError"] = "validation_error";
    ErrorCode["SubscriptionQuotaReached"] = "SubscriptionQuotaReached";
    ErrorCode["InsufficientCredits"] = "InsufficientCredits";
    ErrorCode["CannotFindUser"] = "CannotFindUser";
    ErrorCode["ExpiredTrialAccount"] = "ExpiredTrialAccount";
    ErrorCode["AccountNotActivated"] = "AccountNotActivated";
    ErrorCode["UnauthorizedError"] = "UnauthorizedError";
    ErrorCode["ClientError"] = "ClientError";
    ErrorCode["AlreadyStreamLoading"] = "AlreadyStreamLoading";
})(ErrorCode || (exports.ErrorCode = ErrorCode = {}));
var ApiError = /** @class */ (function (_super) {
    __extends(ApiError, _super);
    function ApiError(code, message) {
        var _this = _super.call(this) || this;
        _this.code = code;
        _this.message = message;
        return _this;
    }
    return ApiError;
}(Error));
exports.ApiError = ApiError;
function handleError(error) {
    if (Array.isArray(error.message)) {
        error = error.message[0];
    }
    throw new ApiError(error.code, error.message);
}
exports.handleError = handleError;
