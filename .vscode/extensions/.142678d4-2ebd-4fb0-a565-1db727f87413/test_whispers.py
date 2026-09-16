import re


def detect_api_keys(file_path):
    # Define the regex pattern for detecting potential API keys within code strings.
    api_key_pattern = r'\w+\s*=\s*[\'"].*?[\'"]'

    # Open and read the file.
    with open(file_path, 'r') as file:
        file_contents = file.read()

    # Search for API keys using the regex pattern.
    api_key_assignments = re.findall(api_key_pattern, file_contents)
    api_key_second_pattern = r'[A-Za-z0-9]{12,}'
    api_keys_second_pattern = re.findall(api_key_second_pattern, file_contents)
    api_keys = []
    for assignment in api_key_assignments:
        # Extract the API key from the assignment string.
        key_match = re.search(r'[\'"](.+?)[\'"]', assignment)
        if key_match.group(1) in api_keys_second_pattern:
            api_keys.append(key_match.group(1))


    rsa_private_key_pattern = r'-----BEGIN RSA PRIVATE KEY-----(.*?)-----END RSA PRIVATE KEY-----'
    rsa_public_key_pattern = r'-----BEGIN PUBLIC KEY-----(.*?)-----END PUBLIC KEY-----'
    

    # Search for RSA private keys.
    private_keys = re.findall(rsa_private_key_pattern, file_contents, re.DOTALL)
    for key in private_keys:
        api_keys.append(key)

    # Search for RSA public keys.
    matches = re.finditer(re.compile(rsa_private_key_pattern , re.DOTALL),file_contents)
    for match in matches:
        print("match called")
        print(match.start(), " start from here ", match.end())
        api_keys.append(match.group(0))
    # Return the list of detected API keys.
    return api_keys



if __name__ == "__main__":
    file_path = "src/test.js"  # Replace with the path to your file.

    detected_keys = detect_api_keys(file_path)

    if detected_keys:
        for key in detected_keys:
            print(key)
    else:
        print("No API keys detected in the file.")