import sys,base64,subprocess,time,http.server,threading,functools
from playwright.sync_api import sync_playwright
h=functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None}),directory='.')
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),h);threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page()
    g.on('console',lambda m:print(m.text[:300]) if m.type=='error' else 0);g.on('pageerror',lambda e:print('ERR',e))
    g.goto(f'http://127.0.0.1:{s.server_port}/rl.html');g.wait_for_function('window.ready',timeout=20000)
    get=lambda t:base64.b64decode(g.evaluate(f'shot({t})').split(',')[1])
    if sys.argv[1]=='s':
        for t in sys.argv[2:]:
            k=time.time();open(f'ep/s_{float(t):05.2f}.jpg','wb').write(get(float(t)));print(t,round(time.time()-k,2))
    else:
        a,z,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-r','30','tmp_'+o],stdin=subprocess.PIPE)
        for i in range(a,z):f.stdin.write(get(i/30))
        f.stdin.close()
        if f.wait()==0:subprocess.run(['mv','tmp_'+o,o])
