from openai import OpenAI
import uvicorn
from fastapi import FastAPI, WebSocket
from views import python_bot, javascript_bot,typescript_bot,php_bot, go_bot


app = FastAPI(docs_url="/they-will-never-know-its-opeyemi-gmail-com", openapi_url="/why-will-they-know-its-ope", redoc_url=None)

@app.websocket("/ast")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    client = None
    usage = None
    model_type = ""
    while True:
        data = await websocket.receive_json()
        if (data["command"] == "DETECT_AST"):
          try:
            if data["filename"].endswith("py"):
              python_gpt_bot = python_bot.PythonBot(websocket, client, data["apikey"], usage, model_type)
              await python_gpt_bot.detect_ast_func(data["code"], data["filename"])

            if data["filename"].endswith("js") or data["filename"].endswith("jsx") or data["filename"].endswith("vue"):
              javascript_gpt_bot = javascript_bot.JavascriptBot(websocket, client, data["apikey"], usage, model_type)
              await javascript_gpt_bot.detect_ast_func(data["code"], data["filename"])

            if data["filename"].endswith("ts") or data["filename"].endswith("tsx") or data["filename"].endswith("vue"):
              javascript_gpt_bot = typescript_bot.TypescriptBot(websocket, client, data["apikey"], usage, model_type)
              await javascript_gpt_bot.detect_ast_func(data["code"], data["filename"])

            if data["filename"].endswith("php"):
              php_gpt_bot = php_bot.PhpBot(websocket, client, data["apikey"], usage, model_type)
              await php_gpt_bot.detect_ast_func(data["code"], data["filename"])

            if data["filename"].endswith("go"):
                go_gpt_bot=go_bot.GoBot(websocket,client,data["apikey"], usage, model_type)
                await go_gpt_bot.detect_ast_func(data["code"],data["filename"])

          except:
             pass


@app.get("/health")
async def check_health():
   return {
      "message": "server is up an running"
   }
        



if __name__ == "__main__":
    uvicorn.run("bot:app",host="127.0.0.1",port=5011,reload=True)