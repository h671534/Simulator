"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebSocketManager = void 0;
const WebSocket = require("ws");
const socketListener_1 = require("../gpt3/socketListener");
const extension_1 = require("../extension");
class WebSocketManager {
    constructor(url, onReconnectCallBack, type = "gptListener", reconnectTimeout = 3000) {
        this.socket = null;
        this.url = url;
        this.reconnectTimeout = reconnectTimeout;
        this.type = type;
        this.onReconnectCallBack = onReconnectCallBack;
    }
    setSocket(socket) {
        this.socket = socket;
    }
    initWebSocket() {
        this.socket = new WebSocket(this.url);
        this.socket.onopen = (event) => {
        };
        this.socket.onclose = (event) => {
            // Attempt to reconnect after a timeout
            setTimeout(() => {
                this.initWebSocket();
                if (this.socket !== null) {
                    (0, socketListener_1.createGPTListener)(this.socket, socketListener_1.curDocument, extension_1.sixthDiagnostics);
                }
                if (this.type === "chat") {
                    if (this.socket !== null) {
                        this.onReconnectCallBack(this.socket);
                    }
                }
            }, this.reconnectTimeout);
        };
        this.socket.onerror = (event) => {
            console.log("Error occurred and is ", event);
            //resetMessageStatus();
        };
    }
    send(message) {
        if (this.socket) {
        }
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(message);
        }
        else {
            this.initWebSocket();
        }
    }
    close() {
        if (this.socket) {
            this.socket.close();
        }
    }
}
exports.WebSocketManager = WebSocketManager;
//# sourceMappingURL=socket.js.map