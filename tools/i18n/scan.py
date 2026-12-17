# finds every {en:...} text object that has Greek but lacks de/fr/es/zh
import re,json,sys
def objs(s):
    for m in re.finditer(r"\{en:(['\"])",s):
        i=m.start();d=0;j=i;q=None
        while j<len(s):
            c=s[j]
            if q:
                if c=='\\':j+=2;continue
                if c==q:q=None
            elif c in "'\"`":q=c
            elif c=='{':d+=1
            elif c=='}':
                d-=1
                if d==0:break
            j+=1
        o=s[i:j+1]
        if len(o)>6000:continue
        yield i,j+1,o
def keys(o):return set(re.findall(r"[{,]\s*(en|el|de|fr|es|zh)\s*:",o))
def enval(o):
    m=re.match(r"\{en:(['\"])((?:\\.|(?!\1).)*)\1",o,re.S);return m and (m.group(1),m.group(2))
if __name__=='__main__':
    s=open(sys.argv[1],encoding='utf8').read();out={}
    for i,j,o in objs(s):
        k=keys(o)
        if 'el' in k and not {'de','fr','es','zh'}<=k:
            e=enval(o)
            if e:out.setdefault(e[1],sorted({'de','fr','es','zh'}-k))
    if len(sys.argv)>2:json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False,indent=0)
    print('missing',len(out))
