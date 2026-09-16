from AesEverywhere import aes256
import copy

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
   
    clone_encrypted_payload["apikey"]=decrypted_payload.decode('utf-8')


    return clone_encrypted_payload