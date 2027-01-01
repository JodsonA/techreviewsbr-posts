#!/usr/bin/env python3
"""Gera os cards 1080x1350 de um post.
Uso: python3 kit/gerar_cards.py roteiro.json posts/AAAA-MM-DD-HHMM-slug
Cria card1.png...cardN.png na pasta e uma folha de conferência em /tmp/conferencia.png."""
import sys,os,json,base64,threading,functools,http.server,mimetypes
from playwright.sync_api import sync_playwright
K=os.path.dirname(os.path.abspath(__file__));sp=json.load(open(sys.argv[1],encoding='utf-8'));out=sys.argv[2];os.makedirs(out,exist_ok=True)
if not 3<=len(sp['cards'])<=10:sys.exit('O carrossel precisa ter de 3 a 10 cards')
for c in sp['cards']:
    t=c.get('tela') or {}
    if t.get('arquivo'):t['svg_data']='data:%s;base64,%s'%(mimetypes.guess_type(t['arquivo'])[0],base64.b64encode(open(t['arquivo'],'rb').read()).decode())
H=functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None}),directory=K)
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=s.serve_forever,daemon=True).start();ruim=[]
with sync_playwright() as p:
    A=dict(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    try:b=p.chromium.launch(**A)
    except Exception:b=p.chromium.launch(channel='chrome',**A)
    g=b.new_page();g.on('pageerror',lambda e:print('ERRO NA PÁGINA',e));g.goto(f'http://127.0.0.1:{s.server_port}/kit.html');g.wait_for_function('window.ready',timeout=60000)
    ic=g.evaluate('ICONES');g.evaluate('sp=>load(sp)',sp)
    for f in os.listdir(out):
        if f.startswith('card') and f.endswith('.png'):os.remove(os.path.join(out,f))
    for i,c in enumerate(sp['cards']):
        n=(c.get('tela') or {}).get('icone')
        if n and n not in ic:ruim.append(f'card {i+1}: ícone "{n}" não existe. Opções: {", ".join(ic)}')
        r=g.evaluate('i=>shot(i)',i);open(f'{out}/card{i+1}.png','wb').write(base64.b64decode(r['png'].split(',')[1]));ruim+=[f'card {i+1}: {e}' for e in r['erros']]
    b.close()
try:
    from PIL import Image
    L=[Image.open(f'{out}/card{i+1}.png').convert('RGB').resize((432,540)) for i in range(len(sp['cards']))];C=min(5,len(L));R=(len(L)+C-1)//C
    f=Image.new('RGB',(C*440,R*548),'white');[f.paste(m,(i%C*440+4,i//C*548+4)) for i,m in enumerate(L)];f.save('/tmp/conferencia.png')
except ImportError:pass
if ruim:sys.exit('CORRIJA:\n- '+'\n- '.join(ruim))
print('OK',len(sp['cards']),'cards em',out)
