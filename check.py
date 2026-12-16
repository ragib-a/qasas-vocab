import json,glob,re,sys
from plan import story
files=sorted(glob.glob('www/content/b*.json')); bad=0; ns=[]
ALL={}
for f in files: ALL.update(json.load(open(f))['cards'])
for f in files:
    d=json.load(open(f))
    for s in d['stories']:
        ns.append(s['n'])
        if s['words']!=story(s['n']): print(f,'story',s['n'],'word list mismatch'); bad+=1
        text=' '.join(s['paragraphs'])
        tags={(m.group(2) or m.group(1)).lower() for m in re.finditer(r'\[\[([^\]|]+)(?:\|([^\]]+))?\]\]',text)}
        miss=[w for w in s['words'] if w not in tags]
        if miss: print(f,'story',s['n'],'untagged',miss); bad+=1
        extra=tags-set(s['words'])
        if extra: print(f,'story',s['n'],'tag not in words',extra); bad+=1
        for w in s['words']:
            c=ALL.get(w)
            if not c or len(c)!=6 or len(c[5])!=3 or not c[2] or not c[1]: print(f,'card problem',w); bad+=1
print(len(files),'files',len(ns),'stories',bad,'problems')
json.dump({'version':2001,'batches':[f.split('/')[-1] for f in files]},open('www/content/manifest.json','w'))
