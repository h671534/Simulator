"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var get_json_1 = require("./get-json");
var StreamParser = /** @class */ (function () {
    function StreamParser() {
        this.decoder = new TextDecoder();
    }
    StreamParser.prototype.parseChunk = function (encoded) {
        var chunk = this.decoder.decode(encoded);
        var lines = chunk.split("\n\n");
        var completeChunks = [];
        for (var _i = 0, lines_1 = lines; _i < lines_1.length; _i++) {
            var line = lines_1[_i];
            var message = line.replace("\ndata: ", "").replace(/^data: /g, "");
            var json = (0, get_json_1.getJSON)(message);
            if (json) {
                completeChunks.push(json);
            }
        }
        return completeChunks;
    };
    return StreamParser;
}());
exports.default = StreamParser;
