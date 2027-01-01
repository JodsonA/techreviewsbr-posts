#!/usr/bin/env python3
"""Confere um ou mais pacotes: python3 kit/validar.py posts/PASTA [posts/PASTA2 ...]"""
import sys,os,json,struct,datetime as d,re
CAT={'noticia','dica','jogo','podcast','top5'};mal=0
for P in sys.argv[1:]:
    e=[];P=P.rstrip('/');n=os.path.basename(P)
    try:j=json.load(open(P+'/post.json',encoding='utf-8'))
    except Exception as x:print(n,'post.json inválido:',x);mal=1;continue
    for k in('account','publish_at','format','category','cards','caption','topic','sources','status','approved_by','notes'):
        if k not in j:e.append('falta '+k)
    if j.get('account')!='techreviewsbroficial':e.append('conta errada')
    if j.get('category') not in CAT:e.append('category inválida')
    if j.get('status') not in('pendente','autorizado','agendado','publicado','recusado'):e.append('status inválido')
    m=re.match(r'(\d{4}-\d\d-\d\d)-(\d\d)(\d\d)-[a-z0-9-]+$',n)
    if not m:e.append('nome da pasta fora do padrão')
    elif j.get('publish_at')!=f'{m[1]}T{m[2]}:{m[3]}:00-03:00':e.append('publish_at diferente da pasta')
    c=j.get('caption','')
    if not 1<=len(c)<=2200:e.append(f'legenda com {len(c)} caracteres')
    if not j.get('sources'):e.append('sem fontes')
    if re.search(r'\[[^\]]+\]',c):e.append('sobrou [colchete] na legenda')
    for f in j.get('cards',[])+([j['cover']] if j.get('cover') else []):
        q=os.path.join(P,f)
        if not os.path.isfile(q):e.append('falta '+f)
        elif f.endswith('.png'):
            s=struct.unpack('>II',open(q,'rb').read(24)[16:24])
            if s!=(1080,1350):e.append(f'{f} com tamanho {s}')
    print(n,'OK' if not e else 'ERRO: '+'; '.join(e));mal|=bool(e)
sys.exit(mal)
