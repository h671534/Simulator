import json
from tree_sitter import Language, Parser
import os
import tree_sitter
import re
from utils.string_utils import bytes_to_string
import utils.gen_utils as gen
build_type = gen.detect_os()



try:
    Language.build_library(
        # Path to the directory containing the JavaScript grammar
        f"build-{build_type}/php.so",
        [os.path.join(os.path.dirname(__file__),'tree-sitter-php/php')]
    )
except:
    pass


php = tree_sitter.Language(f"build-{build_type}/php.so", 'php')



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
    

def extract_function_name(php_line):
    # Define a regular expression pattern to match function assignments

    # Define the regex pattern
    pattern = r'\$(\w+)\s*=\s*function'

    # Search for matches in the PHP code
    print("Php line is ", php_line)
    matches = re.findall(pattern, php_line)
    if matches:
        function_name = matches[0]
        return function_name
    else:
        return ""



# Parse the JavaScript code
def parse_code(code):
    parser = tree_sitter.Parser()
    parser.set_language(php)
    tree = parser.parse(bytes(code, 'utf-8'))
    return tree


def extract_functions(functions, node, code: str):
    try:
        # Traverse the tree to find function declarations
        if node.children == None:
            return
        
        index = 0
        for child in node.children:
            if child.type == "method_declaration":
                 
                 start_line =child.start_point[0]+1
                 end_line = child.end_point[0]+1
                 function_name = ""
                 for subchild in child.children:
                    if subchild.type == 'name':
                        function_name = subchild.text
                 all_codes = code.splitlines()
                 body = all_codes[start_line-1: end_line]
                 body = "".join(body)
                 if (type(body)==bytes):
                        body = bytes_to_string(body)
                 if (type(function_name) == bytes):
                        function_name = bytes_to_string(function_name)
                 functions.append({
                        'name': function_name,
                        'code': body,
                        "start_line": start_line, 
                        "end_line": end_line
                    })
            if child.type == "anonymous_function_creation_expression":
                start_line =child.start_point[0]+1
                end_line = child.end_point[0]+1
                all_codes = code.splitlines()
                body = all_codes[start_line-1: end_line]
                body = "".join(body)
                function_name = extract_function_name(all_codes[start_line-1])
                if (type(body)==bytes):
                    body = bytes_to_string(body)
                if (type(function_name) == bytes):
                    function_name = bytes_to_string(function_name)
                functions.append({
                        'name': function_name,
                        'code': body,
                        "start_line": start_line, 
                        "end_line": end_line
                    })
            if child.type == 'function_definition':
                
                function_name = None
                function_body = child.text

                
                for subchild in child.children:
                    if subchild.type == 'name':
                        function_name = subchild.text
                    
                   
                # If both name and body are found, add to the list
                if function_name and function_body:
                    if (type(function_body)==bytes):
                        function_body = bytes_to_string(function_body)
                    if (type(function_name) == bytes):
                        function_name = bytes_to_string(function_name)
                    functions.append({
                        'name': function_name,
                        'code': function_body,
                        "start_line": child.start_point[0], 
                        "end_line": child.end_point[0]
                    })

            

            # Recursively traverse child nodes
            index +=1
            extract_functions(functions, child, code)
        
    except Exception as e:
        print("Error occurred ", e)
        pass 