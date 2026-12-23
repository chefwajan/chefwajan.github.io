// Mesin catur kecil: aturan lengkap + pencarian. Petak 0x88: 0 = a1, 7 = h1, 112 = a8. Putih positif, hitam negatif.
export const P=1,N=2,B=3,R=4,Q=5,K=6;
const DN=[31,33,14,18,-31,-33,-14,-18],DB=[15,17,-15,-17],DR=[16,-16,1,-1],DK=[...DB,...DR];
let sd=20261223;const r32=()=>{sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return(t^t>>>14)|0;};
const Z1=new Int32Array(13*128),Z2=new Int32Array(13*128),C1=new Int32Array(16),C2=new Int32Array(16),E1=new Int32Array(129),E2=new Int32Array(129);
for(const a of[Z1,Z2,C1,C2,E1,E2])for(let i=0;i<a.length;i++)a[i]=r32();const T1=r32(),T2=r32();
const VAL=[0,100,320,335,500,950,0];
const pst=s=>s.trim().split(/\s+/).map(Number);
const PST=[null,
 pst('0 0 0 0 0 0 0 0 50 50 50 50 50 50 50 50 12 12 22 32 32 22 12 12 5 6 12 27 27 12 6 5 0 2 6 22 22 2 2 0 4 -3 -6 4 4 -8 -3 4 4 8 8 -20 -20 10 8 4 0 0 0 0 0 0 0 0'),
 pst('-50 -40 -30 -30 -30 -30 -40 -50 -40 -20 0 0 0 0 -20 -40 -30 0 10 15 15 10 0 -30 -30 5 15 20 20 15 5 -30 -30 0 15 20 20 15 0 -30 -30 5 10 15 15 10 5 -30 -40 -20 0 5 5 0 -20 -40 -50 -35 -30 -30 -30 -30 -35 -50'),
 pst('-20 -10 -10 -10 -10 -10 -10 -20 -10 0 0 0 0 0 0 -10 -10 0 5 10 10 5 0 -10 -10 5 5 10 10 5 5 -10 -10 0 10 10 10 10 0 -10 -10 10 10 10 10 10 10 -10 -10 8 0 0 0 0 8 -10 -20 -10 -12 -10 -10 -12 -10 -20'),
 pst('0 0 0 0 0 0 0 0 8 12 12 12 12 12 12 8 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 -5 0 0 0 0 0 0 -5 0 0 2 6 6 4 0 0'),
 pst('-20 -10 -10 -5 -5 -10 -10 -20 -10 0 0 0 0 0 0 -10 -10 0 5 5 5 5 0 -10 -5 0 5 5 5 5 0 -5 0 0 5 5 5 5 0 -5 -10 5 5 5 5 5 0 -10 -10 0 5 0 0 0 0 -10 -20 -10 -10 -5 -5 -10 -10 -20'),
 pst('-30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -30 -40 -40 -50 -50 -40 -40 -30 -20 -30 -30 -40 -40 -30 -30 -20 -10 -20 -20 -20 -20 -20 -20 -10 15 15 -5 -8 -8 -5 15 15 18 32 10 0 0 8 34 18'),
 pst('-50 -40 -30 -20 -20 -30 -40 -50 -30 -20 -10 0 0 -10 -20 -30 -30 -10 20 30 30 20 -10 -30 -30 -10 30 40 40 30 -10 -30 -30 -10 30 40 40 30 -10 -30 -30 -10 20 30 30 20 -10 -30 -30 -30 0 0 0 0 -30 -30 -50 -30 -30 -30 -30 -30 -30 -50')];
const LET={p:1,n:2,b:3,r:4,q:5,k:6},CH=' pnbrqk';
const CR=new Uint8Array(128).fill(15);CR[0]=13;CR[7]=14;CR[4]=12;CR[112]=7;CR[119]=11;CR[116]=3;
export const mFrom=m=>m&127,mTo=m=>m>>7&127,mPro=m=>m>>14&7,mFlag=m=>m>>17&7;
export const sq=n=>(n.charCodeAt(1)-49)*16+n.charCodeAt(0)-97,nm=s=>'abcdefgh'[s&7]+((s>>4)+1);
export const uci=m=>nm(mFrom(m))+nm(mTo(m))+(mPro(m)?CH[mPro(m)]:'');
export class Catur{
  constructor(f='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'){this.b=new Int8Array(128);this.h=[];this.load(f);}
  load(f){const[p,t,c,e,hf,fm]=f.split(' ');this.b.fill(0);this.k=[0,0];let r=7,x=0;for(const q of p){if(q==='/'){r--;x=0;}else if(q>='1'&&q<='8')x+=+q;else{const l=q.toLowerCase(),v=LET[l]*(l===q?-1:1),s=r*16+x;this.b[s]=v;if(Math.abs(v)===K)this.k[v>0?0:1]=s;x++;}}
    this.t=t==='b'?-1:1;this.c=0;for(const q of c||'-')this.c|={K:1,Q:2,k:4,q:8}[q]||0;this.e=!e||e==='-'?128:sq(e);this.hf=+hf||0;this.fm=+fm||1;this.h=[];this.rehash();return this;}
  fen(){let o='';for(let r=7;r>=0;r--){let n=0;for(let x=0;x<8;x++){const v=this.b[r*16+x];if(!v){n++;continue;}if(n)o+=n;n=0;const l=CH[Math.abs(v)];o+=v>0?l.toUpperCase():l;}if(n)o+=n;if(r)o+='/';}
    return`${o} ${this.t>0?'w':'b'} ${(this.c&1?'K':'')+(this.c&2?'Q':'')+(this.c&4?'k':'')+(this.c&8?'q':'')||'-'} ${this.e<128?nm(this.e):'-'} ${this.hf} ${this.fm}`;}
  rehash(){let a=0,b=0;for(let s=0;s<128;s++)if(!(s&136)&&this.b[s]){const i=(this.b[s]+6)*128+s;a^=Z1[i];b^=Z2[i];}if(this.t<0){a^=T1;b^=T2;}this.z1=a^C1[this.c]^E1[this.e];this.z2=b^C2[this.c]^E2[this.e];}
  att(s,by){const b=this.b;for(const d of by>0?[-15,-17]:[15,17]){const q=s+d;if(!(q&136)&&b[q]===P*by)return true;}
    for(const d of DN){const q=s+d;if(!(q&136)&&b[q]===N*by)return true;}for(const d of DK){const q=s+d;if(!(q&136)&&b[q]===K*by)return true;}
    for(const d of DB){let q=s+d;while(!(q&136)){const v=b[q]*by;if(b[q]){if(v===B||v===Q)return true;break;}q+=d;}}
    for(const d of DR){let q=s+d;while(!(q&136)){const v=b[q]*by;if(b[q]){if(v===R||v===Q)return true;break;}q+=d;}}return false;}
  check(t=this.t){return this.att(this.k[t>0?0:1],-t);}
  gen(cap=false){const b=this.b,t=this.t,o=[];
    for(let s=0;s<120;s++){if(s&136){s+=7;continue;}const v=b[s]*t;if(v<=0)continue;
      if(v===P){const f=16*t,r=s>>4,pr=r===(t>0?6:1),q=s+f;
        if(!b[q]){if(pr){for(const x of[Q,N,R,B])o.push(s|q<<7|x<<14);}else if(!cap){o.push(s|q<<7);if(r===(t>0?1:6)&&!b[q+f])o.push(s|q+f<<7|4<<17);}}
        for(const d of[f-1,f+1]){const c=s+d;if(c&136)continue;if(b[c]*t<0){if(pr)for(const x of[Q,N,R,B])o.push(s|c<<7|x<<14);else o.push(s|c<<7);}else if(c===this.e)o.push(s|c<<7|1<<17);}}
      else if(v===N||v===K){for(const d of v===N?DN:DK){const q=s+d;if(q&136)continue;const c=b[q]*t;if(c<0||(!c&&!cap))o.push(s|q<<7);}
        if(v===K&&!cap){const h=t>0?0:112;if(s===h+4&&!this.att(s,-t)){if(this.c&(t>0?1:4)&&!b[h+5]&&!b[h+6]&&!this.att(h+5,-t))o.push(s|h+6<<7|2<<17);if(this.c&(t>0?2:8)&&!b[h+3]&&!b[h+2]&&!b[h+1]&&!this.att(h+3,-t))o.push(s|h+2<<7|2<<17);}}}
      else for(const d of v===B?DB:v===R?DR:DK){let q=s+d;while(!(q&136)){const c=b[q]*t;if(c>0)break;if(c<0){o.push(s|q<<7);break;}if(!cap)o.push(s|q<<7);q+=d;}}}
    return o;}
  put(s,v){const o=this.b[s];if(o){const i=(o+6)*128+s;this.z1^=Z1[i];this.z2^=Z2[i];}this.b[s]=v;if(v){const i=(v+6)*128+s;this.z1^=Z1[i];this.z2^=Z2[i];}}
  // jalan; false kalau raja sendiri jadi kena
  make(m){const f=m&127,q=m>>7&127,pr=m>>14&7,fl=m>>17&7,t=this.t,v=this.b[f],cs=fl===1?q-16*t:q,x=this.b[cs];
    this.h.push([m,x,cs,this.c,this.e,this.hf,this.z1,this.z2]);this.z1^=C1[this.c]^E1[this.e];this.z2^=C2[this.c]^E2[this.e];
    if(x)this.put(cs,0);this.put(f,0);this.put(q,pr?pr*t:v);if(v*t===K){this.k[t>0?0:1]=q;if(fl===2){const a=q>f?q+1:q-2,z=q>f?q-1:q+1;this.put(a,0);this.put(z,R*t);}}
    this.c&=CR[f]&CR[q];this.e=fl===4?f+16*t:128;this.hf=x||v*t===P?0:this.hf+1;if(t<0)this.fm++;this.t=-t;this.z1^=C1[this.c]^E1[this.e]^T1;this.z2^=C2[this.c]^E2[this.e]^T2;
    if(this.att(this.k[t>0?0:1],-t)){this.undo();return false;}return true;}
  undo(){const[m,x,cs,c,e,hf,z1,z2]=this.h.pop(),f=m&127,q=m>>7&127,pr=m>>14&7,fl=m>>17&7,t=-this.t,b=this.b;this.t=t;const v=pr?P*t:b[q];b[q]=0;b[f]=v;if(x)b[cs]=x;
    if(v*t===K){this.k[t>0?0:1]=f;if(fl===2){const a=q>f?q+1:q-2,z=q>f?q-1:q+1;b[z]=0;b[a]=R*t;}}this.c=c;this.e=e;this.hf=hf;this.z1=z1;this.z2=z2;if(t<0)this.fm--;return m;}
  nul(){this.h.push([0,0,0,this.c,this.e,this.hf,this.z1,this.z2]);this.z1^=E1[this.e]^E1[128]^T1;this.z2^=E2[this.e]^E2[128]^T2;this.e=128;this.t=-this.t;}
  unnul(){const h=this.h.pop();this.e=h[4];this.z1=h[6];this.z2=h[7];this.t=-this.t;}
  legal(){return this.gen().filter(m=>{if(!this.make(m))return false;this.undo();return true;});}
  // hitungan ulang posisi: petak en passant cuma dihitung kalau beneran bisa dimakan
  key(){let e='-';if(this.e<128&&this.legal().some(m=>mFlag(m)===1))e=this.e;return Array.prototype.join.call(this.b,'')+this.t+'|'+this.c+'|'+e;}
  thin(){const m=[];for(let s=0;s<128;s++)if(!(s&136)&&this.b[s]&&Math.abs(this.b[s])!==K)m.push([Math.abs(this.b[s]),((s>>4)+s)&1]);if(!m.length)return true;if(m.length===1)return m[0][0]===N||m[0][0]===B;return m.every(q=>q[0]===B&&q[1]===m[0][1]);}
  status(keys=[]){const l=this.legal();if(!l.length)return this.check()?'mat':'pat';if(this.thin())return'tipis';if(this.hf>=100)return'50';const k=this.key();if(keys.filter(x=>x===k).length>=3)return'3x';return this.check()?'skak':'';}
  eval(){const b=this.b;let mg=0,eg=0,ph=0,wb=0,bb=0;const pw=new Int8Array(10),pb=new Int8Array(10);
    for(let s=0;s<120;s++){if(s&136){s+=7;continue;}const v=b[s];if(!v)continue;const a=v>0?v:-v,x=s&7,r=s>>4,i=(v>0?7-r:r)*8+x,p=PST[a][i];
      if(a===K){if(v>0){mg+=p;eg+=PST[7][i];}else{mg-=p;eg-=PST[7][i];}continue;}
      let w=VAL[a]+p,z=w;if(a===P){(v>0?pw:pb)[x+1]++;const n=v>0?r:7-r;z+=n*n*2;}else{ph+=a===Q?4:a===R?2:1;if(a===B)v>0?wb++:bb++;}
      if(v>0){mg+=w;eg+=z;}else{mg-=w;eg-=z;}}
    if(wb>1){mg+=28;eg+=40;}if(bb>1){mg-=28;eg-=40;}
    for(let x=1;x<9;x++){if(pw[x]>1){mg-=12;eg-=18;}if(pb[x]>1){mg+=12;eg+=18;}if(pw[x]&&!pw[x-1]&&!pw[x+1]){mg-=11;eg-=12;}if(pb[x]&&!pb[x-1]&&!pb[x+1]){mg+=11;eg+=12;}}
    for(let s=0;s<120;s++){if(s&136){s+=7;continue;}if(b[s]===R){if(!pw[(s&7)+1])mg+=pb[(s&7)+1]?10:20;}else if(b[s]===-R){if(!pb[(s&7)+1])mg-=pw[(s&7)+1]?10:20;}}
    ph=Math.min(24,ph);let e=(mg*ph+eg*(24-ph))/24;
    if(ph<8&&Math.abs(e)>250){const w=e>0?0:1,k=this.k[1-w],o=this.k[w],cd=Math.max(Math.abs((k>>4)*2-7),Math.abs((k&7)*2-7)),d=Math.max(Math.abs((k>>4)-(o>>4)),Math.abs((k&7)-(o&7)));e+=(e>0?1:-1)*(cd*5+(7-d)*7);} // giring raja lawan ke pinggir
    return(e*this.t+8)|0;}
}
/* ---------- pencarian ---------- */
const TN=1<<16,tk=new Int32Array(TN),tk1=new Int32Array(TN),tv=new Int16Array(TN),td=new Int8Array(TN),tf=new Uint8Array(TN),tm=new Int32Array(TN);
const MATE=30000;let nodes=0,stop=0,out=false,kil=[],his=new Int32Array(128*128),path=[];
const ord=(g,ms,h,ply)=>{const b=g.b,k=kil[ply]||0,s=ms.map(m=>{if(m===h)return 1e9;const x=Math.abs(b[m>>7&127]),pr=m>>14&7;if(x)return 1e6+x*100-Math.abs(b[m&127]);if(pr)return 9e5+pr;if((m>>17&7)===1)return 1e6;if(m===k)return 8e5;return his[(m&127)*128+(m>>7&127)];});return ms.map((m,i)=>i).sort((i,j)=>s[j]-s[i]).map(i=>ms[i]);};
function qs(g,a,b,d){if((++nodes&511)===0&&performance.now()>stop)out=true;if(out)return 0;const e=g.eval();if(e>=b)return b;if(e>a)a=e;if(d<=0)return a;
  for(const m of ord(g,g.gen(true),0,99)){const x=Math.abs(g.b[m>>7&127]);if(!(m>>14&7)&&e+VAL[x]+200<a)continue;if(!g.make(m))continue;const v=-qs(g,-b,-a,d-1);g.undo();if(out)return 0;if(v>=b)return b;if(v>a)a=v;}return a;}
function ab(g,d,a,b,ply,nu){if((++nodes&511)===0&&performance.now()>stop)out=true;if(out)return 0;
  if(ply){if(g.hf>=100)return 0;for(let i=g.h.length-2,n=0;i>=0&&n<g.hf;i-=1,n++)if(g.h[i][6]===g.z1&&g.h[i][7]===g.z2)return 0;if(path.length&&path.includes(g.z1))return 0;}
  const ck=g.check();if(ck)d++;if(d<=0)return qs(g,a,b,8);
  const i=g.z1&TN-1;let hm=0;if(tk[i]===g.z2&&tk1[i]===g.z1){hm=tm[i];if(ply&&td[i]>=d){const v=tv[i],f=tf[i];if(f===0||(f===1&&v>=b)||(f===2&&v<=a))if(Math.abs(v)<MATE-200)return v;}}
  if(!ck&&nu&&d>=3&&ply&&g.eval()>=b){let big=0;for(let s=0;s<128;s++)if(!(s&136)&&g.b[s]*g.t>P&&g.b[s]*g.t<K)big++;if(big>1){g.nul();const v=-ab(g,d-3,-b,-b+1,ply+1,false);g.unnul();if(out)return 0;if(v>=b)return b;}}
  const a0=a;let best=-1e9,bm=0,n=0;
  for(const m of ord(g,g.gen(),hm,ply)){const quiet=!g.b[m>>7&127]&&!(m>>14&7);if(!g.make(m))continue;n++;let v;
    if(n===1)v=-ab(g,d-1,-b,-a,ply+1,true);else{const r=quiet&&n>4&&d>=3&&!ck?1:0;v=-ab(g,d-1-r,-a-1,-a,ply+1,true);if(v>a&&(r||v<b))v=-ab(g,d-1,-b,-a,ply+1,true);}
    g.undo();if(out)return 0;if(v>best){best=v;bm=m;}if(v>a)a=v;if(a>=b){if(quiet){kil[ply]=m;his[(m&127)*128+(m>>7&127)]+=d*d;}break;}}
  if(!n)return ck?-MATE+ply:0;tk[i]=g.z2;tk1[i]=g.z1;tv[i]=best;td[i]=d;tm[i]=bm;tf[i]=best>=b?1:best<=a0?2:0;return best;}
// level 0 ngantuk, 1 laper, 2 ngamuk
export function pikir(fen,{level=2,ms=900,past=[],rand=Math.random}={}){const g=new Catur(fen),L=g.legal();if(!L.length)return null;if(L.length===1)return{m:L[0],v:0,d:0};
  if(level<2){ // lihat dekat saja, lalu goyang nilainya biar bisa kalah
    stop=performance.now()+1500;out=false;const dep=level?2:1,mess=level?70:190;let bm=L[0],bv=-1e9;for(const m of L){g.make(m);kil=[];path=[];let v=-(dep>1?ab(g,dep-1,-1e6,1e6,1,false):qs(g,-1e6,1e6,level?4:1));g.undo();if(out)break;const dull=level===0&&rand()<.3;v+=(rand()+rand()-1)*mess;if(dull)v-=260*rand();if(v>bv){bv=v;bm=m;}}return{m:bm,v:bv,d:dep};}
  stop=performance.now()+ms;out=false;nodes=0;kil=[];his.fill(0);path=past.slice(-24);let bm=L[0],bv=0,bd=0,R0=L.slice();
  for(let d=1;d<=24;d++){let a=-1e6,cur=0,cv=-1e9;for(const m of R0){g.make(m);let v;if(cv===-1e9)v=-ab(g,d-1,-1e6,-a,1,true);else{v=-ab(g,d-1,-a-1,-a,1,true);if(v>a&&!out)v=-ab(g,d-1,-1e6,-a,1,true);}g.undo();if(out)break;if(v>cv){cv=v;cur=m;}if(v>a)a=v;}
    if(cur){if(!out||cur!==bm){bm=cur;bv=cv;}if(!out)bd=d;R0=[cur,...R0.filter(m=>m!==cur)];}if(out||Math.abs(bv)>MATE-200)break;}
  return{m:bm,v:bv,d:bd,n:nodes};}
export function perft(g,d){if(!d)return 1;let n=0;for(const m of g.gen())if(g.make(m)){n+=perft(g,d-1);g.undo();}return n;}
