import re
s=open('/home/claude/aimlock.html').read()
s=re.sub(r'https://(cdn[^"]*\.js)',lambda m:'cdn/'+m.group(1).replace('/','_'),s)
k='\nframe();\n})();';i=s.rfind(k)
s=s[:i]+'\nwindow.__X=c=>eval(c);\n'+s[i:]
open('/tmp/site/index.html','w').write(s)
# ---- language check: every text object that has Greek must also have de/fr/es/zh (the old guide block is replaced at runtime)
import sys;sys.path.insert(0,'/home/claude/work/i18n')
from scan import objs,keys,enval
src=open('/home/claude/aimlock.html').read();h0=src.find('const HOWTO={');h1=src.find('let htTab=0;')
miss=[]
for i,j,o in objs(src):
    if h0<=i<h1:continue
    k=keys(o)
    if ('el' in k or len(k)>=3) and not {'el','de','fr','es','zh'}<=k:
        e=enval(o);miss.append((src.count('\n',0,i)+1,sorted({'el','de','fr','es','zh'}-k),(e[1] if e else o)[:50]))
print('LANG CHECK:',('OK – all texts in 6 languages' if not miss else f'{len(miss)} texts missing languages'))
for m in miss[:40]:print('  ',m)
