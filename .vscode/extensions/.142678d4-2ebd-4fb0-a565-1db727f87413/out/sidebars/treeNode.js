"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fillTemplate = exports.ContinueGUIWebviewViewProvider = exports.TreeViewExample = exports.TreeNode = void 0;
const vscode = require("vscode");
const fs = require("fs");
const authPanel_1 = require("../auth/authPanel");
const extension_1 = require("../extension");
const socketListener_1 = require("../gpt3/socketListener");
const commands_1 = require("../gpt3/commands");
const axios_1 = require("axios");
const authPanel_2 = require("../auth/authPanel");
const projectUtils_1 = require("../utils/projectUtils");
const extension_2 = require("../extension");
class TreeNode {
    constructor(label, htmlContent, children = [], collapsibleState = vscode.TreeItemCollapsibleState.Collapsed, iconPath, command) {
        this.label = label;
        this.htmlContent = htmlContent;
        this.children = children;
        this.collapsibleState = collapsibleState;
        this.iconPath = iconPath;
        this.command = command;
    }
    getTreeItem() {
        const treeItem = {
            label: this.label,
            collapsibleState: this.collapsibleState,
            command: this.command,
            iconPath: this.iconPath,
        };
        return treeItem;
    }
    getChildren() {
        return this.children;
    }
    getWebview() {
        if (this.htmlContent) {
            const webview = vscode.window.createWebviewPanel('htmlContent', this.label, // Title of the webview
            vscode.ViewColumn.One, {
                enableScripts: true,
            });
            webview.webview.html = this.htmlContent;
            return webview.webview;
        }
        return undefined;
    }
}
exports.TreeNode = TreeNode;
class TreeViewExample {
    constructor() {
        this._onDidChangeTreeData = new vscode.EventEmitter();
        this.onDidChangeTreeData = this._onDidChangeTreeData.event;
        this.rootNodes = [
            new TreeNode('Parent 1', '<b>HTML Content</b>', [
                new TreeNode('Child 1-1', undefined, [], vscode.TreeItemCollapsibleState.None, vscode.ThemeIcon.File),
                new TreeNode('Child 1-2', '<i>Italic HTML Content</i>', [new TreeNode('Grandchild 1-2-1')], vscode.TreeItemCollapsibleState.Collapsed, vscode.ThemeIcon.Folder),
            ]),
        ];
    }
    refresh() {
        this._onDidChangeTreeData.fire(undefined);
    }
    getTreeItem(element) {
        return element.getTreeItem();
    }
    getChildren(element) {
        if (element) {
            return element.getChildren();
        }
        else {
            return this.rootNodes;
        }
    }
    resolveTreeItem(item) {
        const treeItem = item.getTreeItem();
        if (item.htmlContent) {
            treeItem.command = {
                command: 'extension.openWebview',
                title: 'Open Webview',
                arguments: [item],
            };
        }
        return treeItem;
    }
    resolveWebviewView(item) {
        return item.getWebview();
    }
}
exports.TreeViewExample = TreeViewExample;
class ContinueGUIWebviewViewProvider {
    resolveWebviewView(webviewView, _context, _token) {
        try {
            webviewView.webview.options = {
                ...webviewView.webview.options,
                enableScripts: true
            };
            var firstHTMlSet = false;
            var onChatUi = false;
            const html = fs.readFileSync(__dirname + "/sidebar.html", 'utf-8');
            var prevSideBar = "";
            var prevSideBarDiag = [];
            var newHtml = "";
            axios_1.default.get("https://backend.withsix.co/vs-code/get_user_vscode_free_usage_info", {
                headers: {
                    'x-api-key': (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.APIKEY, "")
                }
            }).then(response => {
                const json = response.data;
                //newHtml = fillTemplate(html, json["detail"]["free_trial_duration"], "DAYS_LEFT");
                const sub = (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.ADDED_BILLING, "");
                if (sub === "false" || sub === "") {
                    newHtml = fillTemplate(html, "Free-tier", "DAYS_LEFT");
                }
                else {
                    newHtml = fillTemplate(html, "Standard-tier", "DAYS_LEFT");
                }
                webviewView.webview.html = newHtml;
                prevSideBar = newHtml;
                firstHTMlSet = true;
            });
            setInterval(() => {
                if (firstHTMlSet && !onChatUi) {
                    if (prevSideBarDiag !== extension_1.sideBarDiagnostics) {
                        newHtml = fillTemplate(prevSideBar, JSON.stringify(extension_1.sideBarDiagnostics), "REPLACE_THIS");
                        webviewView.webview.html = newHtml;
                        prevSideBarDiag = extension_1.sideBarDiagnostics;
                    }
                }
            }, 2000);
            if (extension_2.globalChatWss.socket !== null) {
                extension_2.globalChatWss.socket.onmessage = (event) => {
                    const json = JSON.parse(event.data.toString());
                    webviewView.webview.postMessage({
                        command: "fill_text",
                        value: json
                    });
                };
            }
            webviewView.webview.onDidReceiveMessage(async (message) => {
                if (message.command === "log_event") {
                }
                if (message.command === "chat_timeout") {
                    //vscode.window.showInformationMessage("Chat response timeout, please check your internet connection.");
                }
                if (message.command === "showUploadFileModal") {
                    if ((0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), "ADDED_BILLING", null)) {
                        vscode.window.showInformationMessage("This feature is about 70-80% done. Don't worry you won't be billed till when it done, and you will be the first to know when it is ready 😊", { modal: true });
                    }
                    else {
                        if (message.value === "JIRA") {
                            vscode.window.showInformationMessage("This is an enterprise level feature, Enterprise level features helps boost your company's productivity by over 250%!!, and it comes with tons of features important to make your business succesful and reduce running cost", { modal: true }, "Get started now.").then(async (selection) => {
                                if (selection === "Get started now.") {
                                    const panel = vscode.window.createWebviewPanel('centeredInput', 'Update your billing Info', vscode.ViewColumn.Active, // Show in the active editor column
                                    {
                                        enableScripts: true,
                                    });
                                    panel.webview.html = (0, authPanel_1.createJiraBillingPanel)();
                                    panel.webview.onDidReceiveMessage((message) => {
                                        if (message.command === "billing_submit") {
                                            vscode.window.showInformationMessage("Updating your billing info");
                                            (0, authPanel_1.initPaymentForUser)((0, extension_1.getExtensionContext)(), message.value["id"], (message) => {
                                                panel.dispose();
                                            }, (message) => {
                                            });
                                        }
                                        if (message.command === "error") {
                                            vscode.window.showInformationMessage(message.value);
                                        }
                                    });
                                    axios_1.default.post("https://backend.withsix.co/vs-code/log_user_requested_next_feature", {
                                        "email": (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.EMAIL, "anonymous"),
                                        "feature": "ENTERPRISE_JIRA_REQUEST"
                                    }).then(response => {
                                    });
                                }
                            });
                        }
                        else {
                            vscode.window.showInformationMessage("Oops you need to upgrade to a paid version to do that, Boost your productivity by over 250%!!, It's jst $5 per month, same price as a Big Mac 😅. You can cancel at anytime too 😊", { modal: true }, "Add billing info.").then(selection => {
                                if (selection === "Add billing info.") {
                                    const panel = vscode.window.createWebviewPanel('centeredInput', 'Update your billing Info', vscode.ViewColumn.Active, // Show in the active editor column
                                    {
                                        enableScripts: true,
                                    });
                                    panel.webview.html = (0, authPanel_1.createBillingPanel)();
                                    panel.webview.onDidReceiveMessage((message) => {
                                        if (message.command === "billing_submit") {
                                            vscode.window.showInformationMessage("Updating your billing info");
                                            (0, authPanel_1.initPaymentForUser)((0, extension_1.getExtensionContext)(), message.value["id"], (message) => {
                                                panel.dispose();
                                            }, (message) => {
                                            });
                                        }
                                        if (message.command === "error") {
                                            vscode.window.showInformationMessage(message.value);
                                        }
                                    });
                                }
                            });
                        }
                        axios_1.default.post("https://backend.withsix.co/vs-code/log_user_requested_next_feature", {
                            "email": (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.EMAIL, "anonymous"),
                            "feature": message.value
                        }).then(response => {
                        });
                    }
                }
                if (message.command === "log_out") {
                    const apikey = (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.APIKEY, null);
                    if (apikey === null || apikey === undefined || apikey === "") {
                        vscode.window.showInformationMessage("You are already logged out, please restart your vscode extension to Login in back.", { modal: true });
                    }
                    else {
                        (0, projectUtils_1.clearAllCache)((0, extension_1.getExtensionContext)());
                        (0, projectUtils_1.saveDataToCache)((0, extension_1.getExtensionContext)(), projectUtils_1.JOIN_COMMUNITY, null);
                        //globalWss.close();
                        vscode.window.showInformationMessage("Log out sucessful. Restart your vscode extension to log in back.", { modal: true });
                    }
                }
                if (message.command === "comming_soon") {
                    vscode.window.showInformationMessage("This feature is about 70-80% done. Don't worry you'll be the first to know when it is ready 😊", { modal: true });
                    axios_1.default.post("https://backend.withsix.co/vs-code/log_user_requested_next_feature", {
                        "email": (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.EMAIL, "anonymous"),
                        "feature": message.value
                    }).then(response => {
                    });
                }
                if (message.command === "open_chat") {
                    (0, extension_1.createRightSideGPTPanel)();
                    vscode.window.showInformationMessage("Do you know you can open as many chat tabs as you want? just click on the ChatGPT4 button");
                }
                if (message.command === "go_to_menu") {
                    onChatUi = false;
                    webviewView.webview.html = newHtml;
                }
                if (message.command === "chat_with_user") {
                    extension_2.globalChatWss.send(JSON.stringify(message.value));
                    axios_1.default.post("https://backend.withsix.co/vs-code/log_chat_usuage", {
                        "log_type": (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.EMAIL, "anonymous"),
                        "apikey": (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.APIKEY, ""),
                        "question": JSON.stringify(message.value)
                    }).then(response => {
                    });
                }
                if (message.command === "fix_code") {
                    const workspaceEdit = new vscode.WorkspaceEdit();
                    const filePath = message.value["fileName"];
                    const clickedItem = message.value;
                    const uriFromFile = vscode.Uri.file(filePath);
                    const diag = socketListener_1.gptDiagnostics.filter(value => value["funcName"] === clickedItem["funcName"] && value["fileName"] === clickedItem["fileName"])[0];
                    workspaceEdit.replace(uriFromFile, diag.range, diag.fix + "\n", { needsConfirmation: true, label: " sixth" });
                    vscode.workspace.applyEdit(workspaceEdit).then(async (fixed) => { });
                    const document = await vscode.workspace.openTextDocument(uriFromFile);
                    vscode.commands.executeCommand(commands_1.UPDATE_SIDEBAR_DIAGNOSTICS, { gptDiagnostics: socketListener_1.gptDiagnostics, range: diag.range, document: document, collection: extension_1.sixthDiagnostics, code: document.getText(diag.range), acutalFix: diag.fix, funcName: diag.funcName });
                }
                if (message.command === 'choose_gpt_model') {
                    const panel = vscode.window.createWebviewPanel('centeredInput', 'Choose a model', vscode.ViewColumn.Active, // Show in the active editor column
                    {
                        enableScripts: true,
                    });
                    panel.webview.html = (0, authPanel_1.createGptChooserPanel)();
                    panel.webview.onDidReceiveMessage(message => {
                        vscode.window.showInformationMessage("Choosing GPT model...");
                        if (message.command === 'choose_model') {
                            (0, authPanel_2.registerPreferredGPTModel)((0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.APIKEY, ""), message.value["gpt"], (0, projectUtils_1.getDataFromCache)((0, extension_1.getExtensionContext)(), projectUtils_1.JWT, ""), () => {
                                vscode.window.showInformationMessage("Model was chosen");
                                panel.dispose();
                            }, () => {
                                vscode.window.showInformationMessage("Something went wrong");
                            });
                        }
                    });
                }
                else if (message.command === 'update_billing') {
                    const panel = vscode.window.createWebviewPanel('centeredInput', 'Update your billing Info', vscode.ViewColumn.Active, // Show in the active editor column
                    {
                        enableScripts: true,
                    });
                    panel.webview.html = (0, authPanel_1.createBillingPanel)();
                    panel.webview.onDidReceiveMessage((message) => {
                        if (message.command === "billing_submit") {
                            vscode.window.showInformationMessage("Updating your billing info");
                            (0, authPanel_1.initPaymentForUser)((0, extension_1.getExtensionContext)(), message.value["id"], (message) => {
                                panel.dispose();
                            }, (message) => {
                            });
                        }
                        if (message.command === "error") {
                            vscode.window.showInformationMessage(message.value);
                        }
                    });
                }
            });
        }
        catch (e) {
        }
    }
}
exports.ContinueGUIWebviewViewProvider = ContinueGUIWebviewViewProvider;
ContinueGUIWebviewViewProvider.viewType = "nodeDependencies";
function fillTemplate(template, variables, toReplace) {
    // Use a regular expression to find and replace variables in the template
    return template.replace(toReplace, variables);
}
exports.fillTemplate = fillTemplate;
//# sourceMappingURL=treeNode.js.map