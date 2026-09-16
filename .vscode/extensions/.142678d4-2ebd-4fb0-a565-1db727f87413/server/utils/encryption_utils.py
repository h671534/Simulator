import copy
from AesEverywhere import aes256
import uuid



def post_order_encrypt(payload):
    new_secret_key = str(uuid.uuid4())[:16]
    new_secret_key_one=new_secret_key[:4]
    new_secret_key_two=new_secret_key[4:8]
    new_secret_key_three=new_secret_key[8:12]
    new_secret_key_four=new_secret_key[12:16]
    secret_key_parts = [new_secret_key_one,new_secret_key_two,new_secret_key_three,new_secret_key_four]

    encrypted_data = aes256.encrypt(payload, new_secret_key)

    positions = [4, 8, 12, 16]
    for i, position in enumerate(positions):
        secret_key_part = secret_key_parts[i]
        encrypted_data = encrypted_data[:position] + secret_key_part.encode() + encrypted_data[position:]

    return encrypted_data



import copy
from AesEverywhere import aes256
import uuid



def post_order_encrypt(payload):
    new_secret_key = str(uuid.uuid4())[:16]
    new_secret_key_one=new_secret_key[:4]
    new_secret_key_two=new_secret_key[4:8]
    new_secret_key_three=new_secret_key[8:12]
    new_secret_key_four=new_secret_key[12:16]
    secret_key_parts = [new_secret_key_one,new_secret_key_two,new_secret_key_three,new_secret_key_four]

    encrypted_data = aes256.encrypt(payload, new_secret_key)

    positions = [4, 8, 12, 16]
    for i, position in enumerate(positions):
        secret_key_part = secret_key_parts[i]
        encrypted_data = encrypted_data[:position] + secret_key_part.encode() + encrypted_data[position:]

    return encrypted_data



def post_order_decrypt(encrypted_payload):
    encrypted_key=encrypted_payload["apikey"]
    clone_encrypted_payload=copy.deepcopy(encrypted_payload)
    positions = [16, 12, 8, 4]
    secret_key_parts = [encrypted_key[i:i+4] for i in positions]
    new_encrypted_key=copy.copy(encrypted_key)
    for i in positions:
        new_encrypted_key=new_encrypted_key[:i]+new_encrypted_key[i+4:len(new_encrypted_key)]
    secret_key_parts.reverse()
    secret_key = ''.join(secret_key_parts)
    secret_key=secret_key.replace(" ", "")

    decrypted_payload = aes256.decrypt(new_encrypted_key, secret_key)
    decrypted_payload = decrypted_payload.decode('utf-8')
    clone_encrypted_payload["apikey"]=decrypted_payload


    return clone_encrypted_payload
