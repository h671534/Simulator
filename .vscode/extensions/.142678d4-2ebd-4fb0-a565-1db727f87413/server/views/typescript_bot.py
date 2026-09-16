from utils.typescript_utils import extract_functions, parse_code
from views.bot import Bot
from utils.string_utils import replace_special_characters
from models.models import Code
import sys



class TypescriptBot(Bot):
    def __init__(self, socket, client, apikey, usage, model_type):
        super().__init__(socket, client, apikey, usage, model_type)

                        
    async def detect_ast_func(self, code_string, actual_filename):
        try:    
            filename = replace_special_characters(actual_filename)
            tree = parse_code(code_string)
            functions = []
            extract_functions(functions, tree.root_node, code_string)
            print("Fuunctions are ", functions, file=sys.stderr)
            await self.websocket.send_json({
                    "message":functions, 
                    "flag": "DETECT_AST",
                    "filename": actual_filename
                })
            print("Fuunctions are ", functions, file=sys.stderr)
        except Exception as e:
            print("#TYPESCRIPT Error is ", e, file=sys.stderr)
            await self.websocket.send_json({
                "message": Code(start_line=0, end_line=0, code="", language="py", fix="NO", cause="", fix_instruction="", filename=actual_filename).dict(),
                "flag": "ERROR"
            })