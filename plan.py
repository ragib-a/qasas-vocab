import json,re,sys
W=json.loads(re.search(r'WS_LIST=(\[.*\]);',open('www/words.js').read()).group(1))
words=[w for w,g in W]
EP=json.loads(open('episodes.json').read())
def story(n): return words[(n-1)*12:n*12]
def ep(n): return EP[(n-1)%len(EP)]
if __name__=='__main__':
    a,b=int(sys.argv[1]),int(sys.argv[2])
    for n in range(a,b+1): print(n, '|', ep(n), '|', ', '.join(story(n)))
