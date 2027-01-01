import numpy as np,wave
sr=44100;D=75.45;N=int(D*sr);o=np.zeros(N+sr*2);rg=np.random.default_rng(3)
def put(t,x,g=1):i=int(t*sr);o[i:i+len(x)]+=x[:len(o)-i]*g
def T(d):return np.arange(int(d*sr))/sr
def tone(f,d,k=8,h=(1,.4,.15)):t=T(d);return sum(a*np.sin(2*np.pi*f*(i+1)*t) for i,a in enumerate(h))*np.exp(-k*t)*np.minimum(1,t*300)
def sweep(a,b,d,sq=0):t=T(d);f=a*(b/a)**(t/d);p=2*np.pi*np.cumsum(f)/sr;x=np.sin(p);x=np.tanh(3*x) if sq else x;return x*np.minimum(1,t*80)*np.minimum(1,(d-t)*30)
def noise(d,k,c=.2):x=rg.normal(size=int(d*sr));y=np.convolve(x,np.ones(max(1,int(c*40)))/max(1,int(c*40)),'same');return y*np.exp(-k*T(d))
def kick():t=T(.25);return np.sin(2*np.pi*(45*t+9*(1-np.exp(-t*30))/3))*np.exp(-t*14)
def mus(a,b,ch,off=0):
    q=60/116/2;i=0;t=a
    while t<b-.05:
        c=ch[(i//8)%len(ch)]
        if i%4==0:put(t,kick(),.5)
        if i%4==2:put(t,noise(.12,35),.16)
        put(t,noise(.04,90,.02),.035)
        if i%8 in(0,3,6):put(t,tone(c/2,.3,9,(1,.5,.25)),.2)
        put(t,tone(c*[2,2.52,3,4,3,2.52,3,2][i%8],.22,14,(1,.2)),.06);t+=q;i+=1

import json
L=json.load(open('tl.json'));v=[l['v'] for l in L];a=[l['a'] for l in L];E=[l['b'] for l in L]
A=[130.8,174.6,220,196];Bm=[146.8,196,130.8,174.6];Cm=[110,146.8,174.6,164.8]
mus(0,a[2],A);mus(a[2]+.5,v[7],Bm);mus(v[7]+2.0,a[8],A);mus(a[8]+.5,v[10],A);mus(v[10]+1.9,a[11],Bm);mus(a[11]+.5,v[14],Bm);mus(a[16]+.5,a[20],Cm);mus(v[24],E[24]-.05,A)
def slam(t):
    put(t-.05 if t>.05 else 0,noise(.35,8)*np.minimum(1,T(.35)*12),.35);put(t+.12,kick(),1);put(t+.1,noise(.2,20),.35)
    for i,f in enumerate((523,659,784)):put(t+.2+i*.05,tone(f,.5,7),.1)
def pop(t,g=.3):put(t,sweep(280,1300,.13),g)
def bonk(t):put(t,kick(),1);put(t,noise(.22,20),.45);put(t,tone(150,.6,7,(1,.7,.5,.3)),.28)
def wh(t,g=.22):put(t,noise(.3,9)*np.minimum(1,T(.3)*12),g)
def rumble(t,d,g=.35):x=noise(d,.05,1.5);x*=np.minimum(1,T(d)*4)*np.minimum(1,(d-T(d))*9);put(t,x,g)
for i in(2,5,8,11,16):slam(a[i])
for i in range(7):put(.3+i*.35,sweep(500,900,.07),.07)
rumble(1.9,1.7,.45);[wh(3.4+i*.14,.13) for i in range(4)]
for i,f in enumerate((1047,1047,1047)):put(v[1]+.3+i*.22,tone(f,.5,8,(1,.1,.5)),.12)
for i in range(18):put(v[2]+2.05+i*.085,tone([660,880,990,740][i%4],.05,30,(1,0,.33)),.045)
put(v[4],sweep(500,1200,.2,1),.07);wh(v[4]+1.75);pop(v[4]+1.8,.2);pop(v[4]+2,.2)
for i in range(11):put(v[5]+.55+i*.2,tone(1800+90*(i%3),.09,38,(1,.6,.5)),.11)
for i in range(6):put(v[5]+2.8+i*.13,tone([784,988,1175,1319,1568,1760][i],.4,9),.09)
# marcha nupcial original
for i,(f,d) in enumerate([(392,.0),(523,.4),(523,.75),(523,.95),(659,1.35),(587,1.75),(523,2.1),(784,2.5)]):put(v[6]+.3+d,tone(f,.7,4,(1,.6,.4,.25)),.13)
pop(v[6]+1.3,.2);wh(v[7]);pop(v[7]+.5,.18)
rumble(v[8],1.75);bonk(v[8]+1.75);wh(v[8]+2.1);rumble(v[8]+2.15,1.6);bonk(v[8]+3.75);[put(v[9]+i*.09,tone([523,659,784,1047,1319][i],.8,4),.13) for i in range(5)];put(v[9],noise(1.2,2.5),.09)
put(v[10]+.2,sweep(350,1100,.6),.1);put(v[10]+.8,sweep(1100,500,.4),.1);bonk(v[10]+1.25);put(v[10]+1.85,noise(.12,28),.35);pop(v[10]+1.85)
pop(v[11]+.9,.2);bonk(v[11]+2.05);pop(v[11]+2.4,.2)
put(v[12],tone(1400,.09,20),.13);put(v[12]+.13,tone(1400,.09,20),.13);wh(v[13]);put(v[14],sweep(120,85,1.1),.2);
for i in range(3):put(v[15]+.05+i*.7,tone(1760,.07,25),.08)
for i in range(6):put(v[16]+.6+i*.42,sweep(700 if i%2 else 520,520 if i%2 else 700,.38,1),.022)
for i in range(16):put(v[16]+1.2+i*.06,tone(600+i*45,.05,35),.08)
bonk(v[16]+2.15)
for d,ok in((0,0),(.5,0),(1,0),(2,1),(2.5,1)):put(v[17]+d,tone(1175 if ok else 220,.3,10,(1,.5,.4)),.17);put(v[17]+d,kick(),.35)
pop(v[18]);put(v[18]+1.3,tone(1319,.6,6),.12);wh(v[19])
for i in range(9):put(v[19]+i*.15,tone(140,.09,12,(1,.8,.6)),.14)
bonk(v[19]+1.55);put(v[19]+1.6,sweep(500,140,.35,1),.09)
def ring(t):
    for i in range(10):put(t+i*.045,tone(1568 if i%2 else 1319,.05,16),.13)
ring(v[20]);ring(v[20]+.65);pop(v[21]+.1)
for i in range(9):put(v[21]+.45+i*.19,sweep(260+60*(i%3),300-40*(i%2),.13,1),.05)
put(v[22]+.33,tone(900,.05,30),.2);wh(v[22]+.35,.3);[put(v[22]+.45+i*.24,tone(425,.15,3),.12) for i in range(3)]
for i in range(3):put(v[23]+i*.3,sweep(170,135,.13,1),.05)
for i,d in enumerate((.12,.28,.62)):put(v[24]+d,kick(),.8);put(v[24]+d,tone((523,659,784)[i],.7,5),.2)
[put(E[24]-.9+i*.08,tone(f,.8,4),.12) for i,f in enumerate((784,1047,1319))]
o=o[:N];o[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr));o=np.tanh(o*1.25)*.8
w=wave.open('ep.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
