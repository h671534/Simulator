import requests
import json


async def send_billing_info(bill_type,tokens,apikey):
    headers={
        'Content-Type': 'application/json'
        }
    url="https://backend.withsix.co/billing/add_diagnostics_bill"
    data={"bill_type":bill_type,"apikey":apikey,"tokens":tokens}
    response = requests.post(url,headers=headers,data=json.dumps(data))
    

    # Check the status code and print the response content
    if response.status_code == 200:
        print(f"bill added successfully for {bill_type} for user")
        return {
            "value":True,
            "message":"added bill for user"
        }
    else:
        return {
            "value":False,
            "message":"failed to add bill for user"
        }
    
async def send_billing_fix_info(bill_type,apikey,tokens):
    headers={
        'Content-Type': 'application/json'
        }
    url="https://backend.withsix.co/billing/add_code_fix_bill"
    data={"bill_type":bill_type,"apikey":apikey,"tokens":tokens}
    response = requests.post(url,headers=headers,data=json.dumps(data))

    # Check the status code and print the response content
    if response.status_code == 200:
        print(f"bill added successfully for {bill_type} for user")
        return {
            "value":True,
            "message":"added bill for user"
        }
    else:
        return {
            "value":False,
            "message":"failed to add bill for user"
        }
    
async def log_usage(usage_type, apikey):
    
    headers={
        'Content-Type': 'application/json'
        }
    url="https://backend.withsix.co/vs-code/log-gpt-usuage"
    data={
        "apikey": apikey,
        "log_type": usage_type
    }
    response = requests.post(url,headers=headers,data=json.dumps(data))


    # Check the status code and print the response content

async def get_user_openai_key(user_id:str):
    headers={
        'Content-Type': 'application/json'
        }
    url="https://backend.withsix.co/encryption-service/get-user-openai-apikey"
    data={"apiKey":user_id}
    response=requests.get(url,headers=headers,data=json.dumps(data))
    if response.status_code==200:
        return {
            "value":True,
            "message":"got apikey succesfully",
            "data":response.json()
        }
    else:
        return {
            "value":False,
            "message":"failed to get user's openai apikey"
        }