import fs from'node:fs';
const[V,D,R,N,A,U,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const z=v=>v&&v.e,at=s=>[s.charCodeAt(0)-64,+s.slice(1)],H=-2.2091616e12;
const T=/\s*(?:([\d.]+)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(s){const t=[...s.matchAll(T)];let i=0;
const o=v=>t[i]&&t[i][5]===v,B=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a;};
const r=()=>{const q=t[i++];if(q[1])return['l',+q[1]];if(q[2])return['l',q[2].slice(1,-1)];
if(q[3]){const s=q[3].replaceAll('$','').split(':'),p=at(s[0]),w=s[1]?at(s[1]):p;return['g',Math.min(p[0],w[0]),Math.min(p[1],w[1]),Math.max(p[0],w[0]),Math.max(p[1],w[1]),s[1]?0:1];}
if(q[4]){const w=q[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(k());while(o(',')){i++;a.push(k());}}i++;return['f',w,a];}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['w',w];}
const g=k();i++;return g;};
const u=()=>o('-')||o('+')?['n',t[i++][5],u()]:r(),y=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;},k=B(B(B(B(B(y,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);return k();}
function W(s){const M={};
for(const l of s.split('\n')){if(!l)continue;const[f,v]=l.split('\t'),[c,r]=at(f),x={c,r,f};
if(v[0]=='=')x.a=P(v.slice(1));else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?true:v=='FALSE'?false:/^-?[\d.]+$/.test(v)?+v:v;
M[r*32+c]=x;}
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(x.b||x.v!==undefined)return x.b?C:x.v;x.b=1;const v=h(x.a);x.b=0;return x.v=v===null?0:v;};
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(z(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:V;};
const nt=n=>n===0?'0':''+ +n.toPrecision(15);
const tt=v=>typeof v=='string'?v:v===null?'':z(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):nt(v);
const tb=v=>{if(typeof v=='boolean')return v;if(z(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0;}return a<b?-1:a>b?1:0;};
const rf=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:null;
const cf=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const x=M[r*32+c];if(x&&x.b)return C;o.push(g(c,r));}return o;};
const ns=a=>{const o=[];for(const x of a){const q=rf(x);if(q){const s=cf(q);if(z(s))return s;for(const v of s){if(z(v))return v;if(typeof v=='number')o.push(v);}}else{const v=tn(h(x));if(z(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||z(x)||z(v)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>z(v)?v:Math.trunc(v),fn=x=>Number.isFinite(x)?x:U;
const AC={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const X={__proto__:null,
SUM:a=>{const s=ns(a);return z(s)?s:fn(s.reduce((x,y)=>x+y,0));},
AVERAGE:a=>{const s=ns(a);return z(s)?s:!s.length?D:fn(s.reduce((x,y)=>x+y,0)/s.length);},
MIN:a=>{const s=ns(a);return z(s)?s:s.length?Math.min(...s):0;},
MAX:a=>{const s=ns(a);return z(s)?s:s.length?Math.max(...s):0;},
COUNT:a=>{let n=0;for(const x of a){const q=rf(x);if(q){const s=cf(q);if(z(s))return s;for(const v of s)if(typeof v=='number')n++;continue;}const v=h(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!z(tn(v)))n++;}return n;},
IF:a=>{const c=tb(h(a[0]));if(z(c))return c;return c?h(a[1]):a.length==3?h(a[2]):false;},
VLOOKUP:a=>{const v=h(a[0]);if(z(v))return v;if(v===null)return A;const q=rf(a[1]);if(!q)return V;const c=wh(tn(h(a[2])));if(z(c))return c;const p=a.length==4?tb(h(a[3])):true;if(z(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const s=cf([q[0],q[1],q[0],q[3]]);if(z(s))return s;const k=lk(v,s,p?1:0);return k<0?A:g(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=rf(a[0]);if(!q)return V;let r=wh(tn(h(a[1])));if(z(r))return r;let c=1;if(a.length==3){c=wh(tn(h(a[2])));if(z(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return g(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const v=h(a[0]);if(z(v))return v;if(v===null)return A;const q=rf(a[1]);if(!q)return V;let t=a.length==3?wh(tn(h(a[2]))):1;if(z(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return A;const s=cf(q);if(z(s))return s;const k=lk(v,s,t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rf(x),y=q?cf(q):[h(x)];if(z(y))return y;for(const v of y){const t=tt(v);if(z(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=tt(h(a[0]));return z(t)?t:t.length;},
DATE:a=>{const p=[];for(const x of a){const v=wh(tn(h(x)));if(z(v))return v;p.push(v);}const[y,m,d]=p;if(y<1900)return U;const mo=y*12+m-1,yy=mo/12|0,s=(Date.UTC(yy,mo-yy*12,1)+(d-1)*864e5-H)/864e5;return s<61||s>2958465?U:s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){const t=tt(h(a[0]));if(z(t))return t;const n=a.length==2?wh(tn(h(a[1]))):1;if(z(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){let n=wh(tn(h(a[0])));if(z(n))return n;if(n<61||n>2958465)return U;const t=new Date(H+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];}
function h(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[5]?g(n[1],n[2]):V;
if(k=='w')return N;
if(k=='n'){const v=h(n[2]);if(n[1]=='+')return v;const x=tn(v);return z(x)?x:x===0?0:-x;}
if(k=='p'){const x=tn(h(n[1]));return z(x)?x:x/100;}
if(k=='f'){const f=X[n[1]];if(f===undefined)return N;const w=AC[n[1]];return w&&(n[2].length<(w/10|0)||n[2].length>w%10)?V:f(n[2]);}
return bn(n[1],h(n[2]),h(n[3]));}
function bn(o,a,b){
if(o=='&'){const s=tt(a);if(z(s))return s;const t=tt(b);return z(t)?t:s+t;}
if(!'+-*/^'.includes(o)){if(z(a))return a;if(z(b))return b;const r=od(a,b);return o=='='?r===0:o=='<>'?r!==0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0;}
const x=tn(a);if(z(x))return x;const y=tn(b);if(z(y))return y;
if(o=='+')return fn(x+y);if(o=='-')return fn(x-y);if(o=='*')return fn(x*y);if(o=='/')return y===0?D:fn(x/y);
if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=Math.pow(x,y);return Number.isNaN(p)?U:fn(p);}
const fm=v=>z(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return Object.values(M).filter(x=>x.a).map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('');
}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
