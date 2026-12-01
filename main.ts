import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),F=v=>v&&typeof v=='object'&&typeof v.e=='string';
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],fl=Math.floor,D=new Date(0);
function ps(s){const t=[];let m,i=0;TK.lastIndex=0;
while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v;
const bn=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const v=x[3].replaceAll('$','').split(':'),p=at(v[0]),q=v[1]?at(v[1]):p;
return v[1]?['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]]:['r',p[0],p[1]]}
if(x[4]){const w=x[4].toUpperCase();
if(op('(')){i++;const a=[];if(!op(')')){a.push(cm());while(op(','))a.push(cm(i++))}i++;return['f',w,a]}
return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w]}
const e=cm();return i++,e;};
const un=()=>op('-')||op('+')?['u',t[i++][5],un()]:pr();
const cm=bn(bn(bn(bn(bn(()=>{let a=un();while(op('%')){i++;a=['p',a]}return a},['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm()}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>typeof v=='number'?v:v===null?0:F(v)?v:typeof v=='boolean'?+v:
(m=>m?m[2]?+m[1]/100:+m[1]:E('#VALUE!'))(NR.exec(v));
const toT=v=>typeof v=='string'?v:v===null?'':F(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):
v===0?'0':''+ +v.toPrecision(15);
const toB=v=>typeof v=='boolean'?v:F(v)?v:v===null?false:typeof v=='number'?v!==0:
(u=>u==='TRUE'?true:u==='FALSE'?false:E('#VALUE!'))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{if(a===null)a=[0,'',false][rk(b)];
if(b===null)b=[0,'',false][rk(a)];
const x=rk(a),y=rk(b);if(x!==y)return x-y;
if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return(l>m)-(l<m)}
return(a>b)-(a<b)};
const fin=x=>isFinite(x)?x:E('#NUM!');
const wh=v=>F(v)?v:Math.trunc(v);
const rc=n=>n[0]==='g'?n[1]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const nm=(n,o)=>{const k=n[0];
if(k==='r'||k==='g')o.push(n);
else if(k==='b'){nm(n[2],o);nm(n[3],o)}
else if(k==='u'||k==='p')nm(n[k==='u'?2:1],o);
else if(k==='f')for(const a of n[2])nm(a,o)};
function wb(text){
const C=new Map(),O=[];
for(const L of text.split('\n')){if(!L)continue;
const[r,s]=L.split('\t'),[c,w]=at(r),x={c,r:w};
if(s[0]==='='){x.a=ps(s.slice(1));O.push([r,c,w])}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(w*32+c,x)}
const fs=[...C.values()].filter(x=>x.a),dp=new Map();
for(const f of fs){const z=[];nm(f.a,z);const o=new Set();
for(const n of z){if(n[0]==='r'){const x=C.get(n[2]*32+n[1]);if(x&&x.a)o.add(x)}
else for(const x of fs)if(x.c>=n[1][0]&&x.c<=n[1][2]&&x.r>=n[1][1]&&x.r<=n[1][3])o.add(x)}
dp.set(f,[...o])}
const cc=new Set();
for(const f of fs){const s=new Set(),st=[...dp.get(f)];let h=0;
while(st.length){const x=st.pop();if(x===f){h=1;break}
if(!s.has(x)){s.add(x);st.push(...dp.get(x))}}
if(h)cc.add(f)}
const gt=(c,r)=>{const x=C.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(cc.has(x))return E('#CIRC!');
if(x.v===undefined)x.v=ev(x.a)??0;
return x.v};
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);
if(q)for(const v of al(q)){if(F(v))return v;if(typeof v=='number')o.push(v)}
else{const v=toN(ev(n));if(F(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||F(x)||rk(x)!==rk(v))continue;
const o=od(x,v);
if(!t){if(!o)return k}
else if(t>0?o<=0:o>=0)f=k;else break}return f};
const sm=x=>x.reduce((s,y)=>s+y,0);
const cnt=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=(a,f,d)=>{const x=ns(a);return F(x)?x:x.length?f(x):d};
const side=(a,l)=>{if(!cnt(a,1,2))return E('#VALUE!');const t=toT(ev(a[0]));
if(F(t))return t;
const n=a.length===2?wh(toN(ev(a[1]))):1;
if(F(n))return n;if(n<0)return E('#VALUE!');
return l?t.slice(0,n):n===0?'':t.slice(-n)};
const part=(a,k)=>{if(!cnt(a,1,1))return E('#VALUE!');let n=toN(ev(a[0]));
if(F(n))return n;n=fl(n);
if(n<61||n>2958465)return E('#NUM!');
D.setTime((n-25569)*864e5);return[D.getUTCFullYear(),D.getUTCMonth()+1,D.getUTCDate()][k]};
const cn=v=>typeof v=='number'?1:typeof v=='boolean'||(typeof v=='string'&&!F(toN(v)))?1:0;
const Fns={
SUM:a=>ag(a,x=>fin(sm(x)),0),
AVERAGE:a=>ag(a,x=>fin(sm(x)/x.length),E('#DIV/0!')),
MIN:a=>ag(a,x=>x.reduce((m,y)=>y<m?y:m),0),
MAX:a=>ag(a,x=>x.reduce((m,y)=>y>m?y:m),0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);
if(q){for(const v of al(q))n+=typeof v=='number'?1:0}
else n+=cn(ev(x))}return n},
IF:a=>{if(!cnt(a,2,3))return E('#VALUE!');const c=toB(ev(a[0]));
if(F(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return E('#VALUE!');const v=ev(a[0]);
if(F(v))return v;if(v===null)return E('#N/A');
const q=rc(a[1]);if(!q)return E('#VALUE!');
const c=wh(toN(ev(a[2])));if(F(c))return c;
const ap=a.length===4?toB(ev(a[3])):true;if(F(ap))return ap;
if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');
const k=lk(v,al([q[0],q[1],q[0],q[3]]),ap?1:0);
return k<0?E('#N/A'):gt(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!cnt(a,2,3))return E('#VALUE!');const q=rc(a[0]);
if(!q)return E('#VALUE!');
let r=wh(toN(ev(a[1])));if(F(r))return r;let c=1;
if(a.length===3){c=wh(toN(ev(a[2])));if(F(c))return c}
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return E('#VALUE!');
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');
return gt(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!cnt(a,2,3))return E('#VALUE!');const v=ev(a[0]);
if(F(v))return v;if(v===null)return E('#N/A');
const q=rc(a[1]);if(!q)return E('#VALUE!');
let t=a.length===3?wh(toN(ev(a[2]))):1;if(F(t))return t;t=Math.sign(t)
if(q[1]!==q[3]&&q[0]!==q[2])return E('#N/A');
const k=lk(v,al(q),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);
for(const v of q?al(q):[ev(x)]){const t=toT(v);if(F(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(!cnt(a,1,1))return E('#VALUE!');const t=toT(ev(a[0]));return F(t)?t:t.length},
DATE:a=>{if(!cnt(a,3,3))return E('#VALUE!');const p=[];
for(const x of a){const n=wh(toN(ev(x)));if(F(n))return n;p.push(n)}
const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');
const mo=y*12+m-1,yy=fl(mo/12);D.setUTCFullYear(yy,mo-yy*12,d);
const s=fl(D/864e5)+25569;return s>=61&&s<=2958465?s:E('#NUM!')},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];
if(k==='l'||k==='r')return k==='l'?n[1]:gt(n[1],n[2]);
if(k==='g'||k==='n')return E(k==='g'?'#VALUE!':'#NAME?');
if(k==='u'){if(n[1]==='+')return ev(n[2]);const x=toN(ev(n[2]));
return F(x)?x:-x||0}
if(k==='p'){const x=toN(ev(n[1]));return F(x)?x:x/100}
if(k==='f')return(Fns[n[1]]||(a=>E('#NAME?')))(n[2])
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&'){const s=toT(a);if(F(s))return s;const t=toT(b);return F(t)?t:s+t}
if(o==='='||o==='<>'||o==='<'||o==='>'||o==='<='||o==='>='){
if(F(a)||F(b))return F(a)?a:b;const r=od(a,b);
return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0}
const x=toN(a),y=toN(b);if(F(x))return x;if(F(y))return y;
if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);
if(o==='/')return y===0?E('#DIV/0!'):fin(x/y);
if(x===0&&y===0)return E('#NUM!');if(x===0&&y<0)return E('#DIV/0!');
const p=Math.pow(x,y);return p!==p?E('#NUM!'):fin(p)}
const fm=v=>F(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):
typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v===0?0:v);
return O.map(([r,c,w])=>r+'\t'+fm(gt(c,w))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;
fs.mkdirSync(o,{recursive:true});
fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
