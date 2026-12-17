import sys,re
sys.path.insert(0,'/home/claude/work/i18n')
from scan import objs,keys,enval
from tr import TR
from fix_en import FIX
LG=['de','fr','es','zh']
def esc(t,q):return t.replace('\\','\\\\').replace(q,'\\'+q)
def process(s,skip=None):
    for a,b in FIX:s=s.replace(a,b)
    out=[];last=0;n=0;miss=set()
    for i,j,o in objs(s):
        if skip and skip[0]<=i<skip[1]:continue
        k=keys(o)
        if 'el' not in k or {'de','fr','es','zh'}<=k:continue
        e=enval(o)
        if not e:continue
        q,en=e;en_u=en.replace("\\'","'").replace('\\"','"')
        t=TR.get(en_u)
        if not t:miss.add(en_u);continue
        add=''.join(f",{l}:{q}{esc(t[x],q)}{q}" for x,l in enumerate(LG) if l not in k)
        out.append(s[last:j-1]);out.append(add+'}');last=j;n+=1
    out.append(s[last:]);return ''.join(out),n,miss
base='/home/claude/aimlock.html';mod='/home/claude/work/mod106.js'
s=open(base,encoding='utf8').read()
a=s.index('/* ================= v106:');b=s.rfind('\nframe();\n})();')
head,tail=s[:a],s[b:]
h0=head.index('const HOWTO={');h1=head.index('let htTab=0;')
head2,n1,m1=process(head,(h0,h1));tail2,n2,m2=process(tail)
open(base,'w',encoding='utf8').write(head2+s[a:b]+tail2)
m=open(mod,encoding='utf8').read();m2s,n3,m3=process(m);open(mod,'w',encoding='utf8').write(m2s)
print('filled',n1,n2,n3,'untranslated',sorted(m1|m2|m3))
