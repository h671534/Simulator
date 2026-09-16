import re

def replace_special_characters(input_string):
    # Define a regular expression pattern to match special characters
    pattern = re.compile(r'[^a-zA-Z0-9]')
    
    # Replace special characters with ~
    output_string = pattern.sub('~', input_string)
    
    return output_string

def bytes_to_string(byte_data):
    return byte_data.decode('utf-8')

def string_to_byte(string):
    return string.encode('utf-8')