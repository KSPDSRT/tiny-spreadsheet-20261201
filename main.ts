import fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const F=v=>v?.e!==undefined;
const V={e:'#VALUE!'},Q={e:'#NUM!'},W={e:'#DIV/0!'},A={e:'#N/A'},R={e:'#REF!'},M={e:'#NAME?'},Y={e:'#CIRC!'};
const N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean';
const J=(v,f)=>F(v)?v:f(v);
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt()-64,+s.slice(1)],fl=Math.floor,D=new Date(0);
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
const cm=bn(bn(bn(bn(bn(()=>{let a=un();while(op('%')){i++;a=['p',a]}return a},'^'),'*/'),'+-'),'&'),'<>=<>>=<=');
return cm()}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>N(v)?v:v===null?0:F(v)?v:B(v)?+v:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NR.exec(v));
const toT=v=>S(v)?v:v===null?'':F(v)?v:B(v)?v?'TRUE':'FALSE':v===0?'0':''+ +v.toPrecision(15);
const toB=v=>B(v)?v:F(v)?v:v===null?false:N(v)?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:V)(v.toUpperCase());
const wn=x=>{const n=toN(x);return F(n)?n:Math.trunc(n)};
const rk=v=>N(v)?0:S(v)?1:2;
const od=(a,b)=>{if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);return x!==y?x-y:(x===1&&(a=a.toLowerCase(),b=b.toLowerCase()),(a>b)-(a<b))};
const fin=x=>isFinite(x)?x:Q;
const rc=n=>n[0]==='g'?n[1]:n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const nm=(n,o)=>{const k=n[0];
if(k==='r'||k==='g')o.push(n);
else if(k==='b'){nm(n[2],o);nm(n[3],o)}
else if(k==='u'||k==='p')nm(n[k==='u'?2:1],o);
else if(k==='f')for(const a of n[2])nm(a,o)};
function wb(text){
const C=new Map(),O=[];
for(const L of text.split('\n'))if(L){const[r,s]=L.split('\t'),[c,w]=at(r),x={c,r:w};
if(s[0]==='='){x.a=ps(s.slice(1));O.push([r,c,w])}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(w*32+c,x)}
const fs=[...C.values()].filter(x=>x.a);
const dep=f=>{const z=[];nm(f.a,z);const o=[];for(const n of z){if(n[0]==='r'){const x=C.get(n[2]*32+n[1]);if(x&&x.a)o.push(x)}else{const[a,b,c,d]=n[1];for(const x of fs)if(x.c>=a&&x.c<=c&&x.r>=b&&x.r<=d)o.push(x)}}return o};
const cc=new Set();
for(const f of fs){const s=new Set(),st=dep(f);let h=0;
while(st.length){const x=st.pop();if(x===f){h=1;break}
if(!s.has(x)){s.add(x);st.push(...dep(x))}}
if(h)cc.add(f)}
const gt=(c,r)=>{const x=C.get(r*32+c);return!x?null:!x.a?x.v:cc.has(x)?Y:x.v===undefined?(x.v=ev(x.a)??0):x.v};
const al=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(gt(x,r));return o};
const lk=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(x!==null&&!F(x)&&rk(x)===rk(v)){const o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}k++}return f};
const cnt=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=(a,f,d)=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of al(q)){if(F(v))return v;if(N(v))o.push(v)}else{const v=J(ev(n),toN);if(F(v))return v;o.push(v)}}return o.length?f(o):d};
const side=(a,l)=>{if(!cnt(a,1,2))return V;const t=J(ev(a[0]),toT);
if(F(t))return t;
const n=a.length===2?J(ev(a[1]),wn):1;
if(F(n))return n;if(n<0)return V;
return l?t.slice(0,n):n===0?'':t.slice(-n)};
const part=(a,k)=>{if(!cnt(a,1,1))return V;let n=J(ev(a[0]),toN);
if(F(n))return n;n=fl(n);
if(n<61||n>2958465)return Q;
D.setTime((n-25569)*864e5);return[D.getUTCFullYear(),D.getUTCMonth()+1,D.getUTCDate()][k]};
const cn=v=>N(v)?1:B(v)||S(v)&&!F(toN(v))?1:0;
const Fns={
SUM:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0)),0),
AVERAGE:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0)/x.length),W),
MIN:a=>ag(a,x=>x.reduce((m,y)=>y<m?y:m),0),
MAX:a=>ag(a,x=>x.reduce((m,y)=>y>m?y:m),0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);
if(q){for(const v of al(q))n+=N(v)?1:0}
else{const v=ev(x);n+=N(v)?1:B(v)||S(v)&&!F(toN(v))?1:0}}return n},
IF:a=>{if(!cnt(a,2,3))return V;const c=J(ev(a[0]),toB);
if(F(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cnt(a,3,4))return V;const v=ev(a[0]);
if(F(v))return v;if(v===null)return A;
const q=rc(a[1]);if(!q)return V;
const c=J(ev(a[2]),wn);if(F(c))return c;
const ap=a.length===4?J(ev(a[3]),toB):true;if(F(ap))return ap;
if(c<1)return V;if(c>q[2]-q[0]+1)return R;
const k=lk(v,al([q[0],q[1],q[0],q[3]]),ap?1:0);
return k<0?A:gt(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!cnt(a,2,3))return V;const q=rc(a[0]);
if(!q)return V;
let r=J(ev(a[1]),wn);if(F(r))return r;let c=1;
if(a.length===3){c=J(ev(a[2]),wn);if(F(c))return c}
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return V;
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;
return gt(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!cnt(a,2,3))return V;const v=ev(a[0]);
if(F(v))return v;if(v===null)return A;
const q=rc(a[1]);if(!q)return V;
let t=a.length===3?J(ev(a[2]),wn):1;if(F(t))return t;t=Math.sign(t)
if(q[1]!==q[3]&&q[0]!==q[2])return A;
const k=lk(v,al(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);
for(const v of q?al(q):[ev(x)]){const t=J(v,toT);if(F(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(!cnt(a,1,1))return V;const t=J(ev(a[0]),toT);return F(t)?t:t.length},
DATE:a=>{if(!cnt(a,3,3))return V;const p=[];
for(const x of a){const n=J(ev(x),wn);if(F(n))return n;p.push(n)}
const[y,m,d]=p;if(y<1900||y>9999)return Q;
D.setUTCFullYear(y,m-1,d);
const s=fl(D/864e5)+25569;return s>=61&&s<=2958465?s:Q},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){const k=n[0];
if(k==='l'||k==='r')return k==='l'?n[1]:gt(n[1],n[2]);
if(k==='g'||k==='n')return k==='g'?V:M;
if(k==='u'){if(n[1]==='+')return ev(n[2]);const x=J(ev(n[2]),toN);
return F(x)?x:-x||0}
if(k==='p'){const x=J(ev(n[1]),toN);return F(x)?x:x/100}
if(k==='f')return(Fns[n[1]]||(a=>M))(n[2])
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o==='&'){const s=J(a,toT);if(F(s))return s;const t=J(b,toT);return F(t)?t:s+t}
if('<>=<>>=<='.includes(o)){if(F(a)||F(b))return F(a)?a:b;const r=od(a,b);
return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0}
const x=J(a,toN),y=J(b,toN);if(F(x))return x;if(F(y))return y;
if(o==='+')return fin(x+y);if(o==='-')return fin(x-y);if(o==='*')return fin(x*y);
if(o==='/')return y===0?W:fin(x/y);
if(x===0&&y===0)return Q;if(x===0&&y<0)return W;
const p=x**y;return p!==p?Q:fin(p)}
const fm=v=>F(v)?v.e:B(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):v===null?'0':''+(v||0);
return O.map(([r,c,w])=>r+'\t'+fm(gt(c,w))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;
fs.mkdirSync(o,{recursive:true});
fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
