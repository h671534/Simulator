"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FILE_SEARCH_EXCLUDE_PATTERNS_REGEX = exports.JSON_REGEX = void 0;
exports.JSON_REGEX = /^\s*{[\s\S]*?}\s*\n{2}/;
exports.FILE_SEARCH_EXCLUDE_PATTERNS_REGEX = new RegExp(".(png|webp|jpg|jpeg|gif|ico|svg)$");
