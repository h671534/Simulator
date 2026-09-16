from views.bot import Bot
import ast
from models.models import Code


class PythonBot(Bot):
    def __init__(self, socket, client, apikey, usage_count, model_type):
        super().__init__(socket, client, apikey, usage_count, model_type)
    
    async def detect_ast_func(self, code_string, filename):
        try:
            code_lines = code_string.splitlines(keepends=True)
            functions = []
            classes = []
            for node in ast.walk(ast.parse(code_string)):  
                if isinstance(node, ast.ClassDef):
                    lines = code_lines[node.lineno - 1:node.end_lineno]
                    lines[0] = lines[0][node.col_offset:]
                    lines[-1] = lines[-1][:node.end_col_offset]
                    classes.append({
                        "start_line": node.lineno-1, 
                        "code": ''.join(lines), 
                        "end_line": node.end_lineno,
                        "name": node.name
                        })

                if isinstance(node, ast.FunctionDef):
                    lines = code_lines[node.lineno - 1:node.end_lineno]
                    lines[0] = lines[0][node.col_offset:]
                    lines[-1] = lines[-1][:node.end_col_offset]
                    functions.append({
                        "start_line": node.lineno-1, 
                        "code": ''.join(lines), 
                        "end_line": node.end_lineno,
                        "name": node.name
                        })

                if isinstance(node, ast.AsyncFunctionDef):
                    lines = code_lines[node.lineno - 1:node.end_lineno]
                    lines[0] = lines[0][node.col_offset:]
                    lines[-1] = lines[-1][:node.end_col_offset]
                    functions.append({
                        "start_line": node.lineno-1, 
                        "code": ''.join(lines), 
                        "end_line": node.end_lineno,
                        "name": node.name
                        })
            print(functions)
            await self.websocket.send_json({
                    "message":functions, 
                    "flag": "DETECT_AST",
                    "filename": filename
                })
        except:
            await self.websocket.send_json({
                "message": Code(start_line=0, end_line=0, code="", language="py", fix="NO", cause="", fix_instruction="", filename=actual_filename).dict(),
                "flag": "ERROR"
            })