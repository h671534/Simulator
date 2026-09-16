"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clearCache = exports.clearAllCache = exports.getDataFromCache = exports.saveDataToCache = exports.CODEFIX_RATING_MADE = exports.JOIN_COMMUNITY = exports.RATING_MADE = exports.SURVEY_MADE = exports.DIAGNOSTICS_USED = exports.SEEN_USE_CHAT_MODAL = exports.ADDED_BILLING = exports.JWT = exports.PASSWORD = exports.TEMP_APIKEY = exports.TIME_DOWNNLOADED = exports.REGISTERED = exports.LOGGEDIN = exports.REMEMBERME = exports.USERNAME = exports.EMAIL = exports.APIKEY = void 0;
exports.APIKEY = "API_KEY";
exports.EMAIL = "EMAIL";
exports.USERNAME = "USERNAME";
exports.REMEMBERME = "REMEMBER_ME";
exports.LOGGEDIN = "LOGGEDIN";
exports.REGISTERED = "REGISTERED";
exports.TIME_DOWNNLOADED = "TIME_DOWNLOADED";
exports.TEMP_APIKEY = "TEMP_API_KEY";
exports.PASSWORD = "PASSWORD";
exports.JWT = "JWT";
exports.ADDED_BILLING = "ADDED_BILLING";
exports.SEEN_USE_CHAT_MODAL = "SEEN_USE_CHAT_MODAL";
exports.DIAGNOSTICS_USED = "DIAGNOSTICS_USED";
exports.SURVEY_MADE = "SURVEY_MADE";
exports.RATING_MADE = "RATING_MADE";
exports.JOIN_COMMUNITY = "JOIN_COMMUNITY";
exports.CODEFIX_RATING_MADE = "CODEFIX_RATING_MADE";
function saveDataToCache(context, key, data) {
    // Store data in the global state
    context.globalState.update(key, data);
}
exports.saveDataToCache = saveDataToCache;
function getDataFromCache(context, key, defaultValue) {
    // Retrieve data from the global state
    return context.globalState.get(key, defaultValue);
}
exports.getDataFromCache = getDataFromCache;
function clearAllCache(context) {
    context.globalState.update(exports.APIKEY, undefined);
    context.globalState.update(exports.EMAIL, undefined);
    context.globalState.update(exports.USERNAME, undefined);
    context.globalState.update(exports.REMEMBERME, undefined);
    context.globalState.update(exports.LOGGEDIN, undefined);
    context.globalState.update(exports.TEMP_APIKEY, undefined);
    context.globalState.update(exports.TIME_DOWNNLOADED, undefined);
    context.globalState.update(exports.REGISTERED, undefined);
    context.globalState.update(exports.ADDED_BILLING, undefined);
    context.globalState.update(exports.DIAGNOSTICS_USED, undefined);
    //context.globalState.update(RATING_MADE, undefined);
    context.globalState.update(exports.SURVEY_MADE, undefined);
    context.globalState.update(exports.PASSWORD, undefined);
    context.globalState.update(exports.JOIN_COMMUNITY, undefined);
    context.globalState.update(exports.SEEN_USE_CHAT_MODAL, undefined);
}
exports.clearAllCache = clearAllCache;
function clearCache(context, name) {
    context.globalState.update(name, undefined);
}
exports.clearCache = clearCache;
//# sourceMappingURL=projectUtils.js.map