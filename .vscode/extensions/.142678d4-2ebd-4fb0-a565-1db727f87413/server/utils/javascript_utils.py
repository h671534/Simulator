from tree_sitter import Language, Parser
import tree_sitter
import re
import os
import utils.gen_utils as gen
build_type = gen.detect_os()


try:
    Language.build_library(
        # Path to the directory containing the JavaScript grammar
        f"build-{build_type}/javascript.so",
        [os.path.join(os.path.dirname(__file__),'tree-sitter-javascript')]
    )
except:
    pass


javascript = tree_sitter.Language(f'build-{build_type}/javascript.so', 'javascript')

def bytes_to_string(byte_data):
    return byte_data.decode('utf-8')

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
    

def extract_function_name(js_line):
    # Define a regular expression pattern to match function assignments
    pattern = r'\b(\w+)\s*=\s*(async\s*|\(\s*(\w+\s*,\s*)*\w*\s*\)\s*=>\s*|\s*function\s*\(\s*(\w+\s*,\s*)*\w*\s*\)\s*\()'

    # Use re.search to find the match
    match = re.search(pattern, js_line)

    # If a match is found, return the function name
    if match:
        return match.group(1)

    # Return None if no match is found
    return None

def extract_functions(functions, node, code: str):
    try:
        # Traverse the tree to find function declarations
        if node.children == None:
            return
        index = 0
        for child in node.children:
            if child.type == 'function_declaration':
                function_name = None
                function_body = None

                # Find the function name and body
                if child.named_children == None:
                    return 
                for subchild in child.named_children:
                    if subchild.type == 'identifier':
                        function_name = subchild.text
                    elif subchild.type == 'statement_block':
                        function_body = subchild.text
                   
                
                # If both name and body are found, add to the list
                
                if function_name and function_body:
                    body = reform_function_body(code, function_body,child.start_point[0])
                    if (type(function_name) == bytes):
                        function_name = bytes_to_string(function_name)
                    if (type(body) == bytes):
                        body = bytes_to_string(body)
                    functions.append({
                        'name': function_name,
                        'code': body,
                        "start_line": child.start_point[0], 
                        "end_line": child.end_point[0]+1
                    })


                    
            elif child.type == 'arrow_function':
                line = code.splitlines()[child.start_point[0]]
                function_name = extract_function_name(line)

                function_body = None
                
                # Find the function name and body
                if child.named_children == None:
                    return 
                for subchild in child.named_children:
                    if subchild.type == 'identifier':
                        function_name = subchild.text
                    if subchild.type == 'parenthesized_expression':
                        variable_name = subchild.child(0).text
                        
                        if variable_name:
                            function_name = variable_name
                    elif subchild.type == 'statement_block':
                        function_body = subchild.text
                    
                # If both name and body are found, add to the list
                if function_body and function_name:
                    body = reform_function_body(code, function_body,child.start_point[0])
                    if (type(function_name) == bytes):
                        function_name = bytes_to_string(function_name)
                    if (type(body) == bytes):
                        body = bytes_to_string(body)
                    functions.append({
                        'name': function_name,
                        'code': body, 
                        "start_line": child.start_point[0], 
                        "end_line": child.end_point[0]+1
                    })


            # Recursively traverse child nodes
            index +=1
            extract_functions(functions, child, code)
        
    except Exception as e:
        pass 

# Parse the JavaScript code
def parse_code(code):
    parser = tree_sitter.Parser()
    parser.set_language(javascript)
    tree = parser.parse(bytes(code, 'utf-8'))
    return tree


