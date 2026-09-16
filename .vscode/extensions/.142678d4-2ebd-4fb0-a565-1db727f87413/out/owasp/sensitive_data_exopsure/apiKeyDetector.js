"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findApiKeys = void 0;
const stringUtils_1 = require("../../utils/stringUtils");
const vscode = require("vscode");
function findApiKeys(fileContents, fileName) {
    var gitignore = "";
    if (vscode.workspace.workspaceFolders) {
        var wsPath = vscode.workspace.workspaceFolders[0].uri.fsPath + "/.gitignore";
        gitignore = (0, stringUtils_1.readFromFileSync)(wsPath).replace(/\s/g, '');
    }
    // Define the regex pattern for detecting potential API keys within code strings.
    const apiKeys = [];
    if (gitignore.includes(fileName) && gitignore && gitignore.length > 0) {
        return apiKeys;
    }
    const beginPrivateindices = (0, stringUtils_1.findSubstringIndices)(fileContents, "-----BEGIN RSA PRIVATE KEY-----");
    const beginPublicIndices = (0, stringUtils_1.findSubstringIndices)(fileContents, "-----BEGIN RSA PUBLIC KEY-----");
    const endPrivateIndices = (0, stringUtils_1.findSubstringIndices)(fileContents, "-----END RSA PRIVATE KEY-----");
    const endPublicIndices = (0, stringUtils_1.findSubstringIndices)(fileContents, "-----END RSA PUBLIC KEY-----");
    const beginPrivateKeyIndices = (0, stringUtils_1.findSubstringIndices)(fileContents, "-----BEGIN PRIVATE KEY-----");
    const endPrivateKeyIndices = (0, stringUtils_1.findSubstringIndices)(fileContents, "-----END PRIVATE KEY-----");
    const beginPublicKeyIndices = (0, stringUtils_1.findSubstringIndices)(fileContents, "-----BEGIN PUBLIC KEY-----");
    const endPublicKeyIndices = (0, stringUtils_1.findSubstringIndices)(fileContents, "-----END PUBLIC KEY-----");
    const skTestIndices = (0, stringUtils_1.findSubstringIndices)(fileContents, "sk_test_");
    if (beginPrivateindices) {
        const [startRSAPrivateIndex, endRSAPrivateIndex] = beginPrivateindices;
        apiKeys.push({
            value: "-----BEGIN RSA PRIVATE KEY-----",
            variableName: (0, stringUtils_1.getVariableNamefromLine)(fileContents, "-----BEGIN RSA PRIVATE KEY-----"),
            start: startRSAPrivateIndex,
            end: endRSAPrivateIndex
        });
    }
    if (beginPublicIndices) {
        const [startRSAPublicIndex, endRSAPublicIndex] = beginPublicIndices;
        apiKeys.push({
            value: "-----BEGIN RSA PUBLIC KEY-----",
            variableName: (0, stringUtils_1.getVariableNamefromLine)(fileContents, "-----BEGIN RSA PUBLIC KEY-----"),
            start: startRSAPublicIndex,
            end: endRSAPublicIndex
        });
    }
    if (endPrivateIndices) {
        const [startRSAPrivateIndex, endRSAPrivateIndex] = endPrivateIndices;
        apiKeys.push({
            value: "-----END RSA PRIVATE KEY-----",
            variableName: (0, stringUtils_1.getVariableNamefromLine)(fileContents, "-----END PRIVATE KEY-----"),
            start: startRSAPrivateIndex,
            end: endRSAPrivateIndex
        });
    }
    if (endPublicIndices) {
        const [startRSAPrivateIndex, endRSAPrivateIndex] = endPublicIndices;
        apiKeys.push({
            value: "-----END RSA PUBLIC KEY-----",
            variableName: (0, stringUtils_1.getVariableNamefromLine)(fileContents, "-----END PRIVATE KEY-----"),
            start: startRSAPrivateIndex,
            end: endRSAPrivateIndex
        });
    }
    if (beginPrivateKeyIndices) {
        const [startRSAPrivateIndex, endRSAPrivateIndex] = beginPrivateKeyIndices;
        apiKeys.push({
            value: "-----BEGIN PRIVATE KEY-----",
            variableName: (0, stringUtils_1.getVariableNamefromLine)(fileContents, "-----END PRIVATE KEY-----"),
            start: startRSAPrivateIndex,
            end: endRSAPrivateIndex
        });
    }
    if (endPrivateKeyIndices) {
        const [startRSAPrivateIndex, endRSAPrivateIndex] = endPrivateKeyIndices;
        apiKeys.push({
            value: "-----END PRIVATE KEY-----",
            variableName: (0, stringUtils_1.getVariableNamefromLine)(fileContents, "-----END PRIVATE KEY-----"),
            start: startRSAPrivateIndex,
            end: endRSAPrivateIndex
        });
    }
    if (beginPublicKeyIndices) {
        const [startRSAPrivateIndex, endRSAPrivateIndex] = beginPublicKeyIndices;
        apiKeys.push({
            value: "-----END PRIVATE KEY-----",
            variableName: (0, stringUtils_1.getVariableNamefromLine)(fileContents, "-----END PRIVATE KEY-----"),
            start: startRSAPrivateIndex,
            end: endRSAPrivateIndex
        });
    }
    if (endPublicKeyIndices) {
        const [startRSAPrivateIndex, endRSAPrivateIndex] = endPublicKeyIndices;
        apiKeys.push({
            value: "-----END PRIVATE KEY-----",
            variableName: (0, stringUtils_1.getVariableNamefromLine)(fileContents, "-----END PRIVATE KEY-----"),
            start: startRSAPrivateIndex,
            end: endRSAPrivateIndex
        });
    }
    const stripeSecretTestRegex = /sk_test_[0-9a-zA-Z]{19,}/g;
    const stripeSecretLiveRegex = /sk_live_[0-9a-zA-Z]{19,}/g;
    const TestSecretRegex = /test_pk_[0-9a-zA-Z]{19,}/g;
    const PkLive = /pk_live_[0-9a-zA-Z]{19,}/g;
    const PKTest = /pk_test_[0-9a-zA-Z]{19,}/g;
    const AtLive = /at_live_[0-9a-zA-Z]{19,}/g;
    const AtTest = /at_test_[0-9a-zA-Z]{19,}/g;
    const stripeSecretTestMatches = [];
    let stripeTestMatch;
    while ((stripeTestMatch = stripeSecretTestRegex.exec(fileContents)) !== null) {
        stripeSecretTestMatches.push(stripeTestMatch);
    }
    while ((stripeTestMatch = stripeSecretLiveRegex.exec(fileContents)) !== null) {
        stripeSecretTestMatches.push(stripeTestMatch);
    }
    while ((stripeTestMatch = TestSecretRegex.exec(fileContents)) !== null) {
        stripeSecretTestMatches.push(stripeTestMatch);
    }
    while ((stripeTestMatch = PkLive.exec(fileContents)) !== null) {
        stripeSecretTestMatches.push(stripeTestMatch);
    }
    while ((stripeTestMatch = PKTest.exec(fileContents)) !== null) {
        stripeSecretTestMatches.push(stripeTestMatch);
    }
    while ((stripeTestMatch = AtLive.exec(fileContents)) !== null) {
        stripeSecretTestMatches.push(stripeTestMatch);
    }
    stripeSecretTestMatches.map(match => {
        apiKeys.push({
            value: match[0],
            variableName: (0, stringUtils_1.getVariableNamefromLine)(fileContents, match[0]),
            start: match.index,
            end: match.index + match[0].length
        });
    });
    // Define the regex pattern for the second API key pattern.
    const apiKeySecondPattern = /(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{18,}/g;
    const matches = [];
    let match;
    while ((match = apiKeySecondPattern.exec(fileContents)) !== null) {
        matches.push(match);
    }
    matches.map(match => {
        apiKeys.push({
            value: match[0],
            variableName: (0, stringUtils_1.getVariableNamefromLine)(fileContents, match[0]),
            start: match.index,
            end: match.index + match[0].length
        });
    });
    return apiKeys;
}
exports.findApiKeys = findApiKeys;
//# sourceMappingURL=apiKeyDetector.js.map