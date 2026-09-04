import json
import urllib.request

BASE='http://localhost:8000'

def load_token():
    with open('e2e_token.txt','r') as f:
        return f.read().strip()


def post(path, body):
    token = load_token()
    data = json.dumps(body).encode('utf-8')
    req = urllib.request.Request(BASE+path, data=data, headers={
        'Content-Type':'application/json',
        'Authorization': f'Bearer {token}'
    }, method='POST')
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            print(path, 'STATUS', resp.status)
            print(resp.read().decode())
    except urllib.error.HTTPError as e:
        print(path, 'HTTPERR', e.code, e.read().decode())
    except Exception as e:
        print(path, 'ERR', e)


def get(path):
    token = load_token()
    req = urllib.request.Request(BASE+path, headers={
        'Authorization': f'Bearer {token}'
    }, method='GET')
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            print(path, 'STATUS', resp.status)
            print(resp.read().decode())
    except urllib.error.HTTPError as e:
        print(path, 'HTTPERR', e.code, e.read().decode())
    except Exception as e:
        print(path, 'ERR', e)

if __name__ == '__main__':
    print('RUNNING E2E SCRIPT')
    post('/chat', {"message":"What is 2+2?","conversation_id":None,"use_rag":False})
    post('/chat', {"message":"When was the company founded?","conversation_id":None,"use_rag":True})
    get('/documents')
    get('/documents/6/chunks')
    get('/history')
