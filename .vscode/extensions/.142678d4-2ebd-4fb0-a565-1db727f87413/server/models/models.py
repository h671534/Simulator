from pydantic import BaseModel
from typing import Optional

class Code(BaseModel):
    start_line: int
    end_line: int 
    fix: str 
    code: str
    language: str
    cause: str
    fix_instruction: str
    function_name: Optional[str] = ""
    filename: str

class FixCodeRequest(BaseModel):
    filename: str 
    func_name: str
    apikey: str
    vscode_version: Optional[str] = "0.1.20"