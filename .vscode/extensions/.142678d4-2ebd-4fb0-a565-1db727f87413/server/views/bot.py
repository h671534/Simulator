from fastapi import WebSocket
from abc import ABC, abstractmethod


class Bot():
    def __init__(self, websocket, client, apikey, usage_count, model_type):
        self.websocket = websocket
        self.client = client
        self.apikey = apikey
        self.usage_count = usage_count
        self.model_type = model_type

   
    @abstractmethod
    async def detect_ast_func(self, code, filename):
        pass

   