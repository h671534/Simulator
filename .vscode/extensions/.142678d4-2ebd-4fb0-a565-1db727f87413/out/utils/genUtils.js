"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TEN_SECOND_TEST_DELAY = exports.ONE_MINUTE_DELAY = exports.FOUR_HOURS_DELAY = exports.delay = void 0;
function delay(milliseconds) {
    return new Promise(resolve => {
        setTimeout(resolve, milliseconds);
    });
}
exports.delay = delay;
;
async function delayedFunction() {
    // Your code here
}
;
//export const FOUR_HOURS_DELAY=4 * 60 * 60 * 1000;
//export const ONE_MINUTE_DELAY=1 * 60 * 1000;
exports.FOUR_HOURS_DELAY = 4 * 60 * 60 * 1000;
exports.ONE_MINUTE_DELAY = 1 * 60 * 1000;
exports.TEN_SECOND_TEST_DELAY = 10 * 1000;
//# sourceMappingURL=genUtils.js.map