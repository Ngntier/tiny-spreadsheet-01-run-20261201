import f from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output',L=Math.floor;
const V='#VALUE!',N='#NUM!',D='#DIV/0!',A='#N/A',R='#REF!',C='#CIRC!',G='#NAME?';
const isE=v=>v?.e!==undefined,F=c=>({e:c}),FN=x=>x-x===0?x:F(N),WH=v=>isE(v)?v:Math.trunc(v);
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>v===+v?v:v===null?0:isE(v)?v:typeof v==='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:F(V))(NT.exec(v));
const TT=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const TB=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:v===+v?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:F(V))(v.toUpperCase());
const RK=v=>v===+v?0:typeof v==='string'?1:2;
const OD=(a,b)=>{const x=RK(a),y=RK(b);if(a===null)a=y===0?0:y===1?'':false;if(b===null)b=x===0?0:x===1?'':false;const u=RK(a),w=RK(b);if(u!==w)return u<w?-1:1;if(u===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|([<>=]+|[-+*/^&%(),]))/y;
function tk(s){s=s.trim();const t=[];let m;TK.lastIndex=0;while(TK.lastIndex<s.length){m=TK.exec(s);t.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replaceAll('""','"')]:m[3]?[2,m[3].replaceAll('$','')]:m[4]?[3,m[4].toUpperCase()]:[m[5]])}return t}
function ps(s){const t=tk(s);let i=0;const op=v=>t[i]?.[0]===v;const bn=(n,o)=>()=>{let a=n();for(;o.includes(t[i]?.[0]);)a=['b',t[i++][0],a,n()];return a};const pr=()=>{const x=t[i++];if(x[0]===0||x[0]===1)return['l',x[1]];if(x[0]===2){const z=x[1].split(':'),u=y=>[y.charCodeAt(0)-64,+y.slice(1)],p=u(z[0]);if(z.length<2)return['r',p[0],p[1]];const q=u(z[1]);return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]}if(x[0]===3){if(op('(')){i++;const a=[];for(;!op(')');){if(a.length)i++;a.push(cm())}i++;return['f',x[1],a]}return x[1]==='TRUE'?['l',true]:x[1]==='FALSE'?['l',false]:['m',x[1]]}if(x[0]==='('){const e=cm();i++;return e}};const un=()=>op('-')||op('+')?['n',t[i++][0],un()]:pr();const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};const cm=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cm()}
let M,CY;
const RS=v=>v===null?0:v;
const gv=(c,r)=>{const k=r*32+c,x=M.get(k);if(!x)return null;if(!x.a)return x.v;if(CY.has(k))return F(C);return x.v??(x.v=RS(ev(x.a)))};
const RC=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const CO=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gv(c,r));return o};
const NM=a=>{const o=[];for(const n of a){const q=RC(n);if(q)for(const v of CO(q)){if(isE(v))return v;if(v===+v)o.push(v)}else{const v=TN(ev(n));if(isE(v))return v;o.push(v)}}return o};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||RK(x)!==RK(v))continue;const o=OD(x,v);if(t===0&&o===0)return k;if(t!==0){if(t===1?o<=0:o>=0)f=k;else break}}return f};
const CT=(a,l,h)=>a.length>=l&&a.length<=h;
const SM=x=>x.reduce((s,y)=>s+y,0),A2=(a,f)=>{const x=NM(a);return isE(x)?x:f(x)},WN=(a,i)=>WH(TN(ev(a[i])));
const U={
SUM:a=>A2(a,x=>FN(SM(x))),
AVERAGE:a=>A2(a,x=>x.length?FN(SM(x)/x.length):F(D)),
MIN:a=>A2(a,x=>x.length?Math.min(...x):0),
MAX:a=>A2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const t of a){const q=RC(t);if(q){for(const v of CO(q))if(v===+v)n++}else{const v=ev(t);if(v===+v||typeof v==='boolean')n++;else if(typeof v==='string'&&!isE(TN(v)))n++}}return n},
IF:a=>{if(!CT(a,2,3))return F(V);return(c=>isE(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false)(TB(ev(a[0])))},
VLOOKUP:a=>{if(!CT(a,3,4))return F(V);const v=ev(a[0]);if(isE(v))return v;if(v===null)return F(A);const q=RC(a[1]);if(!q)return F(V);const c=WN(a,2);if(isE(c))return c;const p=a[3]?TB(ev(a[3])):true;if(isE(p))return p;if(c<1)return F(V);if(c>q[2]-q[0]+1)return F(R);const k=LK(v,CO([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?F(A):gv(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(!CT(a,2,3))return F(V);const q=RC(a[0]);if(!q)return F(V);let r=WN(a,1);if(isE(r))return r;let c=1;if(a[2]){c=WN(a,2);if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return F(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F(R);return gv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(!CT(a,2,3))return F(V);const v=ev(a[0]);if(isE(v))return v;if(v===null)return F(A);const q=RC(a[1]);if(!q)return F(V);let t=1;if(a[2]){t=WN(a,2);if(isE(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return F(A);const k=LK(v,CO(q),t);return k<0?F(A):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=RC(n);for(const v of q?CO(q):[ev(n)]){const t=TT(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{if(!CT(a,1,1))return F(V);const t=TT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{if(!CT(a,3,3))return F(V);const p=[WN(a,0),WN(a,1),WN(a,2)];for(const x of p)if(isE(x))return x;const y=p[0];if(y<1900||y>9999)return F(N);const s=L(Date.UTC(y,p[1]-1,p[2])/864e5)+25569;return s>=61&&s<=2958465?s:F(N)},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function SD(a,l){if(!CT(a,1,2))return F(V);const t=TT(ev(a[0]));if(isE(t))return t;const n=a[1]?WN(a,1):1;if(isE(n))return n;if(n<0)return F(V);return l?t.slice(0,n):n===0?'':t.slice(-n)}
function PT(a,k){if(!CT(a,1,1))return F(V);let n=TN(ev(a[0]));if(isE(n))return n;n=L(n);if(n<61||n>2958465)return F(N);const t=new Date((n-25569)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return gv(n[1],n[2]);if(k==='g')return F(V);if(k==='m')return F(G);if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=TN(v);return isE(x)?x:x===0?0:-x}if(k==='p'){const x=TN(ev(n[1]));return isE(x)?x:x/100}if(k==='f')return(U[n[1]]||(()=>F(G)))(n[2]);const a=ev(n[2]),b=ev(n[3]),op=n[1];if(op==='&'){const s=TT(a);if(isE(s))return s;const t=TT(b);return isE(t)?t:s+t}if('<>=<><='.includes(op)){if(isE(a))return a;if(isE(b))return b;const o=OD(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}const x=TN(a);if(isE(x))return x;const y=TN(b);if(isE(y))return y;return op==='+'?FN(x+y):op==='-'?FN(x-y):op==='*'?FN(x*y):op==='/'?y===0?F(D):FN(x/y):x===0&&y===0?F(N):x===0&&y<0?F(D):FN(x**y)}
const FM=v=>isE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):''+(v===0?0:v);
function w(n,S){const k=n[0];if(k==='r'){const g=M.get(n[2]*32+n[1]);if(g&&g.a)S.add(n[2]*32+n[1])}else if(k==='g'){for(const[q,g]of M){if(g.a){const c=q%32,r=(q-c)/32;if(c>=n[1]&&c<=n[3]&&r>=n[2]&&r<=n[4])S.add(q)}}}else if(k==='b'){w(n[2],S);w(n[3],S)}else if(k==='n')w(n[2],S);else if(k==='p')w(n[1],S);else if(k==='f')for(const a of n[2])w(a,S)}
function wb(text){M=new Map();CY=new Set();const ord=[];for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),x={};if(s[0]==='='){x.a=ps(s.slice(1));ord.push(ref)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(+ref.slice(1)*32+ref.charCodeAt(0)-64,x)}const dp=new Map();for(const[k,x]of M){if(!x.a)continue;const S=new Set();w(x.a,S);dp.set(k,S)}for(const f of dp.keys()){const s=new Set(),t=[...dp.get(f)];while(t.length){const d=t.pop();if(d===f){CY.add(f);break}if(s.has(d))continue;s.add(d);t.push(...dp.get(d))}}return ord.map(ref=>ref+'\t'+FM(gv(ref.charCodeAt(0)-64,+ref.slice(1)))+'\n').join('')}
for(const id of f.readdirSync(I)){f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
