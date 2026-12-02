import json,sys
d=json.load(open(sys.argv[1]))
w=[x for s in d['segments'] for x in s.get('words',[])]
print(' '.join(f"{i}:{x['word'].strip()}@{x['start']:.2f}" for i,x in enumerate(w)))
print('END', w[-1]['end'])
