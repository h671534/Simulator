"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractFunctions = exports.parseCode = void 0;
function reformFunctionBody(code, snippet, startLine) {
    const allCodeLines = code.split('\n');
    const curCodeLine = allCodeLines[startLine];
    const snippetLines = snippet.split('\n');
    const result = [curCodeLine];
    for (const line of snippetLines.slice(1)) {
        result.push(line);
    }
    return result.join('\n');
}
function extractFunctionName(jsLine) {
    // Define a regular expression pattern to match function assignments
    const pattern = /\b(\w+)\s*=\s*(async\s*|\(\s*(\w+\s*,\s*)*\w*\s*\)\s*=>\s*|\s*function\s*\(\s*(\w+\s*,\s*)*\w*\s*\)\s*\()/;
    // Use regex.exec to find the match
    const match = jsLine.match(pattern);
    // If a match is found, return the function name
    if (match) {
        return match[1];
    }
    // Return null if no match is found
    return null;
}
async function parseCode(code) {
    console.log("Tried to parse code");
    return parser.parse(code);
}
exports.parseCode = parseCode;
function extractFunctions(node, code) {
    const functions = [];
    const traverseNode = (node) => {
        for (const child of node.children) {
            if (child.type === 'function_declaration') {
                let functionName = null;
                let functionBody = null;
                // Find the function name and body
                for (const subchild of child.namedChildren) {
                    if (subchild.type === 'identifier') {
                        functionName = subchild.text;
                    }
                    else if (subchild.type === 'statement_block') {
                        functionBody = subchild.text;
                    }
                }
                // If both name and body are found, add to the list
                if (functionName && functionBody) {
                    functions.push({
                        name: functionName,
                        code: reformFunctionBody(code, functionBody, child.startPosition.row),
                        startLine: child.startPosition.row,
                        endLine: child.endPosition.row + 1
                    });
                }
            }
            else if (child.type === 'arrow_function') {
                const line = code.split('\n')[child.startPosition.row];
                let functionName = extractFunctionName(line);
                let functionBody = null;
                // Find the function name and body
                for (const subchild of child.namedChildren) {
                    if (subchild.type === 'identifier') {
                        functionName = subchild.text;
                    }
                    else if (subchild.type === 'statement_block') {
                        functionBody = subchild.text;
                    }
                }
                // If both name and body are found, add to the list
                if (functionBody && functionName) {
                    functions.push({
                        name: functionName,
                        code: reformFunctionBody(code, functionBody, child.startPosition.row),
                        startLine: child.startPosition.row,
                        endLine: child.endPosition.row + 1
                    });
                }
            }
            // Recursively traverse child nodes
            traverseNode(child);
        }
    };
    traverseNode(node);
    return functions;
}
exports.extractFunctions = extractFunctions;
//# sourceMappingURL=typescriptUtils.js.map