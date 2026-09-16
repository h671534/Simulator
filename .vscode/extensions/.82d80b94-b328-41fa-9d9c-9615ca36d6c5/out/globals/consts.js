"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FILE_SEARCH_MAX_RESULTS = exports.FILE_SEARCH_EXCLUDE_PATTERNS = exports.PLACEHOLDER = exports.STORAGE_KEYS = exports.DEBOUNCE_TIME = exports.COMPLETION_TRIGGERS = exports.BRAND_NAME = void 0;
exports.BRAND_NAME = "getbot";
exports.COMPLETION_TRIGGERS = [
    " ",
    ".",
    "(",
    ")",
    "{",
    "}",
    "[",
    "]",
    ",",
    ":",
    "'",
    '"',
    "=",
    "<",
    ">",
    "/",
    "\\",
    "+",
    "-",
    "|",
    "&",
    "*",
    "%",
    "=",
    "$",
    "#",
    "@",
    "!",
];
exports.DEBOUNCE_TIME = 200;
exports.STORAGE_KEYS = {
    APPLY_EDIT_LAST_CONVERSATION: "getbot.apply-edit.last-conversation",
    IS_STREAMING: "getbot.is-streaming",
};
exports.PLACEHOLDER = {
    USER_INPUT: "{{user_prompt}}",
    FOLDER_FILE_NAMES: "{{folder_file_names}}",
};
exports.FILE_SEARCH_EXCLUDE_PATTERNS = [
    "**/node_modules/**",
    "**/.*/**",
    "**/.*",
    "**/dist/**",
    "**/build/**",
    "**/out/**",
    "**/tmp/**",
    "**/temp/**",
    "**/vendor/**",
];
exports.FILE_SEARCH_MAX_RESULTS = 200;
