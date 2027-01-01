import numpy as np,wave
sr=44100;D=17.6;N=int(D*sr);o=np.zeros(N+sr*2);rg=np.random.default_rng(3)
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
mus(0,11.85,[130.8,174.6,220,196]);mus(15.63,17.55,[130.8,196])
put(.72,sweep(1500,350,.48),.12);put(1.2,kick(),.8)
for i,f in enumerate((784,988,1175,1568)):put(1.22+i*.06,tone(f,.5,7),.13)
for c in(3.4,7,10.4,14.2):put(c-.12,noise(.3,9)*np.minimum(1,T(.3)*12),.25)
for i in range(3):put(3.5+i*.13,tone(1320,.08,25),.1)
for i in range(12):put(4.65+i*.05,tone(700+i*50,.05,40),.07)
put(5.4,sweep(900,250,.6,1),.05)
put(7,noise(.75,.1,.05)*(.5+.5*np.sin(2*np.pi*24*T(.75))),.05);put(7.73,sweep(280,1300,.13),.35);put(8.32,sweep(900,1500,.09,1),.08);put(8.44,sweep(1500,1100,.16,1),.08)
for t in(10.6,11,11.3,11.5,11.65,11.78):put(t,tone(1760,.07,25),.1)
put(11.9,sweep(620,45,.6,1),.13)
put(12.55,kick(),1.1);put(12.55,noise(.25,18),.5);put(12.55,tone(150,.7,6,(1,.7,.5,.3)),.3);put(13.1,kick(),.8);put(13.1,noise(.2,22),.25)
for i in range(6):put(13.25+i*.15,sweep(2300+200*(i%2),2900,.08),.05)
for t in(14.55,14.75,14.95):put(t,sweep(170,135,.12,1),.07)
for i,t in enumerate((15.65,15.8,16.1)):put(t,kick(),.8);put(t,tone((523,659,784)[i],.7,5),.2)
put(17,tone(1046,.6,5),.12)
o=o[:N];o[-int(.25*sr):]*=np.linspace(1,0,int(.25*sr));o=np.tanh(o*1.25)*.8
w=wave.open('som.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((o*32767).astype('<i2').tobytes())
