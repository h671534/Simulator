from tree_sitter import Language, Parser
from utils.string_utils import bytes_to_string, string_to_byte
import os
import utils.gen_utils as gen
build_type = gen.detect_os()


# Load the Tree-sitter parser for Go
try:
    Language.build_library(
        # Path to the tree-sitter-go parser shared library
        f"build-{build_type}/go.so",

        # Path to the tree-sitter-go grammar
        [os.path.join(os.path.dirname(__file__), 'tree-sitter-go')]
    )
except:
    pass

go_language = Language(f"build-{build_type}/go.so", 'go')

def reform_function_body(code: str, snippet: str, start_line):
    all_code_lines = code.splitlines()
    cur_code_line = all_code_lines[start_line]
    snippet_lines = snippet.splitlines()
    a = [cur_code_line]
    for i in snippet_lines[1:]:
        if type(i) == str:
            a.append(i)
        else:
            a.append(bytes_to_string(i))
    return '\n'.join(a)

def parse_go_code(go_code):
    # Create a Tree-sitter parser
    parser = Parser()
    parser.set_language(go_language)

    # Parse the Go code
    tree = parser.parse(bytes(go_code, 'utf-8'))
    return tree

def extract_functions(functions,node,code:str):
    
    try:
        if node.children == None:
            return
        index = 0
        for child in node.children:
            if child.type == "method_declaration":
                # Find the function name and body
                if child.named_children == None:
                    return 
                for subchild in child.named_children:
                    if subchild.type == 'field_identifier':
                        function_name = subchild.text
                        print("Funtion name is ", function_name)
                    elif subchild.type == 'block':
                        function_body = subchild
                        lines = code.splitlines()
                        all_lines = lines[function_body.start_point[0]-1: function_body.end_point[0]]
                        function_body = "\n".join(all_lines)
                if function_name and function_body:
                    functions.append({
                        'name': bytes_to_string(function_name),
                        'code': function_body,
                        'start_line':child.start_point[0],
                        'end_line':child.end_point[0]+1,
                    })

            if child.type == 'function_declaration':
                function_name = None
                function_body = None

                # Find the function name and body
                if child.named_children == None:
                    return 
                for subchild in child.named_children:
                    if subchild.type == 'identifier':
                        function_name = subchild.text
                    elif subchild.type == 'block':
                        function_body = subchild.text
                   
                # If both name and body are found, add to the list
                if function_name and function_body:
                    functions.append({
                        'name': bytes_to_string(function_name),
                        'code': reform_function_body(code, function_body,child.start_point[0]),
                        'start_line':child.start_point[0],
                        'end_line':child.end_point[0]+1,
                    })
            # Recursively traverse child nodes
            index +=1
            extract_functions(functions, child, code)
    except Exception as e:
        print("An error occured ", e)
        pass