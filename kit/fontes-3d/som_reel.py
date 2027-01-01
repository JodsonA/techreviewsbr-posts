import numpy as np,wave
sr=44100;D=37.6;N=int(D*sr);o=np.zeros(N+sr*2);rg=np.random.default_rng(3)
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

def pop(t,g=.3):put(t,sweep(280,1300,.13),g)
def bonk(t):put(t,kick(),1);put(t,noise(.22,20),.45);put(t,tone(150,.6,7,(1,.7,.5,.3)),.28)
def wh(t,g=.22):put(t,noise(.3,9)*np.minimum(1,T(.3)*12),g)

ST=[0,3.2,9.6,15.0,20.6,27.0,33.4]
A=[130.8,174.6,220,196];B=[146.8,196,130.8,174.6]
mus(0,15,A);mus(15,20.6,B);mus(20.6,27,[110,146.8,174.6,164.8]);mus(27,29.25,B);mus(30.9,37.5,A)
for t in ST[1:]:wh(t-.15,.3);put(t+.1,kick(),.7);pop(t+.15,.18)
pop(.1,.2);pop(.3,.3);put(.35,tone(784,.5,7),.12)
def steps(a,b,g=.07):
    t=a
    while t<b:put(t,tone(190,.05,40),g*2);t+=.157
steps(1.5,2.7)
b=ST[1]
steps(b+1.6,b+3)
for i in range(6):put(b+1+i*.25,tone(1046+i*60,.07,28),.12)
put(b+2.7,tone(1568,.35,9),.14);put(b+2.7,noise(.05,60),.3);bonk(b+3.45);put(b+3.5,tone(155,.45,4,(1,.8,.6)),.2);put(b+3.6,sweep(900,250,.7),.09);bonk(b+4.4) if 0 else None
b=ST[2];steps(b+.7,b+2.6)
for i in range(14):put(b+.85+i*.15,tone(500+i*50,.05,35),.06)
for i,f in enumerate((784,988,1319)):put(b+3+i*.07,tone(f,.5,7),.13)
wh(b+3.05,.45);put(b+3.1,sweep(1000,250,.7),.09)
b=ST[3];steps(b+.1,b+1.1);pop(b+1.15,.15)
for i in range(3):put(b+1.3+i*.75,tone(440-i*90,.14,16,(1,.5,.3)),.2);put(b+1.3+i*.75,noise(.04,70),.35);pop(b+1.35+i*.75,.08)
put(b+2.9,sweep(420,90,.4,1),.09);bonk(b+3.2)
b=ST[4];steps(b+.3,b+1.8);put(b+1,sweep(900,220,1.3),.1);put(b+3.1,tone(2093,.7,6,(1,.5,.35)),.16);put(b+3.25,tone(1976,.4,9),.08);pop(b+3.35,.2)
for i,f in enumerate((392,370,349,330)):put(b+3.8+i*.22,tone(f,.22,6,(1,.6,.4)),.1)
b=ST[5];steps(b+1.1,b+2.3);put(b+2.3,sweep(500,1200,.2,1),.08);steps(b+2.4,b+3.6,.1);wh(b+3.3,.3)
for i,f in enumerate((659,784,988,1319)):put(b+3.9+i*.08,tone(f,.7,5),.13)
b=ST[6];pop(b+1.1,.25)
for i in range(6):put(b+.5+i*.4,sweep(2300,2800,.08),.025)
for i,f in enumerate((523,659,784,1047)):put(b+3+i*.1,tone(f,.8,4),.12)
o=o[:N];o[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr));o=np.tanh(o*1.25)*.8
w=wave.open('reel.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
