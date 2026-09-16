'use strict';
Object.defineProperty(exports, "__esModule", { value: true });
exports.deactivate = exports.createRightSideGPTPanel = exports.setUp = exports.getExtensionContext = exports.activate = exports.setSideBarDiag = exports.sideBarDiagnostics = exports.sixthDiagnostics = exports.currentWebvieweTabDisposed = exports.currentWebviewTab = exports.globalChatWss = exports.globalWss = void 0;
const vscode = require("vscode");
const authPanel_1 = require("./auth/authPanel");
const projectUtils_1 = require("./utils/projectUtils");
const socket_1 = require("./utils/socket");
const commands_1 = require("./gpt3/commands");
const projectUtils_2 = require("./utils/projectUtils");
const treeNode_1 = require("./sidebars/treeNode");
const commands_2 = require("./analytics/commands");
const feedbackPanel_1 = require("./analytics/feedbackPanel");
const genUtils_1 = require("./utils/genUtils");
const fs = require("fs");
const axios_1 = require("axios");
const codeLens_1 = require("./gpt3/codeLens");
const fileUtils_1 = require("./utils/fileUtils");
const child_process_1 = require("child_process");
const WEBSOCKET_ENDPOINT = 'wss://gptsocket.withsix.co/wss';
exports.globalWss = new socket_1.WebSocketManager('wss://gptsocket.withsix.co/wss', (socket) => { });
exports.globalChatWss = new socket_1.WebSocketManager('wss://chatgpt.withsix.co/wss', (socket) => {
    exports.globalChatWss.setSocket(socket);
}, "chat");
exports.sixthDiagnostics = vscode.languages.createDiagnosticCollection("apikey");
exports.sideBarDiagnostics = [];
let extensionContext;
function setSideBarDiag(diag) {
    exports.sideBarDiagnostics = diag;
}
exports.setSideBarDiag = setSideBarDiag;
function activate(context) {
    extensionContext = context;
    const userLoggedIn = (0, projectUtils_1.getDataFromCache)(context, projectUtils_1.REGISTERED, null) === "false" || (0, projectUtils_1.getDataFromCache)(context, projectUtils_1.REGISTERED, null);
    (0, projectUtils_1.clearCache)(getExtensionContext(), projectUtils_1.SEEN_USE_CHAT_MODAL);
    // Call the function to run the npm script
    runStartServerScript();
    if ((0, projectUtils_1.getDataFromCache)(context, projectUtils_1.APIKEY, null)) {
        if (userLoggedIn) {
            const rememberMe = (0, projectUtils_1.getDataFromCache)(context, projectUtils_1.REMEMBERME, null);
            if (rememberMe) {
                //autoLogin
                const email = (0, projectUtils_1.getDataFromCache)(context, projectUtils_1.EMAIL, null);
                const password = (0, projectUtils_1.getDataFromCache)(context, projectUtils_1.PASSWORD, null);
                const userId = (0, projectUtils_1.getDataFromCache)(context, projectUtils_1.APIKEY, null);
                (0, authPanel_1.loginUser)(password, email, userId, (response) => {
                    //vscode_version
                    /*saveDataToCache(context,SURVEY_MADE,undefined);
                    saveDataToCache(context,RATING_MADE,undefined);
                    saveDataToCache(context,CODEFIX_RATING_MADE,undefined);*/
                    (0, projectUtils_2.saveDataToCache)(context, projectUtils_1.APIKEY, response["apikey"]);
                    (0, projectUtils_2.saveDataToCache)(context, projectUtils_1.JWT, response["access_token"]["access_token"]);
                    //globalWss.initWebSocket();
                    exports.globalChatWss.initWebSocket();
                    setUp(context, " Login panel");
                    showUseChatFeature();
                }, (error) => {
                    const error_type = error.response.data["detail"];
                    if (error_type["required_action"] === "ADD_CARD") {
                        const panel = vscode.window.createWebviewPanel('centeredInput', 'Register yourself', vscode.ViewColumn.Active, // Show in the active editor column
                        {
                            enableScripts: true,
                        });
                        panel.webview.html = (0, authPanel_1.createBillingPanel)();
                        panel.webview.onDidReceiveMessage((message) => {
                            if (message.command === "billing_submit") {
                                (0, authPanel_1.initPaymentForUser)(context, message.value["id"], (message) => {
                                    onSuccess();
                                    panel.dispose();
                                }, (message) => {
                                });
                            }
                            if (message.command === "error") {
                                vscode.window.showInformationMessage(message.value);
                            }
                            if (message.command === 'showLoginPanel') {
                                panel.dispose();
                                (0, authPanel_1.createLoginPanel)(context, () => {
                                    onSuccess();
                                });
                            }
                        });
                        (0, feedbackPanel_1.createFeedBackPopUp)(context, () => { });
                    }
                    else {
                        /*createLoginPanel(context, ()=>{
                        saveDataToCache(context, REGISTERED, `true`);
                        globalWss.initWebSocket();
                        
                        setUp(context, " Login paanel");
                    });*/
                        (0, authPanel_1.createOneTimeRegisterationPanel)(context, () => {
                            (0, projectUtils_2.saveDataToCache)(context, projectUtils_1.REGISTERED, `true`);
                            //globalWss.initWebSocket();
                            exports.globalChatWss.initWebSocket();
                            setUp(context, " Login panel");
                            showUseChatFeature();
                            setUp(context, " Login paanel");
                            (0, feedbackPanel_1.handleSixthJoinCommunityModal)(context, () => { });
                        });
                    }
                });
            }
            else {
                /*createLoginPanel(context, ()=>{
                    saveDataToCache(context, REGISTERED, `true`);
                    globalWss.initWebSocket();
                    globalChatWss.initWebSocket();
                    setUp(context, " Login paanel");
                });*/
                (0, authPanel_1.createOneTimeRegisterationPanel)(context, () => {
                    (0, projectUtils_2.saveDataToCache)(context, projectUtils_1.REGISTERED, `true`);
                    //globalWss.initWebSocket();
                    exports.globalChatWss.initWebSocket();
                    setUp(context, " Login paanel");
                    showUseChatFeature();
                    setUp(context, " Login paanel");
                    (0, feedbackPanel_1.handleSixthJoinCommunityModal)(context, () => { });
                });
            }
        }
        else {
            /*createLoginPanel(context, ()=>{
                saveDataToCache(context, REGISTERED, `true`);
                globalWss.initWebSocket();
                globalChatWss.initWebSocket();
                setUp(context, "Last create Reg panel ");
            });*/
            (0, authPanel_1.createOneTimeRegisterationPanel)(context, () => {
                (0, projectUtils_2.saveDataToCache)(context, projectUtils_1.REGISTERED, `true`);
                //globalWss.initWebSocket();
                exports.globalChatWss.initWebSocket();
                setUp(context, " Login paanel");
                showUseChatFeature();
                (0, feedbackPanel_1.handleSixthJoinCommunityModal)(context, () => { });
            });
        }
        (0, feedbackPanel_1.getUserRatingStatus)(context);
        //getUserSurveyStatus(context);
        (0, feedbackPanel_1.handleFeedbackPopUP)(context, () => { });
        const intervalInMilliseconds = genUtils_1.FOUR_HOURS_DELAY; // 4 hours in milliseconds
        setInterval(() => {
            (0, feedbackPanel_1.handleFeedbackPopUP)(context, () => { });
        }, intervalInMilliseconds);
        (0, feedbackPanel_1.handleSixthJoinCommunityModal)(context, () => { });
        (0, feedbackPanel_1.handleInAppPopUP)(context, () => { });
    }
    else {
        /*createLoginPanel(context, ()=>{
                saveDataToCache(context, REGISTERED, `true`);
                globalWss.initWebSocket();
                setUp(context, "Last create Reg panel ");
            });*/
        (0, authPanel_1.createOneTimeRegisterationPanel)(context, () => {
            (0, projectUtils_2.saveDataToCache)(context, projectUtils_1.REGISTERED, `true`);
            //globalWss.initWebSocket();
            exports.globalChatWss.initWebSocket();
            setUp(context, " Login paanel");
            showUseChatFeature();
            (0, feedbackPanel_1.handleSixthJoinCommunityModal)(context, () => { });
        });
    }
}
exports.activate = activate;
function getExtensionContext() {
    if (!extensionContext) {
    }
    return extensionContext;
}
exports.getExtensionContext = getExtensionContext;
function onSuccess() {
    setUp(extensionContext, "");
}
function setUp(context, who) {
    context.subscriptions.push(exports.sixthDiagnostics);
    //apiKeyListener(context, sixthDiagnostics);
    // if (globalWss.socket !== null){
    // 	//WebSocketListner(globalWss.socket, context, sixthDiagnostics);
    // }
    // context.subscriptions.push(
    // 	vscode.languages.registerCodeActionsProvider('*', new APIKeyQuickAction(), {
    // 		providedCodeActionKinds: APIKeyQuickAction.providedCodeActionKinds
    // 	}));
    // context.subscriptions.push(
    // 	vscode.languages.registerCodeActionsProvider('*', new GPT3QuickAction(), {
    // 		providedCodeActionKinds: GPT3QuickAction.providedCodeActionKinds
    // 	}));
    (0, commands_1.registerGPTCommandInContext)(context);
    const provider = new treeNode_1.ContinueGUIWebviewViewProvider();
    // set up sidebar webview
    vscode.window.registerWebviewViewProvider("nodeDependencies", provider, {
        webviewOptions: { retainContextWhenHidden: true },
    });
    context.subscriptions.push(vscode.commands.registerCommand('codelens-sample.command', (uri) => {
        vscode.window.showInformationMessage('Command triggered for document: ' + uri.toString());
    }));
    (0, commands_2.registerAnalytics)();
    createRightSideGPTPanel();
    RegsiterCodeLens(context);
}
exports.setUp = setUp;
function RegsiterCodeLens(context) {
    const codelensProvider = new codeLens_1.CodelensProvider();
    vscode.languages.registerCodeLensProvider("*", codelensProvider);
    vscode.commands.registerCommand("codelens-sample.enableCodeLens", () => {
        vscode.workspace.getConfiguration("codelens-sample").update("enableCodeLens", true, true);
    });
    vscode.commands.registerCommand("codelens-sample.disableCodeLens", () => {
        vscode.workspace.getConfiguration("codelens-sample").update("enableCodeLens", false, true);
    });
    vscode.commands.registerCommand("codelens-sample.codelensAction", (args) => {
        vscode.window.showInformationMessage(`CodeLens action clicked with args=${args.start_line}`);
    });
}
function showUseChatFeature() {
    // vscode.commands.executeCommand("nodeDependencies.focus");
    // vscode.window.showInformationMessage("Click on the 'ChatGPT4 Code Assistant 🔥(Now Live)' button, ask your first question and get answers!!");
    // useChatAd();
}
function useChatAd() {
    // #FIX Added a flag to control the repetition of the modal display
    let hasShownModal = false;
    // #FIX Changed setInterval to setTimeout for controlled execution
    const showModal = () => {
        if (!hasShownModal && !(0, projectUtils_1.getDataFromCache)(getExtensionContext(), projectUtils_1.SEEN_USE_CHAT_MODAL, null)) {
            vscode.window.showInformationMessage(
            // #FIX Ensure message is sanitized and does not include any user-controlled input
            "Hey buddy, just wanted to say keep up the good work!!!, Sixth's AI Assitant Feature can boost your productivity by over 50%.. It's totally free, check it out now", { modal: true }, "Ask GPT4 AI First question").then((selection) => {
                if (selection === "Ask GPT4 AI First question") {
                    vscode.commands.executeCommand("nodeDependencies.focus");
                    vscode.window.showInformationMessage("Click on the 'ChatGPT4 Code Assistant 🔥(Now Live)' button, ask your first question and get answers!!");
                    (0, projectUtils_2.saveDataToCache)(getExtensionContext(), projectUtils_1.SEEN_USE_CHAT_MODAL, "true");
                    // #FIX Set flag to true after showing modal
                    hasShownModal = true;
                }
            });
        }
        // #FIX Re-schedule the showModal function if the modal has not been shown
        if (!hasShownModal) {
            setTimeout(showModal, 30 * 60 * 1000);
        }
    };
    // #FIX Initial call to the showModal function
    setTimeout(showModal, 30 * 60 * 1000);
}
function disabledListener(context) {
    const testedExtension = vscode.extensions.getExtension("Sixth.sixth");
    // if (typeof testedExtension !== "undefined") {
    // 	if (testedExtension.isActive) {
    // 	}
    // 	else {
    // 		clearAllCache(context);
    // 	}
    // }
    // else {
    // 	clearAllCache(context);
    // }
}
function createRightSideGPTPanel() {
    var wss = new socket_1.WebSocketManager('wss://chatgpt.withsix.co/wss', (socket) => {
        wss.setSocket(socket);
        if (wss.socket !== null) {
            wss.socket.onmessage = (event) => {
                const json = JSON.parse(event.data.toString());
                webview.postMessage({
                    command: "fill_text",
                    value: json
                });
            };
        }
    }, "chat");
    wss.initWebSocket();
    const panel = vscode.window.createWebviewPanel('centeredInput', 'ChatGPT4 Assistant', vscode.ViewColumn.Beside, // Show in the active editor column
    {
        enableScripts: true,
        retainContextWhenHidden: true
    });
    const webview = panel.webview;
    exports.currentWebviewTab = panel;
    exports.currentWebvieweTabDisposed = false;
    panel.onDidDispose(() => {
        // Panel has been disposed
        exports.currentWebvieweTabDisposed = true;
    });
    const sub = (0, projectUtils_1.getDataFromCache)(getExtensionContext(), projectUtils_1.ADDED_BILLING, "");
    if (sub === "false" || sub === "") {
        var html = fs.readFileSync(__dirname + "/sidebars/chat.html", 'utf-8');
        html = (0, treeNode_1.fillTemplate)(html, JSON.stringify("Free-tier"), "REPLACE_THIS");
        webview.html = html;
    }
    else {
        var html = fs.readFileSync(__dirname + "/sidebars/chat.html", 'utf-8');
        html = (0, treeNode_1.fillTemplate)(html, JSON.stringify("standard"), "REPLACE_THIS");
        webview.html = html;
    }
    if (wss.socket !== null) {
        wss.socket.onmessage = (event) => {
            const json = JSON.parse(event.data.toString());
            webview.postMessage({
                command: "fill_text",
                value: json
            });
        };
    }
    webview.onDidReceiveMessage(async (message) => {
        if (message.command === "log_event") {
            console.log("Coming from log_event", message.value);
        }
        if (message.command === "chat_timeout") {
        }
        if (message.command === "create_file_for_code") {
            const selectedFolder = await (0, fileUtils_1.selectFolder)();
            const data = message.value;
            if (selectedFolder) {
                (0, fileUtils_1.createFileInDirectory)(selectedFolder, data["fileName"], data["code"]);
                vscode.window.showInformationMessage(`Created ${data["fileName"]} file in ${selectedFolder} folder`);
            }
            else {
                vscode.window.showWarningMessage('No folder selected.');
            }
        }
        if (message.command === "add_code_immediately") {
            const data = message.value;
            (0, fileUtils_1.insertMultilineSnippet)(data["code"], parseInt(data["line"]), data["needs"]);
        }
        if (message.command === "showInformationModal") {
            vscode.window.showInformationMessage(message.value, {
                modal: true
            });
        }
        if (message.command === "showUploadFileModal") {
            if (message.value === "JIRA") {
                vscode.window.showInformationMessage("Oops you need to upgrade to a paid version to do that, Boost your productivity by over 250%!!, It's jst $5 per month, same price as a Big Mac 😅. You can cancel at anytime too 😊", { modal: true }, "Get started now.").then(async (selection) => {
                    if (selection === "Get started now.") {
                        const panel = vscode.window.createWebviewPanel('centeredInput', 'Update your billing Info', vscode.ViewColumn.Active, // Show in the active editor column
                        {
                            enableScripts: true,
                        });
                        panel.webview.html = (0, authPanel_1.createBillingPanel)();
                        panel.webview.onDidReceiveMessage((message) => {
                            if (message.command === "billing_submit") {
                                vscode.window.showInformationMessage("Updating your billing info");
                                (0, authPanel_1.initPaymentForUser)(getExtensionContext(), message.value["id"], (message) => {
                                    vscode.window.showInformationMessage("Thanks for adding your card, your account has been upgraded. This feature is currently in progress and we will be in touch as soon as it is available, don't worry your card won't be billed until this feature is done");
                                    webview.postMessage({
                                        command: "update_tier",
                                        value: "standard"
                                    });
                                    (0, projectUtils_2.saveDataToCache)(getExtensionContext(), projectUtils_1.ADDED_BILLING, "true");
                                    panel.dispose();
                                }, (message) => {
                                });
                            }
                            if (message.command === "error") {
                                vscode.window.showInformationMessage(message.value);
                            }
                        });
                        axios_1.default.post("https://backend.withsix.co/vs-code/log_user_requested_next_feature", {
                            "email": (0, projectUtils_1.getDataFromCache)(getExtensionContext(), projectUtils_1.EMAIL, "anonymous"),
                            "feature": "GPT_SEE_CODE"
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
                                (0, authPanel_1.initPaymentForUser)(getExtensionContext(), message.value["id"], (message) => {
                                    webview.postMessage({
                                        command: "update_tier",
                                        value: "standard"
                                    });
                                    (0, projectUtils_2.saveDataToCache)(getExtensionContext(), projectUtils_1.ADDED_BILLING, "true");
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
                "email": (0, projectUtils_1.getDataFromCache)(getExtensionContext(), projectUtils_1.EMAIL, "anonymous"),
                "feature": message.value
            }).then(response => {
            });
        }
        if (message.command === "chat_with_user") {
            wss.send(JSON.stringify(message.value));
            axios_1.default.post("https://backend.withsix.co/vs-code/log_chat_usuage", {
                "log_type": (0, projectUtils_1.getDataFromCache)(getExtensionContext(), projectUtils_1.EMAIL, "anonymous"),
                "apikey": (0, projectUtils_1.getDataFromCache)(getExtensionContext(), projectUtils_1.APIKEY, ""),
                "question": JSON.stringify(message.value["user_prompt"])
            }).then(response => {
            });
        }
        if (message.command === "useCase") {
            if (message.value === "STUDENT_GPT") {
                (0, commands_1.logCodeLensUsage)("STUDENT_GPT_REQUEST");
                var student_html = fs.readFileSync(__dirname + "/marketplace/student.html", 'utf-8');
                const panel = vscode.window.createWebviewPanel('centeredInput', 'Customize ChatGPT4', vscode.ViewColumn.Active, // Show in the active editor column
                {
                    enableScripts: true,
                });
                panel.webview.html = student_html;
                panel.webview.onDidReceiveMessage(message => {
                    if (message.command === "upgrade") {
                        const panel = vscode.window.createWebviewPanel('centeredInput', 'Update your billing Info', vscode.ViewColumn.Active, // Show in the active editor column
                        {
                            enableScripts: true,
                        });
                        panel.webview.html = (0, authPanel_1.createBillingPanel)();
                        panel.webview.onDidReceiveMessage((message) => {
                            if (message.command === "billing_submit") {
                                vscode.window.showInformationMessage("Updating your billing info");
                                (0, authPanel_1.initPaymentForUser)(getExtensionContext(), message.value["id"], (message) => {
                                    vscode.window.showInformationMessage("Thanks for adding your card, your account has been upgraded. This feature is currently in progress and we will be in touch as soon as it is available, don't worry your card won't be billed until this feature is done", {
                                        modal: true
                                    });
                                    (0, commands_1.logCodeLensUsage)("STUDENT_GPT_SUBSCRIBED");
                                    webview.postMessage({
                                        command: "update_tier",
                                        value: "standard"
                                    });
                                    (0, projectUtils_2.saveDataToCache)(getExtensionContext(), projectUtils_1.ADDED_BILLING, "true");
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
            if (message.value === "BEGINNER_GPT") {
                (0, commands_1.logCodeLensUsage)("BEGINNER_GPT_REQUEST");
                var beginner_html = fs.readFileSync(__dirname + "/marketplace/beginner.html", 'utf-8');
                const panel = vscode.window.createWebviewPanel('centeredInput', 'Customize ChatGPT4', vscode.ViewColumn.Active, // Show in the active editor column
                {
                    enableScripts: true,
                });
                panel.webview.html = beginner_html;
                panel.webview.onDidReceiveMessage(message => {
                    if (message.command === "upgrade") {
                        const panel = vscode.window.createWebviewPanel('centeredInput', 'Update your billing Info', vscode.ViewColumn.Active, // Show in the active editor column
                        {
                            enableScripts: true,
                        });
                        panel.webview.html = (0, authPanel_1.createBillingPanel)();
                        panel.webview.onDidReceiveMessage((message) => {
                            if (message.command === "billing_submit") {
                                vscode.window.showInformationMessage("Updating your billing info");
                                (0, authPanel_1.initPaymentForUser)(getExtensionContext(), message.value["id"], (message) => {
                                    vscode.window.showInformationMessage("Thanks for adding your card, your account has been upgraded. This feature is currently in progress and we will be in touch as soon as it is available, don't worry your card won't be billed until this feature is done", {
                                        modal: true
                                    });
                                    (0, commands_1.logCodeLensUsage)("BEGINNER_GPT_SUBSCRIBED");
                                    webview.postMessage({
                                        command: "update_tier",
                                        value: "standard"
                                    });
                                    (0, projectUtils_2.saveDataToCache)(getExtensionContext(), projectUtils_1.ADDED_BILLING, "true");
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
            if (message.value === "DEBUG_GPT") {
                (0, commands_1.logCodeLensUsage)("DEBUG_GPT_REQUEST");
                var debug_html = fs.readFileSync(__dirname + "/marketplace/debug.html", 'utf-8');
                const panel = vscode.window.createWebviewPanel('centeredInput', 'Customize ChatGPT4', vscode.ViewColumn.Active, // Show in the active editor column
                {
                    enableScripts: true,
                });
                panel.webview.html = debug_html;
                panel.webview.onDidReceiveMessage(message => {
                    if (message.command === "upgrade") {
                        const panel = vscode.window.createWebviewPanel('centeredInput', 'Update your billing Info', vscode.ViewColumn.Active, // Show in the active editor column
                        {
                            enableScripts: true,
                        });
                        panel.webview.html = (0, authPanel_1.createBillingPanel)();
                        panel.webview.onDidReceiveMessage((message) => {
                            if (message.command === "billing_submit") {
                                vscode.window.showInformationMessage("Updating your billing info");
                                (0, authPanel_1.initPaymentForUser)(getExtensionContext(), message.value["id"], (message) => {
                                    (0, commands_1.logCodeLensUsage)("DEBUG_GPT_SUBSCRIBED");
                                    vscode.window.showInformationMessage("Thanks for adding your card, your account has been upgraded. This feature is currently in progress and we will be in touch as soon as it is available, don't worry your card won't be billed until this feature is done", {
                                        modal: true
                                    });
                                    webview.postMessage({
                                        command: "update_tier",
                                        value: "standard"
                                    });
                                    (0, projectUtils_2.saveDataToCache)(getExtensionContext(), projectUtils_1.ADDED_BILLING, "true");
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
            if (message.value === "AUTO_GPT") {
                (0, commands_1.logCodeLensUsage)("AUTO_GPT_REQUEST");
                var auto_html = fs.readFileSync(__dirname + "/marketplace/automate.html", 'utf-8');
                const panel = vscode.window.createWebviewPanel('centeredInput', 'Customize ChatGPT4', vscode.ViewColumn.Active, // Show in the active editor column
                {
                    enableScripts: true,
                });
                panel.webview.html = auto_html;
                panel.webview.onDidReceiveMessage(message => {
                    if (message.command === "upgrade") {
                        const panel = vscode.window.createWebviewPanel('centeredInput', 'Update your billing Info', vscode.ViewColumn.Active, // Show in the active editor column
                        {
                            enableScripts: true,
                        });
                        panel.webview.html = (0, authPanel_1.createBillingPanel)();
                        panel.webview.onDidReceiveMessage((message) => {
                            if (message.command === "billing_submit") {
                                vscode.window.showInformationMessage("Updating your billing info");
                                (0, authPanel_1.initPaymentForUser)(getExtensionContext(), message.value["id"], (message) => {
                                    (0, commands_1.logCodeLensUsage)("AUTO_GPT_SUBSCRIBED");
                                    vscode.window.showInformationMessage("Thanks for adding your card, your account has been upgraded. This feature is currently in progress and we will be in touch as soon as it is available, don't worry your card won't be billed until this feature is done", {
                                        modal: true
                                    });
                                    webview.postMessage({
                                        command: "update_tier",
                                        value: "standard"
                                    });
                                    (0, projectUtils_2.saveDataToCache)(getExtensionContext(), projectUtils_1.ADDED_BILLING, "true");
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
        }
    });
}
exports.createRightSideGPTPanel = createRightSideGPTPanel;
/**
 * Get the name of the operating system on which the node.js process is running.
 * @returns {string} The operating system name.
 */
function getOperatingSystem() {
    const os = require('os');
    const platform = os.platform(); // Possible values are 'darwin', 'freebsd', 'linux', 'sunos' or 'win32'
    let osName = 'unknown';
    switch (platform) {
        case 'aix':
        case 'freebsd':
        case 'linux':
        case 'openbsd':
        case 'android':
            osName = 'linux';
            break;
        case 'darwin':
            osName = 'mac';
            break;
        case 'win32':
            osName = 'windows';
            break;
        // Add additional cases as needed.
    }
    return osName;
}
// Example usage:
console.log(`The operating system is: ${getOperatingSystem()}`);
function runStartServerScript() {
    const npmCmd = /^win/.test(process.platform) ? 'npm.cmd' : 'npm'; // Adjust for Windows vs. non-Windows system
    var child;
    if (getOperatingSystem() !== "windows") {
        child = (0, child_process_1.exec)(`${npmCmd} run start-server-sh`, { cwd: __dirname });
    }
    else {
        child = (0, child_process_1.exec)(`${npmCmd} run start-server-bat`, { cwd: __dirname });
    }
    if (child.stdout !== null) {
        child.stdout.on('data', (data) => {
            console.log(`stdout: ${data}`);
        });
    }
    if (child.stderr !== null) {
        child.stderr.on('data', (data) => {
            console.error(`stderr: ${data}`);
        });
    }
    child.on('close', (code) => {
        console.log(`child process exited with code ${code}`);
    });
}
function closeAppOnPortSH(port) {
    (0, child_process_1.exec)(`lsof -ti:${port} | xargs kill`, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error closing app on port ${port}: ${error.message}`);
            return;
        }
        if (stderr) {
            console.error(`Error closing app on port ${port}: ${stderr}`);
            return;
        }
        console.log(`Successfully closed app on port ${port}`);
    });
}
function closeAppOnPortBAT(port) {
    (0, child_process_1.exec)(`Get-NetTCPConnection -LocalPort ${port} | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force }`, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error closing app on port ${port}: ${error.message}`);
            return;
        }
        if (stderr) {
            console.error(`Error closing app on port ${port}: ${stderr}`);
            return;
        }
        console.log(`Successfully closed app on port ${port}`);
    });
}
function deactivate() {
    if (getOperatingSystem() === "windows") {
        closeAppOnPortBAT(5011);
    }
    else {
        closeAppOnPortSH(5011);
    }
    setTimeout(() => {
    }, 1000);
    console.log("Closing app onn port ", 5011);
}
exports.deactivate = deactivate;
//# sourceMappingURL=extension.js.map