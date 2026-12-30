import re,json
p=open('cx_patch.js',encoding='utf-8').read().replace('__SCIMG__',json.dumps(json.load(open('sc_assets.json'))))
s=open('../fine_alaseo/index.html',encoding='utf-8').read()
m="render('fade');\n\n</script>"
assert s.count(m)==1
s=s.replace(m,p+"\n"+m)
s=re.sub(r'<title>.*?</title>','<title>FINE Alaseo · 커넥티비티 연결 시나리오 (CarPlay / Android Auto)</title>',s,count=1)
open('index.html','w',encoding='utf-8').write(s)
print('built',len(s))
