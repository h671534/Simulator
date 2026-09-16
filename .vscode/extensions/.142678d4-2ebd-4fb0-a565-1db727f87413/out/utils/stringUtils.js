"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractGoFunctionName = exports.extractPythonFunctionName = exports.extractJavascriptFunctionName = exports.findMultilineSubstring = exports.findCodeSubstringLocation = exports.removeWhitespaces = exports.readFromFileSync = exports.getVariableNamefromLine = exports.findOriginalMatch = exports.countAndRemoveSpecialCharactersApartFromEqualsto = exports.removeSpecialCharacters = exports.findSubstringIndices = exports.countSpecialCharacters = void 0;
const fs = require("fs");
const vscode = require("vscode");
function countSpecialCharacters(inputString) {
    // Define a regular expression to match non-alphanumeric characters
    const specialCharRegex = /[^a-zA-Z0-9]/g;
    // Use the regex to find and count the special characters
    const specialChars = inputString.match(specialCharRegex);
    // Remove all special characters from the string
    const stringWithoutSpecialChars = inputString.replace(specialCharRegex, '');
    return specialChars ? specialChars.length : 0;
}
exports.countSpecialCharacters = countSpecialCharacters;
function findSubstringIndices(mainString, substring) {
    const startIndex = mainString.indexOf(substring);
    if (startIndex !== -1) {
        const endIndex = startIndex + substring.length - 1;
        return [startIndex, endIndex];
    }
    else {
        return null; // Substring not found
    }
}
exports.findSubstringIndices = findSubstringIndices;
function removeSpecialCharacters(inputString) {
    // Define a regular expression to match non-alphanumeric characters
    const specialCharRegex = /[^a-zA-Z0-9]/g;
    // Use the regex to replace all special characters with an empty string
    const stringWithoutSpecialChars = inputString.replace(specialCharRegex, '');
    return stringWithoutSpecialChars;
}
exports.removeSpecialCharacters = removeSpecialCharacters;
function countAndRemoveSpecialCharactersApartFromEqualsto(inputString) {
    // Define a regular expression to match special characters apart from =
    const specialCharRegex = /[!@#$%^&*()_+{}\[\]:;"'<>,.?/|\\-]/g;
    // Use the regex to find and count the special characters
    const specialChars = inputString.match(specialCharRegex);
    // Use the regex to replace all special characters (apart from =) with an empty string
    const cleanedString = inputString.replace(specialCharRegex, '');
    return {
        count: specialChars ? specialChars.length : 0,
        cleanedString,
    };
}
exports.countAndRemoveSpecialCharactersApartFromEqualsto = countAndRemoveSpecialCharactersApartFromEqualsto;
function replaceSpecialCharactersWithWhiteSpaces(inputString) {
    const specialCharRegex = /[!@#$%^&*()_+{}\[\]:;"'<>,.?/|\\-]/g;
    // Use the regex to replace all special characters (apart from =) with an empty string
    const cleanedString = inputString.replace(specialCharRegex, ' ');
    return cleanedString;
}
function findOriginalMatch(original, query) {
    const wordsArray = original.split(/\s+/);
    for (const word of wordsArray) {
        if (countAndRemoveSpecialCharactersApartFromEqualsto(word).cleanedString === query) {
            return replaceSpecialCharactersWithWhiteSpaces(word);
        }
    }
    return "";
}
exports.findOriginalMatch = findOriginalMatch;
function getVariableNamefromLine(line, apiKey) {
    const wordsArray = line.replace(/[`'"]/g, "").split(/\s+/);
    const indexOfApiKey = wordsArray.indexOf(apiKey);
    if (indexOfApiKey >= 2) {
        return wordsArray[indexOfApiKey - 2].toUpperCase();
    }
    else {
        const charBeforeApiKey = getCharacterBeforeSubstring(line.replace(/[\s`'"]/g, ''), apiKey);
        if (charBeforeApiKey === "=") {
            if (getWordBeforeEquals(line).length >= 1) {
                return getWordBeforeEquals(line).toUpperCase();
            }
            else {
                return apiKey.substring(0, 7).toUpperCase();
            }
        }
    }
    return apiKey.substring(0, 7).toUpperCase();
}
exports.getVariableNamefromLine = getVariableNamefromLine;
function getWordBeforeEquals(inputString) {
    const regex = /(\w+)\s*=/; // Matches a word followed by an equals sign
    const match = regex.exec(inputString);
    if (match) {
        // The word before the equals sign is captured in the first group
        return match[1];
    }
    else {
        return ""; // Equals sign not found or no word before it
    }
}
function getCharacterBeforeSubstring(inputString, substring) {
    const index = inputString.indexOf(substring);
    if (index === -1) {
        return null; // Substring not found in the input string
    }
    if (index > 0) {
        // Make sure we're not at the beginning of the string
        return inputString[index - 1];
    }
    return null; // Substring is at the beginning of the input string
}
function readFromFileSync(filePath) {
    try {
        const fileContent = fs.readFileSync(filePath, 'utf8');
        return fileContent;
    }
    catch (err) {
        return ''; // Handle the error and return an appropriate value
    }
}
exports.readFromFileSync = readFromFileSync;
function removeWhitespaces(inputString) {
    // Use a regular expression to replace all whitespace characters with an empty string
    return inputString.replace(/\s/g, '');
}
exports.removeWhitespaces = removeWhitespaces;
function findCodeSubstringLocation(codeBase, targetSubstring) {
    const lines = codeBase.split('\n');
    let startLine = -1;
    let endLine = -1;
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes(targetSubstring.split('\n')[0]) && startLine === -1) {
            startLine = i + 1;
            let foundMultiline = true;
            for (let j = 1; j < targetSubstring.split('\n').length; j++) {
                if (!lines[i + j].includes(targetSubstring.split('\n')[j])) {
                    foundMultiline = false;
                    break;
                }
            }
            if (foundMultiline) {
                endLine = i + targetSubstring.split('\n').length;
                break;
            }
        }
    }
    if (startLine !== -1 && endLine !== -1) {
        return { startLine, endLine };
    }
    else {
        return null;
    }
}
exports.findCodeSubstringLocation = findCodeSubstringLocation;
function findMultilineSubstring(document, substring) {
    const index = document.getText().indexOf(substring);
    if (index !== -1) {
        const startPos = document.positionAt(index);
        const endPos = document.positionAt(index + substring.length);
        const range = new vscode.Range(startPos, endPos);
        return { start: startPos.line, end: endPos.line };
    }
    return null;
}
exports.findMultilineSubstring = findMultilineSubstring;
function extractJavascriptFunctionName(codeString) {
    const firstLine = codeString.split('\n')[0];
    const arrowFunctionRegex = /const\s*([\w$]+)\s*=\s*(?:async\s*)?\(.*\)\s*=>\s*{/;
    //const arrowFnctionNoAsyncRegex = /const\s*([\w$]+)\s*=\s*async\s*\(.*\)\s*=>\s*{/;
    // Regular expression for traditional function declarations
    const functionDeclarationRegex = /function\s*([\w$]+)\s*\(/;
    // Test for arrow function
    const arrowFunctionMatch = codeString.match(arrowFunctionRegex);
    if (arrowFunctionMatch && arrowFunctionMatch[1]) {
        return arrowFunctionMatch[1];
    }
    // Test for traditional function declaration
    const functionDeclarationMatch = codeString.match(functionDeclarationRegex);
    if (functionDeclarationMatch && functionDeclarationMatch[1]) {
        return functionDeclarationMatch[1];
    }
    // If no match is found, return null
    return "";
}
exports.extractJavascriptFunctionName = extractJavascriptFunctionName;
function extractPythonFunctionName(code) {
    // Define a regular expression to match Python function definitions
    const regex = /def\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/;
    // Use the regular expression to find matches in the code
    const match = code.match(regex);
    // Check if a match was found
    if (match && match[1]) {
        // Extracted function name is in match[1]
        return match[1];
    }
    else {
        // No match found
        return "";
    }
}
exports.extractPythonFunctionName = extractPythonFunctionName;
function extractGoFunctionName(code) {
    // Define a regular expression to match Python function definitions
    const regex = /def\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/;
    // Use the regular expression to find matches in the code
    const match = code.match(regex);
    // Check if a match was found
    if (match && match[1]) {
        // Extracted function name is in match[1]
        return match[1];
    }
    else {
        // No match found
        return "";
    }
}
exports.extractGoFunctionName = extractGoFunctionName;
//# sourceMappingURL=stringUtils.js.map