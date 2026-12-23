import * as T from './three.module.min.js';
import{makeCatur}from'./catur.js';
import{SHOPS,drawAtlas,prop,drawWall,icon as foodIcon,screen}from'./toko.js';
const $=id=>document.getElementById(id),R=window.RIG,CFG=window.CONFIG;
const INK=0x1F1A17,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
const angd=(a,b)=>{let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d;};
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Kait statistik: kalau situsmu memasang Meta Pixel atau GA4, kejadian penting game ikut tercatat di sana.
function track(name,data){try{if(window.fbq)fbq('trackCustom',name,data);if(window.gtag)gtag('event',name,data);}catch(e){}}

/* ================= ISI 7 HARI ================= */
const yt=id=>'https://www.youtube.com/watch?v='+id;
const DAYS=[
 {dish:'Nasi Goreng',need:['nasimalam','telur','kecap'],time:100,moto:1,thief:0,sky:0,
  say:'Chef... nasi goreng dong. Gue udah nggak makan dari tadi. Sepuluh menit!',tip:'Ikuti jejak kuning di jalan. Ambil KERUPUK RAKSASA buat terbang!',
  q:'Nasi semalam lebih cocok buat nasi goreng.',a:true,why:'Nasi yang udah dingin lebih kering, jadi butirnya nggak gampang lembek.',ep:'Zgh6pNED1JY',epT:'Tonton: Rahasia Nasi Goreng'},
 {dish:'Onigiri',need:['nasi','nori','salmon'],time:90,moto:2,thief:1,sky:1,
  say:'Gue mau yang segitiga itu, Chef. Yang ada bajunya.',tip:'Awas kucing oren! Kalau kena, bahanmu dicolong. Lompat atau lari.',
  q:'Di Jepang, nancepin sumpit tegak di nasi itu biasa aja.',a:false,why:'Jangan! Sumpit tegak di nasi mirip persembahan di upacara pemakaman.',ep:'S2j5vrGlzq0',epT:'Tonton: 7 Hari ala Jepang'},
 {dish:'Bibimbap',need:['nasi','telur','kimchi','gochujang'],time:105,moto:3,thief:1,sky:2,high:1,
  say:'Yang diaduk-aduk merah itu, Chef! Yang di drama!',tip:'Ada bahan di atap. Injak trampolin merah, BOING, langsung sampai atap!',
  q:'Di Korea, mangkuk nasi diangkat waktu makan.',a:false,why:'Mangkuk nasinya tetap di meja. Makannya pakai sendok.',ep:'z0ZeoH2P1MA',epT:'Tonton: 7 Hari ala Korea'},
 {dish:'Nasi Kebuli',need:['beras','kaldu','kambing','rempah'],time:108,moto:4,thief:1,sky:3,high:1,run:1,
  say:'Laper banget, Chef. Gue jalan duluan ya, nyari wangi kambing!',tip:'Hari ini Kenyang nggak bisa diem. Kejar dia buat nganter makanan!',
  q:'Nasi kebuli dimasak pakai kaldu, bukan air biasa.',a:true,why:'Rahasianya di kaldu. Itu yang bikin nasinya gurih.',ep:'kVqPy0AgTEQ',epT:'Tonton: Rahasia Nasi Kebuli'},
 {dish:'Mapo Tahu Halal',need:['tahu','sapi','rempah','daunbawang'],time:105,moto:5,thief:2,sky:4,high:1,run:1,
  say:'Full merah, Chef! Bibir gue udah siap!',tip:'Cabai bikin Chef ngebut dan kebal. Tabrak aja motornya, biar terbang!',
  q:'Micin punya natrium lebih banyak dari garam dapur.',a:false,why:'Natrium di micin sekitar 12%, di garam dapur sekitar 39%.',ep:'YkJtVTNjNVo',epT:'Tonton: 1000 Hari China Halal'},
 {dish:'Taco Astronot',need:['tortilla','ayam','telur','selada'],time:105,moto:4,thief:1,sky:5,high:2,moon:1,trap:'roti',
  say:'Chef, badan gue ringan banget. Perut gue juga. KOSONG!',tip:'Gravitasi lagi libur: lompatanmu melayang. Jangan ambil ROTI, remahnya terbang ke mana-mana!',
  q:'Astronot jarang makan roti karena remahnya melayang.',a:true,why:'Remah bisa masuk ke alat dan mata. Makanya mereka pakai tortilla.',ep:'uL4qrmRR2H0',epT:'Tonton: 7 Hari ala Astronot'},
 {dish:'Rendang buat Ibu',need:['sapi','santan','lengkuas','serai','jeruk','bawang'],time:130,moto:5,thief:3,sky:6,high:2,boss:1,
  say:'Hari ini kamu masak buat Ibu, ya. Ibu nggak buru-buru kok. Ibu cuma lihat jam.',tip:'Antar ke Ibu. Awas Kenyang, hari ini dia yang nyolong bahan. "Nyicip dikit!"',
  q:'Banyak makan wortel bikin mata setajam elang.',a:false,why:'Itu cerita dari propaganda zaman perang. Wortel tetap sehat, tapi bukan alat zoom.',ep:'',epT:'Lihat semua episode'}];
const SKY=[ // atas, tengah, bawah, tint bangunan, tanah
 ['#4A7FD6','#FFB36B','#FFE08A','#FFF1DC','#FFE9CF'],['#5B4BB0','#FF8F6B','#FFD27A','#FFE0CC','#F4D2D0'],['#3A2C86','#E8638C','#FFB06B','#F2D0DC','#DDBFE0'],
 ['#7A3B2E','#F0803C','#FFD27A','#FFDDB8','#F2C79A'],['#2A1A62','#B0407E','#FF7E5C','#E6BBD4','#C9A6DA'],['#0C0B33','#2B2A78','#6A58C8','#B9B6F0','#A79EE6'],['#241046','#8A2A56','#FF6A3C','#F2BEBE','#CF9CB6']];

/* ================= RENDER DASAR ================= */
const canvas=$('c');let ren;
try{ren=new T.WebGLRenderer({canvas,antialias:devicePixelRatio<2,powerPreference:'high-performance'});}
catch(e){$('loadtxt').textContent='HP atau browser ini belum bisa menampilkan 3D. Coba buka di Chrome terbaru.';throw e;}
let pr=Math.min(devicePixelRatio||1,1.75);ren.setPixelRatio(pr);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.1,420);
scene.fog=new T.Fog(0xFF8F6B,45,150);
function size(){const w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?70:58;cam.updateProjectionMatrix();}
addEventListener('resize',size);size();

/* ---------- rakit bentuk: warna dipanggang ke vertex + garis tinta ---------- */
class Kit{
  constructor(){this.p=[];this.c=[];this.op=[];}
  add(geo,color,pos=[0,0,0],o={}){
    let g=geo.index?geo.toNonIndexed():geo.clone();
    const m=new T.Matrix4().compose(new T.Vector3(...pos),new T.Quaternion().setFromEuler(new T.Euler(...(o.r||[0,0,0]))),new T.Vector3(...(typeof o.s==='number'?[o.s,o.s,o.s]:o.s||[1,1,1])));
    g.applyMatrix4(m);if(o.flat)g.computeVertexNormals();
    const P=g.attributes.position,N=g.attributes.normal,col=new T.Color(color),lit=o.lit;
    for(let i=0;i<P.count;i++){const s=lit?1:clamp(.80+.22*N.getY(i)+.10*N.getZ(i)+.05*N.getX(i),.45,1.06);
      this.p.push(P.getX(i),P.getY(i),P.getZ(i));this.c.push(col.r*s,col.g*s,col.b*s);}
    const t=o.o===undefined?.03:o.o;
    if(t>0){const map=new Map(),key=i=>`${Math.round(P.getX(i)*500)},${Math.round(P.getY(i)*500)},${Math.round(P.getZ(i)*500)}`;
      for(let i=0;i<P.count;i++){const k=key(i);let v=map.get(k);if(!v)map.set(k,v=new T.Vector3());v.add(new T.Vector3(N.getX(i),N.getY(i),N.getZ(i)));}
      for(const v of map.values())v.normalize();
      for(let i=0;i<P.count;i++){const v=map.get(key(i));this.op.push(P.getX(i)+v.x*t,P.getY(i)+v.y*t,P.getZ(i)+v.z*t);}}
    return this;}
  geo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));return g;}
  ogeo(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.op,3));return g;}
  build(mat=vmat){const G=new T.Group();G.add(new T.Mesh(this.geo(),mat));if(this.op.length)G.add(new T.Mesh(this.ogeo(),omat));return G;}
}
const vmat=new T.MeshBasicMaterial({vertexColors:true}),wmat=new T.MeshBasicMaterial({vertexColors:true}),omat=new T.MeshBasicMaterial({color:INK,side:T.BackSide});
const garis=[];let LOD=1;
class Petak{constructor(z=36){this.z=z;this.m=new Map();}add(g,c,p=[0,0,0],o){const k=Math.floor((p[0]+72)/this.z)+','+Math.floor((p[2]+72)/this.z);let K=this.m.get(k);if(!K)this.m.set(k,K=new Kit());K.add(g,c,p,o);return this;}
  into(G,mat){for(const[k,K]of this.m){G.add(new T.Mesh(K.geo(),mat));if(K.op.length){const o=new T.Mesh(K.ogeo(),omat),[a,b]=k.split(',').map(Number);G.add(o);garis.push([o,(a+.5)*this.z-72,(b+.5)*this.z-72]);}}}}
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n=14)=>new T.CylinderGeometry(a,b,h,n),sph=(r,a=16,b=12)=>new T.SphereGeometry(r,a,b);
const lathe=(pts,n=24)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),n);
const tube=(pts,r,n=12)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n,r,8);
function cnv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;}

/* ================= KOTA ================= */
const P=26,HALF=2*P,LIM=HALF+4.2,colliders=[],spots=[],roofs=[],lights=[],glows=[],npcs=[];
const world=new T.Group();scene.add(world);
const rnd=rng(77);
const addBox=(x,z,w,d,top,kind='')=>colliders.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,top,kind});
const wires=[],BUL=['#FFE58A','#FF9A6B','#FFD43B','#FFF6D8'];
function string(x0,z0,x1,z1,h,n=9,sag=1.1){let pv=null;for(let k=0;k<=n;k++){const t=k/n,p=[lerp(x0,x1,t),h-Math.sin(t*Math.PI)*sag,lerp(z0,z1,t)];if(pv)wires.push(...pv,...p);pv=p;if(k&&k<n)lights.push([p[0],p[1]-.12,p[2],BUL[k%4],.8]);}}
// atlas depan toko
const C3={T,box,cyl:(a,b,h,n=14)=>cyl(a,b,h,n),sph,lathe,tube};
const atlas=cnv(3072,2304,drawAtlas);atlas.anisotropy=8;
const bmat=new T.MeshBasicMaterial({map:atlas,vertexColors:true}),bp=[],bu=[],bc=[],doors=[];
const dr=rng(4242); // acak khusus hiasan, supaya tata letak jalan tidak berubah
const roofKit=new Petak();
const sk=new Petak(); // semua benda diam
const AW=['#C8372D','#2F6F8F','#3E8E4E','#8E4A9E','#E8792B','#24407A'];
function walls(x,z,w,d,h,type,o={}){const hw=w/2,hd=d/2,e=.0012,A=[x-hw,z+hd],B=[x+hw,z+hd],C=[x+hw,z-hd],D=[x-hw,z-hd],L=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
  const quad=(p,q,y0,y1,cell,c)=>{const u0=cell%4/4+e,u1=(cell%4+1)/4-e,vt=1-Math.floor(cell/4)/6-e,vb=1-(Math.floor(cell/4)+1)/6+e;for(const[P0,y,u,v]of[[p,y0,u0,vb],[q,y0,u1,vb],[q,y1,u1,vt],[p,y0,u0,vb],[q,y1,u1,vt],[p,y1,u0,vt]]){bp.push(P0[0],y,P0[1]);bu.push(u,v);bc.push(c,c,c);}};
  const g0=o.back?0:h<4.5?h:3.3,fl=Math.max(h<4.5?0:1,Math.round((h-g0)/2.9));
  [[A,B,1,w],[B,C,.86,d],[C,D,.76,w],[D,A,.92,d]].forEach(([a,b,c,len])=>{const n=Math.max(1,Math.round(len/7.4));for(let k=0;k<n;k++){const p=L(a,b,k/n),q=L(a,b,(k+1)/n);if(g0)quad(p,q,0,g0,type,c);for(let f=0;f<fl;f++)quad(p,q,lerp(g0,h,f/fl),lerp(g0,h,(f+1)/fl),16+(type*3+f*5+(o.back?k:0))%8,c);}});}
function building(x,z,w,d,h,type,faces=[],ring=0){const low=h<4.5,hw=w/2,hd=d/2;walls(x,z,w,d,h,type);
  roofKit.add(box(w,.1,d),low?'#D98F72':['#6B5A86','#7A6A96','#5F6F96'][type%3],[x,h-.02,z],{o:.05});
  if(!low){const c=['#FFF1D0','#FFD9C2','#D9EEF0'][type%3];roofKit.add(box(w+.3,.45,.3),c,[x,h+.1,z+hd],{o:.05}).add(box(w+.3,.45,.3),c,[x,h+.1,z-hd],{o:.05}).add(box(.3,.45,d),c,[x+hw,h+.1,z],{o:.05}).add(box(.3,.45,d),c,[x-hw,h+.1,z],{o:.05});}
  const t1=!low&&rnd()<.6,ta=t1?(rnd()-.5)*3:0,tb=t1?(rnd()-.5)*3:0;
  // hiasan muka gedung
  const col=AW[(type*5+1)%6];
  for(const[nx,nz]of faces){const ry=Math.atan2(nx,nz),half=nx?hw:hd,q=(u,y,out)=>[x+nx*(half+out)+nz*u,y,z+nz*(half+out)-nx*u],r=[0,ry,0],add=(g,c,u,y,out,o={})=>roofKit.add(g,c,q(u,y,out),{r,o:.03,...o});
    for(let k=0;k<8;k++)add(box(.55,.07,.62).rotateX(.42),k%2?'#FFF6E0':col,-3.05+k*.55,2.36,.27,{o:.04}),add(box(.55,.2,.05),k%2?'#FFF6E0':col,-3.05+k*.55,2.16,.54,{o:.02});
    add(box(1.7,.1,.5),'#FFF6E0',2.22,2.52,.24,{o:.04});add(box(1.7,.12,.5),'#D9C3A0',2.22,.06,.25,{o:.04});
    for(const e of[-.86,.86]){add(sph(.13,8,6),'#FFF0B0',2.22+e,2.02,.17,{lit:1});const l=q(2.22+e,2.02,.24);lights.push([...l,'#FFE08A',1.1]);}
    {const g=q(2.22,0,1.1);glows.push([g[0],g[2],1.7,'#FFB84D']);const at=q(2.22,0,.86);doors.push({x:at[0],z:at[2],nx,nz,type,b:x.toFixed(0)+','+z.toFixed(0)});}
    if(!low){add(cyl(.05,.05,.8,6).rotateX(Math.PI/2),INK,3.25,4.5,.4,{o:.01});add(cyl(.52,.52,.14,16).rotateZ(Math.PI/2),SHOPS[type].s,3.25,4.1,.62,{o:.05});add(cyl(.38,.38,.17,16).rotateZ(Math.PI/2),'#FFD43B',3.25,4.1,.62,{o:.02,lit:1});
      const v=dr();
      if(v<.42){const y=h>7.5?3.3+(h-3.3)/2:3.42;add(box(3.4,.14,.85),'#FFF1D0',-1,y,.4,{o:.04});add(box(3.4,.07,.07),'#8B5A2B',-1,y+.8,.78);for(let k=0;k<9;k++)add(box(.06,.75,.06),'#fff',-2.6+k*.4,y+.42,.78,{o:.018});for(let k=0;k<3;k++)add(cyl(.17,.13,.26,7),'#C96A3F',-2.3+k*1.25,y+.2,.55,{o:.025}),add(sph(.26,7,5),k%2?'#6CC04A':'#3E8E4E',-2.3+k*1.25,y+.5,.55);if(dr()<.5)npcs.push([...((p)=>[p[0],p[2]])(q(-1.7,0,.42)),ry,dr(),Math.floor(dr()*12),y+.07]);}
      else if(v<.75){add(box(.85,.58,.36),'#EEF2F5',-1.7,h-1.1,.18);add(cyl(.2,.2,.05,12).rotateX(Math.PI/2),'#AEB9C2',-1.8,h-1.1,.38,{o:.02});add(box(2.2,.24,.3),'#A0522D',1.1,3.62,.2);for(let k=0;k<5;k++)add(sph(.2,6,5),['#3E8E4E','#6CC04A'][k%2],.25+k*.43,3.85,.22,{o:.025}),add(sph(.08,5,4),['#E0301E','#FFD43B','#E8638C'][k%3],.35+k*.4,4,.32,{o:.01});}
      else{const c=AW[Math.floor(dr()*6)];for(const u of[-2.7,0]){add(box(.85,2,.06),c,u,h-1.5,.14);add(box(.6,.6,.07),'#FFD43B',u,h-1.2,.15,{o:.01,lit:1});add(cyl(0,.42,.4,3).rotateZ(Math.PI),c,u,h-2.65,.14);}}}
  }
  // atap
  if(low){for(const a of[-1,1])for(const b of[-1,1]){roofKit.add(box(.95,.42,.95),'#A0522D',[x+a*(hw-.62),h+.2,z+b*(hd-.62)],{o:.04}).add(sph(.52,8,6),(a*b>0)?'#6CC04A':'#3E8E4E',[x+a*(hw-.62),h+.72,z+b*(hd-.62)],{o:.05}).add(sph(.13,6,5),['#E0301E','#FFD43B','#E8638C','#fff'][(a+1)+(b+1)/2|0],[x+a*(hw-.4),h+1.08,z+b*(hd-.5)],{o:.02});}
    roofKit.add(cyl(2.7,2.7,.05,24),'#FFE3A3',[x,h+.05,z],{o:.02}).add(cyl(2.1,2.1,.05,24),SHOPS[type].s,[x,h+.07,z],{o:0}).add(cyl(1.4,1.4,.05,24),'#FFE3A3',[x,h+.09,z],{o:0});
    for(const[a,b,c,e]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){roofKit.add(cyl(.05,.05,2,6),'#8B5A2B',[x+a*(hw-.3),h+1,z+b*(hd-.3)],{o:.02});string(x+a*(hw-.3),z+b*(hd-.3),x+c*(hw-.3),z+e*(hd-.3),h+2,6,.35);}}
  else{const v=dr();
    if(h>8.5||(ring&&v<.45)){const c=['#C0532F','#2F7A78','#A8433A','#3F5C94'][type%4];roofKit.add(cyl(.5,w*.66,1.7,4).rotateY(Math.PI/4),c,[x,h+1.05,z],{o:.07,flat:1}).add(cyl(w*.67,w*.69,.16,4).rotateY(Math.PI/4),'#FFF1D0',[x,h+.24,z],{o:.05,flat:1}).add(sph(.3,8,6),'#FFD43B',[x,h+2.1,z],{o:.04});}
    else if(v<.72){prop(C3,roofKit,type,x,h+.35,z,ring?1.5:1.32);roofKit.add(cyl(2.4,2.5,.34,16),'#FFF1D0',[x,h+.16,z],{o:.05});for(let k=0;k<12;k++){const a=k/12*TAU;lights.push([x+Math.cos(a)*2.45,h+.4,z+Math.sin(a)*2.45,'#FFD98A',1]);}}
    else{for(const[a,b]of[[-2.2,-2],[-2.2,2],[2.2,2]])roofKit.add(box(1.7,.45,1),'#A0522D',[x+a,h+.25,z+b],{o:.04}).add(sph(.6,8,6),'#4CA64F',[x+a-.35,h+.85,z+b],{o:.05}).add(sph(.45,8,6),'#8ED46F',[x+a+.4,h+.75,z+b],{o:.05});for(const a of[-1.3,1.3])for(const b of[-1.2,1.2])roofKit.add(box(.12,1.9,.12),'#8B5A2B',[x+a,h+1,z+b],{o:.03});for(let k=0;k<6;k++)roofKit.add(box(3,.1,.16),'#C98F45',[x,h+2,z-1.25+k*.5],{o:.025});}
    if(t1&&v>=.72)roofKit.add(cyl(.7,.7,1.2),'#F28C28',[x+2.2,h+.75,z-2.1],{o:.05}).add(cyl(.5,.7,.25),'#F28C28',[x+2.2,h+1.45,z-2.1],{o:.05});
    if(t1&&h<=8.5&&v<.72)roofKit.add(cyl(.5,.5,.9),'#F28C28',[x+Math.sign(ta||1)*2.8,h+.6,z+Math.sign(tb||1)*2.8],{o:.05});}
  addBox(x,z,w,d,h,low?'atap':'gedung');if(low)roofs.push([x,h,z]);}
const TARP=['#C8372D','#2F6F8F','#3E8E4E','#8E4A9E','#E8792B'];
function crate(x,z,h){sk.add(box(1.25,h,1.25),'#C98F45',[x,h/2,z],{o:.05}).add(box(1.32,.14,1.32),'#E0AC63',[x,h-.07,z],{o:.03}).add(box(1.32,.14,1.32),'#A06F3A',[x,.12,z],{o:.03});addBox(x,z,1.25,1.25,h,'peti');}
const pads=[];
function pad(x,z){sk.add(cyl(1.15,1.25,.3,20),'#2F6F8F',[x,.15,z],{o:.05}).add(cyl(1,1,.08,20),'#E0301E',[x,.33,z],{o:.03}).add(cyl(.62,.62,.1,18),'#fff',[x,.34,z],{o:.02}).add(cyl(.32,.32,.12,16),'#FFD43B',[x,.35,z],{o:.02});addBox(x,z,1.9,1.9,.36,'pantul');pads.push([x,z]);glows.push([x,z,3,'#FF7A5C']);lights.push([x,.7,z,'#FFD98A',1.4]);}
function stall(x,z,ry,ci){
  const c=TARP[ci%5],q=(px,py,pz)=>{const s=Math.sin(ry),k=Math.cos(ry);return[x+px*k+pz*s,py,z-px*s+pz*k];},r=[0,ry,0];
  sk.add(box(2.5,.95,1.2),'#FFE3A3',q(0,.62,0),{r,o:.05}).add(box(2.7,.12,1.4),'#8B5A2B',q(0,1.12,0),{r,o:.04}).add(box(2.3,.5,.06),c,q(0,.66,.63),{r,o:.03});
  for(const sx of[-1.2,1.2])for(const sz of[-.5,.5])sk.add(box(.09,1.5,.09),'#fff',q(sx,1.85,sz),{r,o:.03});
  for(let k=0;k<6;k++)sk.add(box(.52,.14,1.9),k%2?'#fff':c,q(-1.3+k*.52,2.6,0),{r,o:.05});
  for(let k=0;k<6;k++)sk.add(box(.52,.32,.06),k%2?'#fff':c,q(-1.3+k*.52,2.42,.95),{r,o:.03});
  for(const sx of[-.8,.8])sk.add(cyl(.27,.27,.14,12),'#333',q(sx,.16,.35),{r:[Math.PI/2,ry,0],o:.03});
  for(let k=0;k<4;k++)sk.add(sph(.17,8,6),['#C8372D','#4CA64F','#FFD43B','#fff'][(k+ci)%4],q(-.85+k*.55,1.3,.15),{o:.03});
  const l=q(0,2.05,.2);lights.push([...l,'#FFE08A',1.9]);glows.push([x,z,3.6,'#FFB84D']);
  addBox(x,z,Math.abs(Math.cos(ry))>.5?2.9:1.9,Math.abs(Math.cos(ry))>.5?1.9:2.9,2.67,'terpal');
}
// blok
const kind={'0,0':'dapur','-2,-1':'lapangan','1,-2':'rendah','-1,1':'rendah','-2,1':'rendah','1,0':'rendah'};
let til=0;
for(let bx=-2;bx<2;bx++)for(let bz=-2;bz<2;bz++){
  const cx=(bx+.5)*P,cz=(bz+.5)*P,k=kind[bx+','+bz];
  if(k==='dapur'||k==='lapangan')continue;
  for(const sx of[-1,1])for(const sz of[-1,1]){const low=k==='rendah'&&(sx*sz>0||sx>0),h=low?3.1:[5.4,7,8.4,10][Math.floor(rnd()*4)];building(cx+sx*3.75,cz+sz*3.75,7.2,7.2,h,(til++*5+3)%16,[[sx,0],[0,sz]]);}
  if(k==='rendah'){crate(cx+8.1,cz+3.6,1.05);crate(cx+8.1,cz+5,2.1);crate(cx-3.6,cz-8.1,1.05);crate(cx-5,cz-8.1,2.1);pad(cx+8.9,cz-.2);}
}
// pagar kota luar
for(let i=-3;i<3;i++)for(const s of[-1,1]){const c=(i+.5)*P/1.5;for(const o of[-1,1]){const h=6+rnd()*7;building(c+o*4.4,s*(HALF+9.6),8.5,8,h,(til++*5+2)%16,[[0,-s]],1);building(s*(HALF+9.6),c+o*4.4,8,8.5,h+1,(til++*5+2)%16,[[-s,0]],1);}
  // lapis belakang
  for(const o of[-1,1]){walls(c+o*4.4,s*(HALF+21),8.4,7,10+dr()*9,(i+9)%8,{back:1});walls(s*(HALF+21),c+o*4.4,7,8.4,10+dr()*9,(i+12)%8,{back:1});}}
for(const a of[-1,1])for(const b of[-1,1]){walls(a*83,b*58,8,14,12+dr()*6,3+a,{back:1});walls(a*58,b*83,14,8,12+dr()*6,6+b,{back:1});walls(a*80,b*76,11,11,10+dr()*9,5,{back:1});walls(a*70,b*87,11,8,10+dr()*7,9,{back:1});}
landmarks();
function landmarks(){
  // masjid di sudut barat daya
  {const x=-65,z=65;sk.add(box(15,6,15),'#FFF6E4',[x,3,z],{o:.07}).add(box(16,.6,16),'#2F9A8C',[x,6.2,z],{o:.05}).add(cyl(4.4,4.4,1.6,20),'#FFF1D0',[x,7.2,z],{o:.05}).add(lathe([[4.7,0],[5,1.2],[4.4,3.2],[2.6,5],[.5,6.2],[0,6.8]].map(q=>q).reverse(),24),'#2FB5A2',[x,8,z],{o:.09}).add(cyl(.12,.12,1.6,6),'#FFD43B',[x,15.4,z],{o:.03}).add(sph(.4,10,8),'#FFD43B',[x,16.2,z],{o:.04});
   for(const[a,b]of[[-7,-7],[7,-7],[7,7]]){sk.add(cyl(1,1.2,14,12),'#FFF6E4',[x+a,7,z+b],{o:.06}).add(cyl(1.6,1.6,.5,12),'#2F9A8C',[x+a,11,z+b],{o:.05}).add(cyl(.9,.9,2,12),'#FFF1D0',[x+a,14.6,z+b],{o:.05}).add(cyl(0,1.5,2.6,12),'#2FB5A2',[x+a,16.8,z+b],{o:.06});lights.push([x+a,11.6,z+b,'#8EF0C0',5]);}
   for(let k=-2;k<=2;k++){for(const f of[0,1]){const p=f?[x+7.55,2.2,z+k*2.7]:[x+k*2.7,2.2,z-7.55],r=[0,f?Math.PI/2:0,0];sk.add(box(1.5,2.6,.14),'#FFE08A',p,{r,o:.05,lit:1}).add(cyl(.75,.75,.15,14).rotateX(Math.PI/2),'#FFE08A',[p[0],3.5,p[2]],{r,o:.05,lit:1}).add(box(.1,3,.2),'#2F9A8C',p,{r,o:0});}}glows.push([x+9,z-9,9,'#FFD98A']);}
  // menara jam
  {const x=64,z=-64;sk.add(box(7,1.4,7),'#C96A3F',[x,.7,z],{o:.06}).add(box(5,13,5),'#F6D9A8',[x,7,z],{o:.07}).add(box(6,.6,6),'#C8372D',[x,8.6,z],{o:.05}).add(box(6.4,5.4,6.4),'#FFF1D0',[x,16,z],{o:.07}).add(box(7,.6,7),'#C8372D',[x,18.9,z],{o:.05}).add(cyl(.2,5.1,4,4).rotateY(Math.PI/4),'#2F6F8F',[x,21.2,z],{o:.08,flat:1}).add(sph(.5,10,8),'#FFD43B',[x,23.5,z],{o:.05});for(let y=3;y<13;y+=3.4)for(const e of[-1.2,1.2])sk.add(box(.9,1.6,.12),'#FFE58A',[x-2.52,y,z+e],{r:[0,Math.PI/2,0],o:.04,lit:1}).add(box(.9,1.6,.12),'#FFE58A',[x+e,y,z+2.52],{o:.04,lit:1});}
  // taman bermain: alas bianglala dan komidi putar
  for(const[x,z]of[[65,65],[-65,-65]]){sk.add(cyl(8,8.4,.4,28),'#E8638C',[x,.2,z],{o:.06}).add(cyl(7.2,7.2,.42,28),'#FFE3A3',[x,.22,z],{o:0});glows.push([x,z,14,'#FF9AC0']);for(let k=0;k<20;k++){const a=k/20*TAU;lights.push([x+Math.cos(a)*8,.7,z+Math.sin(a)*8,BUL[k%4],1.6]);}}
}
{const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(bp,3));bg.setAttribute('uv',new T.Float32BufferAttribute(bu,2));bg.setAttribute('color',new T.Float32BufferAttribute(bc,3));world.add(new T.Mesh(bg,bmat));}
// warung sepanjang jalan
let sc=0;
for(let i=-2;i<=2;i++)for(let j=-2;j<2;j++)for(const ax of[0,1]){
  const mid=(j+.5)*P,line=i*P,r=rnd();if(r<.14)continue;
  const side=rnd()<.5?-1:1,off=(rnd()-.5)*7,a=line+side*4.35,b=mid+off;
  const px0=ax?b:a,pz0=ax?a:b,ew=ax?3.8:1.2,ed=ax?1.2:3.8;
  if(!colliders.some(c=>(c.kind==='peti'||c.kind==='pantul')&&px0+ew>c.x0&&px0-ew<c.x1&&pz0+ed>c.z0&&pz0-ed<c.z1)){
    if(ax){stall(b,a,side>0?Math.PI:0,sc);if(sc%2===0)crate(b+2.35,a,1.05);}
    else{stall(a,b,side>0?-Math.PI/2:Math.PI/2,sc);if(sc%2===0)crate(a,b+2.35,1.05);}
    {const o=side*5.08;npcs.push(ax?[b,line+o,side>0?Math.PI:0,dr(),4]:[line+o,b,side>0?-Math.PI/2:Math.PI/2,dr(),4]);}
    for(let n=0;n<2;n++){const px=ax?b-1+n*1.6:line+side*2.55,pz=ax?line+side*2.55:b-1+n*1.6;npcs.push([px,pz,ax?(side>0?0:Math.PI):(side>0?Math.PI/2:-Math.PI/2),rnd()]);}
    sc++;}
}
// lampu gantung + bendera di atas jalan
const BUL_=['#FFE58A','#FF9A6B','#FFD43B','#FFF6D8'];
for(let i=-2;i<=2;i++)for(let j=-2;j<2;j++)for(let k=0;k<2;k++){const m=(j+.28+k*.44)*P,l=i*P;string(l-5.6,m,l+5.6,m+1.5,5.2);string(m,l-5.6,m+1.5,l+5.6,5.2);}
// tiang listrik
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x=i*P+4.9,z=j*P+4.9;sk.add(cyl(.12,.16,7.4,8),'#8D8595',[x,3.7,z],{o:.04}).add(box(2,.12,.12),'#6B5A86',[x,6.9,z],{o:.03});addBox(x,z,.4,.4,8,'tiang');
  sk.add(box(1,.1,.24),'#FFF6D8',[x-.6,6.2,z],{o:.03,lit:1});lights.push([x-.7,6.05,z,'#FFF1C0',3.2]);glows.push([x-1.4,z-1.4,5.5,'#FFD98A']);
  if(i<2)for(const o of[-.8,0,.8]){let pv=null;for(let k=0;k<=6;k++){const t=k/6,p=[x+t*P,6.95-Math.sin(t*Math.PI)*.9,z+o*.2];if(pv)wires.push(...pv,...p);pv=p;}}}
// DAPUR CHEF WAJAN (tengah)
const KX=P/2,KZ=P/2,KITCH=new T.Vector3(KX,0,KZ);
sk.add(cyl(6.2,6.4,.16,36),'#FFE9BE',[KX,.08,KZ],{o:.05}).add(cyl(2.5,2.8,.9,20),'#C96A3F',[KX,.5,KZ],{o:.06});
for(let i=0;i<10;i++){const a=i/10*TAU;sk.add(box(.9,.34,.3),i%2?'#E0835A':'#A9502B',[KX+Math.cos(a)*2.66,.45,KZ+Math.sin(a)*2.66],{r:[0,-a+Math.PI/2,0],o:.03});}
sk.add(lathe([[0,0],[1.1,.12],[1.9,.55],[2.35,1.1],[2.45,1.14],[2.3,1.02],[1.8,.55],[1,.22],[0,.16]],30),'#2B2B2B',[KX,1,KZ],{o:.06});
sk.add(tube([[2.3,1.05,0],[3,1.25,0],[3.7,1.7,0]],.17),'#2B2B2B',[KX,1,KZ],{o:.05}).add(tube([[-2.3,1.05,0],[-2.9,1.2,0],[-3.05,.75,0]],.17),'#2B2B2B',[KX,1,KZ],{o:.05});
addBox(KX,KZ,5,5,2,'wajan');
for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const x=KX+sx*6.6,z=KZ+sz*6.6;sk.add(cyl(.09,.12,5.4,8),'#C8372D',[x,2.7,z],{o:.05});addBox(x,z,.5,.5,5.4,'tiang');string(x,z,KX,KZ,5.4,10,.5);string(x,z,KX+(sx>0?-6.6:6.6),z,5.4,10,.7);string(x,z,x,KZ+(sz>0?-6.6:6.6),5.4,10,.7);}
glows.push([KX,KZ,10,'#FF9A3C']);
const signT=cnv(1024,256,(g,W,H)=>{g.fillStyle='#C8372D';g.strokeStyle='#1F1A17';g.lineWidth=18;g.beginPath();g.roundRect(12,12,W-24,H-24,60);g.fill();g.stroke();g.font='900 118px Inter,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=26;g.strokeText('CHEF WAJAN',W/2,H/2+6);g.fillStyle='#FFD43B';g.fillText('CHEF WAJAN',W/2,H/2+6);});
const signs=new T.Group();world.add(signs);
for(const s of[0,Math.PI]){const m=new T.Mesh(new T.PlaneGeometry(7.6,1.9),new T.MeshBasicMaterial({map:signT,transparent:true}));m.position.set(KX,5.7,KZ+(s?-6.7:6.7));m.rotation.y=s;signs.add(m);}
// lapangan: tikar, bangku, pohon
{const lx=-1.5*P,lz=-.5*P;sk.add(box(15,.14,15),'#7FBF6A',[lx,.05,lz],{o:.05});for(const[a,b,c]of[[-3,-2,'#C8372D'],[3,2.4,'#2F6F8F'],[-2.6,3.6,'#E8B12E']])sk.add(box(3.4,.06,2.4),c,[lx+a,.16,lz+b],{o:.04}).add(cyl(.7,.7,.12,18),'#fff',[lx+a,.24,lz+b],{o:.03}).add(sph(.42,12,8),'#FFF6E0',[lx+a,.32,lz+b],{o:.03,s:[1,.6,1]});
 for(const[a,b]of[[-6,-6],[6,-6],[6,6.2],[-6.2,6]]){sk.add(cyl(.22,.34,2.6,8),'#8B5A2B',[lx+a,1.3,lz+b],{o:.05}).add(sph(1.6,10,8),'#4CA64F',[lx+a,3.4,lz+b],{o:.07}).add(sph(1.1,10,8),'#6CC04A',[lx+a+.8,4.3,lz+b+.3],{o:.07});addBox(lx+a,lz+b,.8,.8,5,'pohon');}}
const MEJ=[-1.5*P+3.4,-.5*P-3.2];{const[x,z]=MEJ;sk.add(cyl(.16,.3,.86,10),'#8B5A2B',[x,.5,z],{o:.04}).add(box(1.9,.14,1.9),'#8B5A2B',[x,1,z],{o:.05});for(let i=0;i<8;i++)for(let j=0;j<8;j++)sk.add(box(.2,.04,.2),(i+j)%2?'#7A3B22':'#FFF1D0',[x-.7+i*.2,1.09,z-.7+j*.2],{o:0});for(let i=0;i<8;i++)for(const[j,c]of[[0,'#F29E38'],[1,'#F29E38'],[6,'#FFFDF5'],[7,'#FFFDF5']])if((i*3+j)%4)sk.add(cyl(.03,.075,.16+(j%7?0:.1),7),c,[x-.7+i*.2,1.2+(j%7?0:.05),z-.7+j*.2],{o:.014});for(const s of[-1,1])sk.add(cyl(.36,.3,.5,12),s<0?'#2F7FA3':'#C8372D',[x,.4,z+s*1.7],{o:.04});addBox(x,z,1.9,1.9,1.1,'meja');lights.push([x,3.6,z,'#FFE08A',2.6]);glows.push([x,z,4,'#FFD98A']);sk.add(cyl(.05,.05,3.4,6),'#8B5A2B',[x+1.6,1.8,z-.2],{o:.03}).add(cyl(.05,1.9,.7,8),'#C8372D',[x+.6,3.9,z],{o:.06,flat:1});}
// pot tanaman dekat tembok
for(let i=0;i<46;i++){const g=(Math.floor(rnd()*4)-1.5)*P,s=rnd()<.5?-1:1,a=g+(rnd()-.5)*12,l=(Math.floor(rnd()*5)-2)*P+s*5.35;const x=i%2?a:l,z=i%2?l:a;if(Math.hypot(x-KX,z-KZ)<9||Math.hypot(x+1.5*P,z+.5*P)<10)continue;sk.add(cyl(.26,.2,.4,8),['#C96A3F','#fff','#3E86A8'][i%3],[x,.2,z],{o:.03}).add(sph(.36,7,6),'#3E8E4E',[x,.64,z],{o:.04});}
// bangku, tong sampah, umbul-umbul, sepeda, lampion
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const c=AW[(i*3+j+9)%6],fx=i*P-4.6,fz=j*P-4.6;
  sk.add(cyl(.05,.07,4.6,6),'#8B5A2B',[fx,2.3,fz],{o:.03}).add(box(.75,2.6,.05),c,[fx+.4,3.1,fz],{o:.035}).add(box(.75,.4,.06),'#FFD43B',[fx+.4,3.6,fz],{o:0,lit:1}).add(box(.75,.16,.06),'#fff',[fx+.4,2.5,fz],{o:0}).add(sph(.12,6,5),'#FFD43B',[fx,4.7,fz],{o:.02});
  const bx=i*P+5.05,bz=j*P-5.05;if(i<2&&j>-2&&Math.hypot(bx-KX,bz-KZ)>10&&!colliders.some(c=>c.kind==='peti'&&Math.hypot((c.x0+c.x1)/2-bx,(c.z0+c.z1)/2-bz)<1.6)){sk.add(cyl(.26,.22,.7,9),['#3E8E4E','#2F6F8F','#E8792B'][(i+j+8)%3],[bx,.35,bz],{o:.04}).add(cyl(.29,.29,.09,9),'#fff',[bx,.72,bz],{o:.03});}}
for(let n=0;n<16;n++){const ax=n%2,l=(n%5-2)*P,sd=n%3?1:-1,m=((n*3)%4-1.5)*P+(n%2?4.9:-5.1),x=ax?m:l+sd*4.6,z=ax?l+sd*4.6:m;if(!colliders.every(c=>x<c.x0-1.3||x>c.x1+1.3||z<c.z0-1.3||z>c.z1+1.3))continue;const r=[0,ax?0:Math.PI/2,0],q=(u,y,v)=>ax?[x+u,y,z+v]:[x+v,y,z-u];
  if(n%4<2){sk.add(box(1.7,.1,.5),'#C98F45',q(0,.48,0),{r,o:.035}).add(box(1.7,.4,.08),'#C98F45',q(0,.82,sd*.22),{r,o:.035});for(const e of[-.7,.7])sk.add(box(.09,.46,.42),INK,q(e,.23,0),{r,o:.01});}
  else{for(const e of[-.48,.48])sk.add(new T.TorusGeometry(.33,.045,6,16),INK,q(e,.36,0),{r,o:0}).add(cyl(.05,.05,.1,6).rotateX(Math.PI/2),'#D8E0E6',q(e,.36,0),{r,o:0});sk.add(tube([[-.48,.36,0],[-.15,.85,0],[.35,.85,0],[.48,.36,0]],.045,8),AW[n%6],[x,0,z],{r,o:.02}).add(box(.3,.07,.14),INK,q(-.18,.95,0),{r,o:.01}).add(box(.07,.07,.55),INK,q(.38,1.02,0),{r,o:.01}).add(box(.34,.26,.34),'#C98F45',q(.62,.8,0),{r,o:.025});}}
wmat.vertexColors=true;sk.into(world,wmat);roofKit.into(world,wmat);
{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(wires,3));world.add(new T.LineSegments(g,new T.LineBasicMaterial({color:0x2A2036})));}
// tanah
const gt=cnv(2048,2048,(g)=>{g.scale(2,2);const S=1024,m=S/P,c=S/2,rr=rng(5);
  // trotoar: paving dua warna + pinggiran tegel batik
  g.fillStyle='#D0BBCF';g.fillRect(0,0,S,S);for(let y=0,n=0;y<S;y+=26,n++)for(let x=(n%2)*26-26;x<S;x+=52){g.fillStyle=['#C2A9C6','#C9B1CB','#BCA2C2'][(x+y*3>>3)%3];g.fillRect(x+1,y+1,24,24);}g.strokeStyle='rgba(90,60,110,.28)';g.lineWidth=1.5;for(let i=0;i<=S;i+=26){g.beginPath();g.moveTo(i,0);g.lineTo(i,S);g.moveTo(0,i);g.lineTo(S,i);g.stroke();}
  for(const s of[-1,1]){const o=c+s*4.05*m,w=.9*m;g.fillStyle='#E9C9A0';g.fillRect(o-w/2,0,w,S);g.fillRect(0,o-w/2,S,w);for(let k=0;k<S;k+=w){for(const f of[0,1]){const x=f?k+w/2:o,y=f?o:k+w/2;for(const[a,b]of[[0,-1],[0,1],[1,0],[-1,0]]){g.fillStyle='#B5533C';g.beginPath();g.ellipse(x+a*w*.22,y+b*w*.22,a?w*.2:w*.11,a?w*.11:w*.2,0,0,7);g.fill();}g.fillStyle='#FFF1D0';g.beginPath();g.arc(x,y,w*.07,0,7);g.fill();}}}
  // aspal
  g.fillStyle='#665785';g.fillRect(c-3.4*m,0,6.8*m,S);g.fillRect(0,c-3.4*m,S,6.8*m);for(let i=0;i<900;i++){g.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(30,14,60,.13)';const a=rr()*S,b=c+(rr()-.5)*6.6*m,q=1+rr()*2.5;g.fillRect(i%4<2?a:b,i%4<2?b:a,q,q);}
  g.globalAlpha=.16;for(let i=0;i<34;i++){g.fillStyle=i%2?'#fff':'#2A1A52';const a=rr()*S,b=c+(rr()-.5)*6*m;g.beginPath();g.ellipse(i%4<2?a:b,i%4<2?b:a,10+rr()*30,5+rr()*10,0,0,7);g.fill();}g.globalAlpha=1;
  g.fillStyle='#FFF1D0';for(const s of[-1,1]){const e=c+s*3.42*m-4;for(const[a,b]of[[0,c-3.4*m],[c+3.4*m,S]]){g.fillStyle='#FFF1D0';g.fillRect(e,a,8,b-a);g.fillRect(a,e,b-a,8);g.fillStyle='#1F1A17';for(let k=a;k<b;k+=30){g.fillRect(e,k,8,15);g.fillRect(k,e,15,8);}}}
  g.fillStyle='#FFF1D0';for(let k=0;k<6;k++){const o=c-3.1*m+k*1.08*m;for(const s of[-1,1]){g.fillRect(o,c+s*4.6*m-.65*m,.6*m,1.3*m);g.fillRect(c+s*4.6*m-.65*m,o,1.3*m,.6*m);}}
  g.fillStyle='#FFD43B';for(let k=0;k<4;k++){const o=c+6.4*m+k*1.8*m;for(const s of[1,-1]){const y=s>0?o:S-o-.9*m;g.fillRect(c-4,y,8,.9*m);g.fillRect(y,c-4,.9*m,8);}}
  for(const[a,b]of[[1.9,8.5],[-1.8,-10],[9,-1.7]]){const x=c+a*m,y=c+b*m;g.fillStyle='#4A3E66';g.strokeStyle='#1F1A17';g.lineWidth=4;g.beginPath();g.arc(x,y,.55*m,0,7);g.fill();g.stroke();g.lineWidth=2.5;g.strokeStyle='#8A7CAE';for(let k=-2;k<3;k++){g.beginPath();g.moveTo(x-.35*m,y+k*7);g.lineTo(x+.35*m,y+k*7);g.stroke();}}
  // lukisan di tengah perempatan
  for(let k=0;k<12;k++){g.fillStyle=k%2?'#FFD43B':'#E8638C';g.beginPath();g.moveTo(c,c);g.arc(c,c,2.1*m,k/12*TAU,(k+1)/12*TAU);g.fill();}g.lineWidth=5;g.strokeStyle='#1F1A17';g.beginPath();g.arc(c,c,2.1*m,0,7);g.stroke();g.fillStyle='#2F2F33';g.beginPath();g.arc(c,c+.1*m,1.15*m,0,Math.PI);g.fill();g.stroke();g.lineWidth=9;g.beginPath();g.moveTo(c+1.1*m,c+.1*m);g.lineTo(c+1.75*m,c-.4*m);g.stroke();g.fillStyle='#fff';for(const s of[-1,1]){g.beginPath();g.arc(c+s*.42*m,c+.42*m,.2*m,0,7);g.fill();}
});
gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(11,11);const gmat=new T.MeshBasicMaterial({map:gt});
{const m=new T.Mesh(new T.PlaneGeometry(P*11,P*11),gmat);m.rotation.x=-Math.PI/2;world.add(m);}
// kolam cahaya di tanah
const glowT=cnv(128,128,(g,S)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.3,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,S,S);});
const glowMat=new T.MeshBasicMaterial({map:glowT,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.34});
{const p=[],u=[],c=[];for(const[x,z,r,h]of glows){const k=new T.Color(h);for(const[a,b]of[[-1,1],[1,1],[1,-1],[-1,1],[1,-1],[-1,-1]]){p.push(x+a*r,.03,z+b*r);u.push((a+1)/2,(b+1)/2);c.push(k.r,k.g,k.b);}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));const m=new T.Mesh(g,glowMat);m.renderOrder=1;world.add(m);}
// titik lampu
const ptMat=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{h:{value:800}},vertexShader:'attribute float s;attribute vec3 k;varying vec3 c;uniform float h;void main(){c=k;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(s*h/-m.z,220.);}',fragmentShader:'varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(.34,.22,d)+.5*pow(max(0.,1.-d),2.2);gl_FragColor=vec4(c*a,a);}'});
{const p=[],s=[],k=[];for(const[x,y,z,h,w]of lights){p.push(x,y,z);s.push(w);const c=new T.Color(h).convertLinearToSRGB();k.push(c.r,c.g,c.b);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('s',new T.Float32BufferAttribute(s,1));g.setAttribute('k',new T.Float32BufferAttribute(k,3));world.add(new T.Points(g,ptMat));}
// langit, bukit, masjid, pohon kelapa
const skyU={a:{value:new T.Color()},b:{value:new T.Color()},c:{value:new T.Color()},st:{value:0}};
const sky=new T.Mesh(new T.SphereGeometry(380,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:skyU,vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 p;uniform vec3 a,b,c;uniform float st;float h(vec2 v){return fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453);}void main(){float y=p.y;vec3 o=mix(c,b,smoothstep(-.02,.16,y));o=mix(o,a,smoothstep(.12,.6,y));vec2 g=vec2(atan(p.z,p.x)*40.,p.y*60.);vec2 i=floor(g);float s=step(.965,h(i))*smoothstep(.35,.0,length(fract(g)-.5));o+=s*st*smoothstep(.1,.35,y);float d=distance(p,normalize(vec3(-.55,.30,-.78)));o=mix(o,vec3(1.,.95,.75),smoothstep(.088,.082,d));gl_FragColor=vec4(o,1.);\n#include <colorspace_fragment>\n}'}));
scene.add(sky);
const hillM=[];{const mk=(rad,base,amp,seed,col)=>{const p=[],r=rng(seed),n=90,H=[];for(let i=0;i<n;i++)H.push(base+amp*(.5+.5*Math.sin(i*.41+seed))*(.6+.4*r())+amp*.4*Math.max(0,Math.sin(i*.17+seed)));H.push(H[0]);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,A=[Math.cos(a)*rad,Math.sin(a)*rad],B=[Math.cos(b)*rad,Math.sin(b)*rad];p.push(A[0],-4,A[1],B[0],-4,B[1],B[0],H[i+1],B[1],A[0],-4,A[1],B[0],H[i+1],B[1],A[0],H[i],A[1]);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.MeshBasicMaterial({color:col,side:T.DoubleSide,fog:false});hillM.push(m);scene.add(new T.Mesh(g,m));
  const lp=[],ls=[],lk=[];for(let i=0;i<150;i++){const q=r()*n,a=q/n*TAU;lp.push(Math.cos(a)*(rad-2),1+r()*(H[Math.floor(q)]-3),Math.sin(a)*(rad-2));ls.push(2+r()*2.2);const c=[[1,.8,.4],[1,.55,.35],[.7,.85,1]][Math.floor(r()*3)];lk.push(...c);}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(lp,3));G.setAttribute('s',new T.Float32BufferAttribute(ls,1));G.setAttribute('k',new T.Float32BufferAttribute(lk,3));scene.add(new T.Points(G,ptMat));};
 mk(250,26,40,3,0x5A3E8E);mk(170,14,16,9,0x3A2866);}
const sil=new Kit();sil.add(cyl(9,9,14,20),'#33235C',[-40,7,-150],{o:0}).add(sph(9.4,20,14),'#33235C',[-40,15,-150],{o:0}).add(cyl(.3,.3,6),'#33235C',[-40,27,-150],{o:0});for(const s of[-1,1])sil.add(cyl(1.6,2,34,10),'#33235C',[-40+s*18,17,-150],{o:0}).add(cyl(.1,2.4,5,10),'#33235C',[-40+s*18,36,-150],{o:0});
scene.add(new T.Mesh(sil.geo(),new T.MeshBasicMaterial({color:0x33235C,fog:false})));
{const pk=new Kit(),r=rng(8);for(let i=0;i<14;i++){const a=i/14*TAU+.2,R0=78+r()*8,x=Math.cos(a)*R0,z=Math.sin(a)*R0,h=15+r()*7;pk.add(tube([[x,0,z],[x+1,h*.5,z],[x+2.4,h,z+.6]],.4,8),'#6B4A3A',[0,0,0],{o:0});for(let k=0;k<8;k++){const b=k/8*TAU;pk.add(tube([[0,0,0],[Math.cos(b)*2.4,1,Math.sin(b)*2.4],[Math.cos(b)*5,-1.5,Math.sin(b)*5]],.34,6),k%2?'#2F7A4A':'#3E8E4E',[x+2.4,h,z+.6],{o:0,s:[1,1,1]});}}scene.add(new T.Mesh(pk.geo(),wmat));}
// balon udara
const balon=[];{const PAL=[['#C8372D','#FFF1D0'],['#FFD43B','#2F6F8F'],['#8E4A9E','#FFB06B'],['#3E8E4E','#FFE58A'],['#E8638C','#fff']];for(let i=0;i<9;i++){const k=new Kit(),c=PAL[i%5];for(let w=0;w<10;w++)k.add(new T.LatheGeometry([[.5,-3.4],[1.5,-2.3],[2.7,-.4],[2.8,1],[2,2.4],[.7,3.1],[0,3.2]].map(q=>new T.Vector2(...q)),2,w/10*TAU,TAU/10),c[w%2],[0,0,0],{o:.09});
  k.add(box(1.1,.8,1.1),'#A06F3A',[0,-5.2,0],{o:.06});for(const x of[-.5,.5])for(const z of[-.5,.5])k.add(cyl(.03,.03,1.7,5),INK,[x,-4.1,z],{o:0});
  const g=k.build(),a=i/9*TAU+.3,R0=i%3===0?20:42+(i%4)*9;g.position.set(Math.cos(a)*R0,19+(i*7)%13,Math.sin(a)*R0);g.userData={y:g.position.y,p:i};scene.add(g);balon.push(g);}}
// warga: 12 karakter, kaki sendiri, bisa jalan
const SK=['#F0C39A','#D9A06B','#C98A5A'],LEGC=['#24407A','#7B3B63','#24282E','#E8638C','#24282E','#C8372D','#7A3B22','#24282E','#5A3E2A','#8E4A9E','#24282E','#C98F45'];
function orang(t){const k=new Kit(),s=SK[t%3],E=(g,c,p,o={})=>k.add(g,c,p,{o:.028,...o}),b=(c,w=1,len=0)=>E(lathe([[0,0],[.27*w,0],[.31*w,.12],[.24,.5],[.17,.7],[0,.74]],9),c,[0,.42-len,0],{s:[1,(.74+len)/.74,1]}),arm=(sd,c,to,end=s)=>{E(tube([[sd*.2,1.02,0],[sd*.34,.88,.05],to],.07,4),c,[0,0,0]);E(sph(.075,6,5),end,to,{o:.02});},hd=(y=1.36)=>{E(sph(.235,10,8),s,[0,y,0]);for(const e of[-.085,.085]){E(sph(.045,6,5),'#fff',[e,y+.03,.205],{o:.008,lit:1});E(sph(.024,5,4),INK,[e+.006,y+.03,.245],{o:0});E(sph(.038,5,4),'#F08A7A',[e*1.75,y-.05,.18],{o:0,s:[1,.6,.4]});}E(box(.1,.022,.02),'#7A2620',[0,y-.095,.222],{o:0});},hair=(c,y=1.4)=>E(sph(.25,9,6),c,[0,y,-.045],{s:[1.03,1,.95]}),hijab=(c)=>{E(sph(.275,10,8),c,[0,1.38,-.045],{s:[1,1.06,.95]});E(cyl(.2,.33,.34,10),c,[0,1.06,0]);};
  switch(t){
  case 0:b('#3E8E4E',1,.3);E(cyl(.29,.3,.36,9),'#7A3B22',[0,.34,0]);hd();E(cyl(.225,.235,.17,10),INK,[0,1.56,0],{o:.015});arm(-1,'#3E8E4E',[-.3,.72,.2]);arm(1,'#3E8E4E',[.3,.72,.2]);E(box(.16,.05,.03),INK,[0,1.29,.22],{o:0});break;
  case 1:hijab('#2F9A8C');b('#E8792B',1.05,.32);hd();arm(-1,'#E8792B',[-.38,.7,.1]);arm(1,'#E8792B',[.36,.8,.22]);E(cyl(.2,.15,.2,8),'#C98F45',[.38,.62,.24]);for(const e of[-.07,.08])E(sph(.1,6,5),e>0?'#6CC04A':'#E0301E',[.38+e,.76,.24],{o:.02});break;
  case 2:b('#5B4BB0');hair(INK);hd();E(cyl(.2,.24,.12,8),'#7A6AD0',[0,1.1,-.04]);arm(-1,'#5B4BB0',[-.12,.98,.33]);arm(1,'#5B4BB0',[.12,.98,.33]);E(box(.13,.22,.03),INK,[0,1.08,.36],{o:.01});E(box(.1,.17,.01),'#7FF0E0',[0,1.08,.38],{o:0,lit:1});E(sph(.09,6,5),'#C8372D',[-.25,1.38,0],{o:.02});E(sph(.09,6,5),'#C8372D',[.25,1.38,0],{o:.02});break;
  case 3:hijab('#E8638C');b('#FFF1D0',1.1,.32);hd();arm(-1,'#FFF1D0',[-.3,.75,.15]);arm(1,'#FFF1D0',[.2,1,.33]);E(cyl(.085,.065,.22,8),'#C98A5A',[.2,1.08,.36],{o:.018});E(cyl(.015,.015,.2,4),'#8E4A9E',[.22,1.25,.36],{o:.005});E(box(.2,.26,.12),'#8E4A9E',[-.32,.6,.1],{o:.02});break;
  case 4:b('#C8372D');E(box(.4,.5,.06),'#FFF6E0',[0,.68,.27],{r:[-.12,0,0],o:.02});hair(INK,1.38);hd();E(cyl(.25,.25,.1,10),'#FFF6E0',[0,1.52,0],{o:.02});arm(-1,'#C8372D',[-.42,1.15,.12]);arm(1,'#C8372D',[.32,.86,.28]);E(cyl(.02,.02,.5,5),'#8B5A2B',[.34,1,.32],{o:.01});E(sph(.09,6,5),'#D8E0E6',[.34,1.26,.32],{o:.02});E(cyl(.17,.19,.07,9),'#6CD4FF',[0,1.13,0],{o:.02});break;
  case 5:b('#fff');hair(INK);hd();E(cyl(.25,.255,.12,10),'#C8372D',[0,1.55,0],{o:.02});E(box(.28,.04,.2),'#C8372D',[0,1.5,.25],{o:.015});arm(-1,'#fff',[-.3,.76,.1]);arm(1,'#fff',[.36,1.24,.1]);E(cyl(.008,.008,1,4),INK,[.36,1.75,.1],{o:0});E(sph(.3,10,8),'#FFD43B',[.36,2.45,.1],{s:[1,1.15,1]});E(sph(.045,5,4),INK,[.28,2.5,.38],{o:0});E(sph(.045,5,4),INK,[.44,2.5,.38],{o:0});break;
  case 6:b('#8E4A9E',1,.32);hair('#D8D2DC');E(sph(.12,7,6),'#D8D2DC',[0,1.52,-.2]);hd();E(box(.12,.9,.05),'#E8B12E',[-.12,.86,.22],{r:[-.12,0,.2],o:.015});arm(-1,'#8E4A9E',[-.3,.72,.15]);arm(1,'#8E4A9E',[.32,1.08,.16]);E(cyl(.018,.018,1.2,4),'#8B5A2B',[.32,1.6,.16],{o:.008});E(cyl(.02,.62,.28,10),'#C8372D',[.32,2.25,.16],{flat:1});E(cyl(.02,.4,.2,10),'#FFF1D0',[.32,2.34,.16],{o:0,flat:1});break;
  case 7:b('#E8792B');E(sph(.27,10,8),'#24407A',[0,1.42,-.03]);hd(1.36);E(box(.34,.1,.06),'#24407A',[0,1.52,.2],{o:.015});E(box(.44,.05,.02),'#FFF6A0',[0,.8,.29],{o:0,lit:1});arm(-1,'#E8792B',[-.42,.72,.05]);arm(1,'#E8792B',[.3,.8,.25]);E(box(.34,.3,.3),'#fff',[.3,.68,.42],{o:.02});break;
  case 8:b('#B5533C',1.12);for(let q=0;q<8;q++)E(sph(.04,5,4),'#FFE08A',[Math.sin(q*.8-2.8)*.24,.6+q%4*.12,Math.cos(q*.8-2.8)*.25],{o:0});hair('#4A4450');hd();for(const e of[-.085,.085])E(new T.TorusGeometry(.065,.012,5,12),INK,[e,1.39,.25],{o:0});E(box(.17,.045,.03),'#4A4450',[0,1.295,.225],{o:0});arm(-1,'#B5533C',[-.3,.7,.1]);arm(1,'#B5533C',[.4,.95,.2]);break;
  case 9:b('#FFD43B',1.15);hair('#4A2A1A');for(const e of[-.27,.27]){E(sph(.12,7,6),'#4A2A1A',[e,1.42,-.05]);E(sph(.045,5,4),'#C8372D',[e*.85,1.44,-.02],{o:.01});}hd();arm(-1,'#FFD43B',[-.32,.76,.1]);arm(1,'#FFD43B',[.18,1.02,.32]);E(cyl(.075,.01,.2,7),'#D6944A',[.18,1.1,.36],{o:.015});E(sph(.1,7,6),'#FFC9D6',[.18,1.25,.36],{o:.018});break;
  case 10:b('#24282E');hair('#7A3B22');hd();E(cyl(.38,.38,.03,12),'#7A3B22',[0,1.56,0],{o:.02});E(cyl(.2,.23,.17,10),'#7A3B22',[0,1.64,0],{o:.02});arm(-1,'#24282E',[-.4,.98,.22]);arm(1,'#24282E',[.12,.74,.32]);E(sph(.22,9,7),'#D98A3A',[.12,.72,.27],{s:[1,1.1,.4]});E(box(.7,.07,.05),'#7A3B22',[-.28,.92,.3],{r:[0,0,-.42],o:.015});break;
  case 11:b('#6FA8DC');E(box(.4,.5,.24),'#3E8E4E',[0,.86,-.3]);hair('#E8B12E');hd();E(cyl(.42,.44,.04,12),'#FFF1D0',[0,1.54,0],{o:.02});E(cyl(.2,.24,.16,10),'#FFF1D0',[0,1.62,0],{o:.02});arm(-1,'#6FA8DC',[-.14,1.12,.33]);arm(1,'#6FA8DC',[.14,1.12,.33]);E(box(.3,.18,.12),INK,[0,1.16,.37],{o:.015});E(cyl(.065,.065,.1,9).rotateX(Math.PI/2),'#7FD8FF',[0,1.16,.46],{o:.012});break;}
  return k;}
const WAR=[];{ // [x,z,arah,fase,jenis,y,jalan]
  npcs.forEach((n,i)=>{if(n[4]===undefined)n[4]=i%12;});
  const L=npcs.map(n=>({x:n[0],z:n[1],ry:n[2],ph:n[3],t:n[4],y:n[5]||0}));
  for(let i=0;i<40;i++){const bx=(Math.floor(dr()*4)-1.5)*P,bz=(Math.floor(dr()*4)-1.5)*P;L.push({w:1,cx:bx,cz:bz,h:P/2-3-(i%2)*.5,u:dr()*4,sp:(.9+dr()*.7)*(i%2?1:-1),ph:dr(),t:(i*7+2)%12,x:0,z:0,y:0,ry:0});}
  const lx=-1.5*P,lz=-.5*P;for(const[a,b,t,ry]of[[-5.4,-1,10,1.5],[-3.4,-4.1,9,0],[-1.8,-3.4,5,-.6],[4.8,3.4,8,-1.6],[2.2,4.6,3,2.8],[5.2,-3.6,11,-2.2],[-4.8,4.6,0,1]])L.push({x:lx+a,z:lz+b,ry,ph:dr(),t,y:.12});
  for(const[a,b,t,ry]of[[-7.6,-3,11,1.2],[7.7,-2.4,9,-1.3],[-7.4,3.4,5,1.9],[7.6,3.8,1,-1.9]])L.push({x:KX+a,z:KZ+b,ry,ph:dr(),t,y:.02});
  for(let i=0;i<roofs.length;i+=2)L.push({x:roofs[i][0]-2,z:roofs[i][2]+2.1,ry:dr()*6,ph:dr(),t:(i*5+3)%12,y:roofs[i][1]+.06});
  for(let t=0;t<12;t++){const K=orang(t),N=L.filter(q=>q.t===t),a=new T.InstancedMesh(K.geo(),vmat,N.length),b=new T.InstancedMesh(K.ogeo(),omat,N.length);a.frustumCulled=b.frustumCulled=false;world.add(a,b);WAR.push({a,b,N,t});}
  WAR.all=L;const lk=new Kit().add(cyl(.085,.07,.42,6),'#fff',[0,-.21,0],{o:.025}).add(box(.15,.1,.26),'#fff',[0,-.42,.05],{o:.025});WAR.leg=new T.InstancedMesh(lk.geo(),vmat,L.length*2);WAR.lego=new T.InstancedMesh(lk.ogeo(),omat,L.length*2);WAR.leg.frustumCulled=WAR.lego.frustumCulled=false;for(let i=0;i<L.length*2;i++)WAR.leg.setColorAt(i,new T.Color('#fff'));world.add(WAR.leg,WAR.lego);WAR.lc=LEGC.map(c=>new T.Color(c));}
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_s=new T.Vector3(1,1,1);
const KID={5:.72,9:.74},_m2=new T.Matrix4(),_v2=new T.Vector3(),camF=new T.Vector3();
function moveNpc(t,dt=.016){let nl=0,no=0;cam.getWorldDirection(camF);const cp=cam.position,far=(S.mode==='title'?80:50)*LOD,olf=(S.mode==='title'?46:24)*LOD;for(const g of garis)g[0].visible=Math.hypot(g[1]-cp.x,g[2]-cp.z)<66*LOD;const me=S.mode==='run';
  for(const n of WAR){let c=0,cb=0;for(const p of n.N){
    if(p.w){if(!(p.say>0))p.u=(p.u+p.sp*dt/(p.h*2)+4)%4;const k=Math.floor(p.u),f=(p.u-k)*2-1,h=p.h;if(k===0){p.x=p.cx+f*h;p.z=p.cz-h;p.ry=Math.PI/2;}else if(k===1){p.x=p.cx+h;p.z=p.cz+f*h;p.ry=0;}else if(k===2){p.x=p.cx-f*h;p.z=p.cz+h;p.ry=-Math.PI/2;}else{p.x=p.cx-h;p.z=p.cz-f*h;p.ry=Math.PI;}if(p.sp<0)p.ry+=Math.PI;}
    const dx=p.x-cp.x,dz=p.z-cp.z,d=Math.hypot(dx,dz);if(d>far||(d>7&&dx*camF.x+dz*camF.z<0))continue;
    p.say=Math.max(0,(p.say||0)-dt);const px=pos.x-p.x,pz=pos.z-p.z,nr=me&&Math.hypot(px,pz)<4.2&&Math.abs(pos.y-p.y)<2.5,walk=p.w&&!(p.say>0);p.tr=lerp(p.tr||0,nr&&!walk?1:0,.12);
    const ry=p.ry+(p.tr>.01?angd(Math.atan2(px,pz),p.ry)*p.tr:0)+(walk?0:Math.sin(t+p.ph*9)*.18*(1-p.tr)),j=walk?Math.abs(Math.sin(t*5.5*Math.abs(p.sp)+p.ph*20))*.06:Math.abs(Math.sin(t*(nr?7:2.6)+p.ph*20))*(nr?.17:.05),sc=KID[n.t]||1;
    _e.set(walk?.05:0,ry,Math.sin(t*2.2+p.ph*11)*.03);_q.setFromEuler(_e);_v.set(p.x,p.y+j,p.z);_m.compose(_v,_q,_s.setScalar(sc));n.a.setMatrixAt(c++,_m);if(d<olf)n.b.setMatrixAt(cb++,_m);
    for(const e of[-1,1]){const sw=walk?Math.sin(t*5.5*Math.abs(p.sp)+p.ph*20)*.7*e:0;_e.set(sw,0,0);_q.setFromEuler(_e);_m2.compose(_v2.set(e*.12,.5-(j/sc)*.7,0),_q,_v.set(1,1,1));_m2.premultiply(_m);WAR.leg.setMatrixAt(nl,_m2);if(d<olf)WAR.lego.setMatrixAt(no++,_m2);WAR.leg.setColorAt(nl++,WAR.lc[n.t]);}}
    _s.setScalar(1);n.a.count=c;n.b.count=cb;n.a.instanceMatrix.needsUpdate=n.b.instanceMatrix.needsUpdate=true;}
  WAR.leg.count=nl;WAR.lego.count=no;WAR.leg.instanceMatrix.needsUpdate=WAR.lego.instanceMatrix.needsUpdate=WAR.leg.instanceColor.needsUpdate=true;}
// bianglala, komidi putar, jam
const roda=new T.Group(),gond=[],komidi=new T.Group();{const k=new Kit();for(const z of[-.9,.9]){k.add(new T.TorusGeometry(8,.16,6,40),'#E8638C',[0,0,z],{o:.05}).add(new T.TorusGeometry(4.6,.1,6,30),'#FFD43B',[0,0,z],{o:.03});for(let i=0;i<10;i++)k.add(box(8,.14,.14).translate(4,0,0),'#FFF1D0',[0,0,z],{r:[0,0,i/10*TAU],o:.03});}k.add(cyl(.7,.7,2.6,14).rotateX(Math.PI/2),'#C8372D',[0,0,0],{o:.05});roda.add(k.build());
  for(let i=0;i<10;i++){const c=AW[i%6],g=new Kit().add(cyl(1,.75,.9,10),c,[0,-1.5,0],{o:.05}).add(cyl(.1,1.15,.5,10),'#FFF1D0',[0,-.15,0],{o:.05}).add(cyl(.05,.05,1.2,5),INK,[-.8,-.7,0],{o:0}).add(cyl(.05,.05,1.2,5),INK,[.8,-.7,0],{o:0}).add(sph(.3,8,6),SK[i%3],[0,-.8,0],{o:.03}).build();roda.add(g);gond.push(g);}
  roda.position.set(65,10.4,65);roda.rotation.order='YZX';roda.rotation.y=Math.PI/4;scene.add(roda);const kk=new Kit();for(const a of[-1,1])for(const z of[-1.5,1.5])kk.add(tube([[a*4,0,z],[0,10.4,z]],.24,3),'#2F6F8F',[0,0,0],{o:.05});const st=kk.build();st.position.set(65,0,65);st.rotation.y=Math.PI/4;scene.add(st);
  const p=[],s=[],c=[];for(let i=0;i<40;i++){const a=i/40*TAU;p.push(Math.cos(a)*8,Math.sin(a)*8,1.1);s.push(1.9);const q=new T.Color(BUL[i%4]).convertLinearToSRGB();c.push(q.r,q.g,q.b);}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('s',new T.Float32BufferAttribute(s,1));G.setAttribute('k',new T.Float32BufferAttribute(c,3));roda.add(new T.Points(G,ptMat));
  const m=new Kit();for(let i=0;i<12;i++)m.add(new T.ConeGeometry(6.4,2.6,1,1,true,i/12*TAU,TAU/12),i%2?'#C8372D':'#FFF1D0',[0,6.6,0],{o:.08,flat:1});m.add(cyl(6.4,6.4,.6,24),'#FFD43B',[0,5.2,0],{o:.05}).add(cyl(1.2,1.4,5,14),'#8E4A9E',[0,2.6,0],{o:.05}).add(sph(.5,10,8),'#FFD43B',[0,8.1,0],{o:.05});
  for(let i=0;i<8;i++){const a=i/8*TAU,x=Math.cos(a)*4.6,z=Math.sin(a)*4.6,c=['#fff','#F08A2C','#7A3B22','#FFD43B'][i%4],y=1.6+(i%2)*.6,r=[0,-a,0],q=(u,v,w)=>[x+Math.sin(a)*u*-1+Math.cos(a)*w,y+v,z+Math.cos(a)*u+Math.sin(a)*w];m.add(cyl(.07,.07,5,6),'#E8B12E',[x,2.7,z],{o:.02}).add(sph(.6,10,8),c,q(0,0,0),{r,s:[.7,.9,1.2],o:.04}).add(sph(.36,9,7),c,q(.75,.7,0),{o:.04}).add(cyl(0,.12,.3,6).rotateX(Math.PI/2),'#E8792B',q(1.15,.68,0),{r,o:.02}).add(sph(.2,7,5),'#C8372D',q(.72,1.1,0),{o:.02,s:[.6,1,1]}).add(sph(.4,8,6),AW[i%6],q(-.7,.5,0),{o:.03,s:[.5,1.2,.8]});}
  komidi.add(m.build());komidi.position.set(-65,.4,-65);scene.add(komidi);}
const jamT=cnv(256,256,()=>{}),jamC=jamT.image;let jamM=-1;for(const[x,z,r]of[[60.75,-64,-Math.PI/2],[64,-60.75,0]]){const m=new T.Mesh(new T.CircleGeometry(2.3,32),new T.MeshBasicMaterial({map:jamT}));m.position.set(x,16,z);m.rotation.y=r;scene.add(m);}
function hidup(t){roda.rotation.z=t*.16;gond.forEach((g,i)=>{const a=i/10*TAU;g.position.set(Math.cos(a)*8,Math.sin(a)*8,0);g.rotation.z=-t*.16+Math.sin(t*1.3+i)*.08;});komidi.rotation.y=t*.35;
  const d=new Date(),mm=d.getHours()*60+d.getMinutes();if(mm!==jamM){jamM=mm;const g=jamC.getContext('2d');g.fillStyle='#FFFBEA';g.fillRect(0,0,256,256);g.strokeStyle='#1F1A17';g.lineWidth=16;g.beginPath();g.arc(128,128,118,0,7);g.stroke();g.lineCap='round';for(let i=0;i<12;i++){const a=i/12*TAU;g.lineWidth=i%3?5:11;g.beginPath();g.moveTo(128+Math.sin(a)*92,128-Math.cos(a)*92);g.lineTo(128+Math.sin(a)*104,128-Math.cos(a)*104);g.stroke();}const H=(a,l,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.sin(a)*l,128-Math.cos(a)*l);g.stroke();};H(mm/720*TAU,52,15,'#1F1A17');H(mm/60*TAU,82,10,'#C8372D');g.fillStyle='#1F1A17';g.beginPath();g.arc(128,128,10,0,7);g.fill();jamT.needsUpdate=true;}}
$('loadbar').style.width='55%';

/* ================= KARAKTER ================= */
const blobT=cnv(64,64,g=>{const r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(20,8,40,.6)');r.addColorStop(.6,'rgba(20,8,40,.4)');r.addColorStop(1,'rgba(20,8,40,0)');g.fillStyle=r;g.fillRect(0,0,64,64);});
const blob=r=>{const m=new T.Mesh(new T.PlaneGeometry(r*2,r*2),new T.MeshBasicMaterial({map:blobT,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=2;scene.add(m);return m;};
function makeWajan(){
  const g=new T.Group(),bodyG=new T.Group(),headG=new T.Group();g.add(bodyG);
  bodyG.add(new Kit().add(lathe([[0,0],[.33,0],[.4,.12],[.37,.42],[.27,.66],[0,.7]],20),'#FDFDFA',[0,.36,0],{o:.035}).add(cyl(.15,.17,.16,12),'#3A3A3A',[0,1.08,0],{o:.03}).add(cyl(.25,.3,.1,16),'#FDFDFA',[0,1,0],{o:.025}).build());
  const bt=new Kit();for(const y of[.52,.66,.8,.92])for(const x of[-.09,.12])bt.add(sph(.032,8,6),'#E8B12E',[x,y,.385-(y-.5)*.16],{o:.008});bt.add(box(.09,.07,.03),'#C8372D',[-.2,.86,.29],{r:[0,0,.6],o:.01}).add(box(.09,.07,.03),'#C8372D',[-.12,.86,.31],{r:[0,0,-.6],o:.01});bodyG.add(bt.build());
  const bk=new T.Mesh(new T.PlaneGeometry(.56,.3),new T.MeshBasicMaterial({transparent:true,map:cnv(256,136,g=>{g.font='900 62px Inter,system-ui,sans-serif';g.textAlign='center';g.fillStyle='#C8372D';g.fillText('CHEF',128,58);g.fillStyle='#1F1A17';g.fillText('WAJAN',128,118);})}));bk.position.set(0,.72,-.4);bk.rotation.set(.12,Math.PI,0);bodyG.add(bk);
  // kepala wajan
  const hk=new Kit().add(lathe([[0,-.44],[.26,-.4],[.48,-.24],[.6,0],[.62,.03],[.56,.02],[0,-.02]],28),'#2F2F33',[0,0,0],{o:.04}).add(new T.TorusGeometry(.6,.035,8,32),'#4A4A50',[0,.02,0],{r:[Math.PI/2,0,0],o:0})
   .add(tube([[-.55,0,0],[-.82,.06,0],[-.93,-.02,0],[-.95,-.17,0]],.066),'#2F2F33',[0,0,0],{o:.03}).add(tube([[.55,0,0],[.8,.05,0],[.98,.2,0],[1.1,.4,0]],.066),'#2F2F33',[0,0,0],{o:.03});
  for(const x of[-.19,.19])hk.add(sph(.145,14,12),'#fff',[x,-.13,.47],{o:.02,s:[1,.86,.6],lit:1}).add(sph(.045,8,8),INK,[x+.025,-.14,.565],{o:0});
  hk.add(tube([[-.12,-.29,.44],[0,-.335,.44],[.12,-.29,.44]],.016,8),'#fff',[0,0,0],{o:0,lit:1}).add(tube([[-.3,.0,.53],[-.2,.045,.57],[-.08,0,.59]],.015,6),'#fff',[0,0,0],{o:0,lit:1}).add(tube([[.08,0,.59],[.2,.045,.57],[.3,0,.53]],.015,6),'#fff',[0,0,0],{o:0,lit:1});
  headG.add(hk.build());
  const tq=new T.Group(),tg=lathe([[0,0],[.33,0],[.33,.2],[.34,.24],[.37,.6],[.42,.88],[.4,1.02],[.24,1.12],[0,1.1]],40),tp=tg.attributes.position;
  for(let i=0;i<tp.count;i++){const y=tp.getY(i);if(y>.23){const a=Math.atan2(tp.getZ(i),tp.getX(i)),f=1+.075*Math.cos(a*10)*clamp((y-.22)*3);tp.setX(i,tp.getX(i)*f);tp.setZ(i,tp.getZ(i)*f);if(y>.95)tp.setY(i,y+.05*Math.sin(a*3));}}tg.computeVertexNormals();
  tq.add(new Kit().add(tg,'#fff',[0,.02,0],{o:.035}).add(cyl(.345,.345,.1,28),'#C8372D',[0,.13,0],{o:.018}).add(cyl(.085,.085,.05,16),'#E8B12E',[0,.13,.345],{r:[Math.PI/2,0,0],o:.018}).add(box(.06,.06,.03),'#C8372D',[0,.13,.375],{r:[0,0,Math.PI/4],o:0}).build());headG.add(tq);
  headG.position.y=1.5;g.add(headG);
  const limb=(col,len,r,end,ec,shoe)=>{const p=new T.Group(),k=new Kit().add(cyl(r,r,len,10),col,[0,-len/2,0],{o:.03});if(shoe)k.add(box(.2,.12,.34),ec,[0,-len,.06],{o:.02});else k.add(sph(end,12,10),ec,[0,-len,0],{o:.03});p.add(k.build());return p;};
  const LL=limb('#24282E',.34,.1,0,INK,1),RL=limb('#24282E',.34,.1,0,INK,1),LA=limb('#FDFDFA',.4,.075,.105,'#fff'),RA=limb('#FDFDFA',.4,.075,.105,'#fff');
  LL.position.set(-.16,.42,0);RL.position.set(.16,.42,0);LA.position.set(-.31,.94,0);RA.position.set(.31,.94,0);g.add(LL,RL,LA,RA);
  // nampan
  const tray=new T.Group();tray.add(new Kit().add(cyl(.4,.34,.07,20),'#D8E0E6',[0,0,0],{o:.03}).build());tray.position.set(-.78,1.16,.12);g.add(tray);
  scene.add(g);return{g,bodyG,headG,tq,LL,RL,LA,RA,tray,sh:blob(.62)};}
function makeKenyang(){
  const g=new T.Group(),b=new T.Group();g.add(b);
  const k=new Kit().add(sph(.62,22,18),'#F29E38',[0,0,0],{o:.04,s:[1,1.06,1]});
  const sg=new T.SphereGeometry(.68,30,10,0,TAU,1.72,.62);k.add(sg,'#2F7FA3',[0,0,0],{o:.03,s:[1,1.06,1],r:[.1,0,.12]});for(const th of[1.86,2.14])k.add(new T.TorusGeometry(.685*Math.sin(th),.024,6,36).rotateX(Math.PI/2).translate(0,.685*1.06*Math.cos(th),0),'#E8B12E',[0,0,0],{r:[.1,0,.12],o:0});
  for(const x of[-.2,.18])k.add(sph(.13,12,10),'#fff',[x,.24,.51],{o:.02,s:[1,1,.6],lit:1}).add(sph(.042,8,8),INK,[x+.03,.25,.595],{o:0});
  k.add(sph(.23,14,12),'#7A2620',[0,-.12,.545],{o:.02,s:[1,.85,.4]}).add(sph(.12,10,8),'#E8707A',[0,-.21,.6],{o:0,s:[1,.6,.4]});b.add(k.build());
  const sp=new T.Group();sp.add(new Kit().add(cyl(.03,.03,.6,8),'#C9CFD4',[0,.3,0],{o:.02}).add(sph(.13,12,10),'#E3E8EC',[0,.68,0],{o:.02,s:[1,1.25,.4]}).add(sph(.1,10,8),'#F29E38',[0,0,0],{o:.025}).build());sp.position.set(.68,-.05,.15);b.add(sp);
  b.position.y=.86;const F=[];for(const x of[-.22,.22]){const f=new T.Group();f.add(new Kit().add(cyl(.07,.07,.24,8),'#E08A28',[0,-.1,0],{o:.02}).add(box(.2,.1,.32),INK,[0,-.24,.05],{o:.02}).build());f.position.set(x,.3,0);g.add(f);F.push(f);}
  scene.add(g);return{g,b,sp,F,sh:blob(.75)};}
function makeIbu(){
  const g=new T.Group(),k=new Kit().add(lathe([[0,0],[.52,0],[.5,.2],[.36,.9],[.24,1.2],[0,1.25]],20),'#7B3B63',[0,0,0],{o:.04}).add(lathe([[0,0],[.42,.0],[.4,.2],[.28,.55],[0,.62]],20),'#E7A3B5',[0,.86,0],{o:.035}).add(sph(.34,18,14),'#E7A3B5',[0,1.62,0],{o:.035,s:[1,1.12,1]}).add(sph(.27,16,14),'#FFF5EC',[0,1.62,.13],{o:.015,s:[1,1.1,.9]});
  for(const x of[-.1,.1])k.add(sph(.032,8,6),INK,[x,1.66,.375],{o:0}).add(sph(.05,8,6),'#F7B8B0',[x*1.6,1.56,.345],{o:0,s:[1,.7,.4]});k.add(tube([[-.08,1.53,.375],[0,1.5,.385],[.08,1.53,.375]],.014,6),INK,[0,0,0],{o:0});
  k.add(cyl(.03,.03,.8,8),'#8B5A2B',[.55,1.3,.2],{o:.02}).add(cyl(.2,.2,.06,16),'#E3C48A',[.55,1.8,.2],{r:[Math.PI/2,0,0],o:.025}).add(tube([[.3,1.2,0],[.5,1,.1],[.55,1.1,.2]],.09),'#7B3B63',[0,0,0],{o:.03});g.add(k.build());scene.add(g);return{g,sh:blob(.7)};}
function makeCat(){const g=new T.Group(),O='#F08A2C',D='#C4601A';const k=new Kit().add(sph(.3,14,10),O,[0,.36,0],{o:.03,s:[.8,.8,1.35]}).add(sph(.24,14,12),O,[0,.58,.42],{o:.03}).add(cyl(0,.1,.18,6),O,[-.13,.81,.42],{o:.02}).add(cyl(0,.1,.18,6),O,[.13,.81,.42],{o:.02}).add(tube([[0,.4,-.38],[0,.6,-.62],[0,.95,-.56]],.055),O,[0,0,0],{o:.025});
  for(const z of[-.2,0,.2])k.add(new T.TorusGeometry(.235,.03,6,16,Math.PI),D,[0,.375,z],{o:0,s:[1,1.02,1]});for(const x of[-.09,.09])k.add(sph(.05,8,6),'#fff',[x,.62,.62],{o:.01,lit:1}).add(sph(.025,6,6),INK,[x,.62,.665],{o:0}).add(box(.12,.03,.03),INK,[x,.7,.62],{r:[0,0,x>0?.45:-.45],o:0});k.add(sph(.03,6,5),'#C8372D',[0,.55,.66],{o:0});g.add(k.build());
  const L=[];for(const[x,z]of[[-.14,.24],[.14,.24],[-.14,-.24],[.14,-.24]]){const f=new T.Group();f.add(new Kit().add(cyl(.055,.055,.24,7),O,[0,-.1,0],{o:.02}).build());f.position.set(x,.24,z);g.add(f);L.push(f);}scene.add(g);return{g,L,sh:blob(.5)};}
function makeMoto(i){const c=['#C8372D','#2F6F8F','#3E8E4E'][i%3],g=new T.Group(),k=new Kit().add(box(.34,.4,.9),c,[0,.7,-.1],{o:.04}).add(box(.3,.12,.8),INK,[0,.96,-.28],{o:.03}).add(box(.4,.62,.16),c,[0,.72,.5],{r:[-.2,0,0],o:.04}).add(box(.32,.1,.5),'#8D8595',[0,.42,.22],{o:.03}).add(cyl(.03,.03,.8,6),INK,[0,1.2,.52],{r:[0,0,Math.PI/2],o:.01}).add(box(.62,.56,.56),'#3E8E4E',[0,1.32,-.72],{o:.04});
  for(const z of[-.6,.68])k.add(cyl(.32,.32,.16,16),'#2B2B2B',[0,.32,z],{r:[0,0,Math.PI/2],o:.03}).add(cyl(.14,.14,.18,10),'#D8E0E6',[0,.32,z],{r:[0,0,Math.PI/2],o:0});
  k.add(lathe([[0,0],[.24,0],[.28,.4],[.18,.66],[0,.7]],12),'#24407A',[0,1,-.2],{o:.035}).add(sph(.26,14,12),'#FFD43B',[0,1.86,-.16],{o:.035}).add(sph(.2,12,10),'#24282E',[0,1.84,-.03],{o:0}).add(tube([[-.24,1.5,-.15],[-.36,1.28,.2],[-.34,1.22,.48]],.07),'#24407A',[0,0,0],{o:.025}).add(tube([[.24,1.5,-.15],[.36,1.28,.2],[.34,1.22,.48]],.07),'#24407A',[0,0,0],{o:.025}).add(sph(.1,10,8),'#FFF6D8',[0,.94,.62],{o:.02,lit:1});
  g.add(k.build());const gl=new T.Mesh(new T.PlaneGeometry(3.4,6),new T.MeshBasicMaterial({map:glowT,color:0xFFE9A0,transparent:true,opacity:.42,blending:T.AdditiveBlending,depthWrite:false}));gl.rotation.x=-Math.PI/2;gl.position.set(0,.05,3);g.add(gl);scene.add(g);return{g,sh:blob(.8)};}
const pl=makeWajan(),ky=makeKenyang(),ib=makeIbu();
const bigK=ky.b.clone();bigK.scale.setScalar(6.4);bigK.position.set(-13,23,13);scene.add(bigK); // balon Kenyang raksasa di atas kota
scene.add(new T.Mesh(new Kit().add(cyl(.05,.05,19,5),INK,[-13,9.5,13],{o:0}).geo(),wmat));
// kerupuk raksasa buat terbang
const gli=new Kit().add(cyl(1.7,1.7,.16,9),'#FFE9B0',[0,0,0],{o:.06});for(const[a,b]of[[.6,.3],[-.7,.5],[.1,-.8],[-.4,-.4],[.9,-.5],[0,.95]])gli.add(cyl(.2,.2,.2,8),'#E0B25A',[a,0,b],{o:0});const glide=gli.build();glide.scale.setScalar(.0001);scene.add(glide);
/* ---------- kostum ---------- */
const HATS=[{n:'Toque Chef',s:0},{n:'Caping Sawah',s:3},{n:'Toque Batik',s:7},{n:'Helm Astronot',s:11},{n:'Toque Emas',s:16},{n:'Mahkota Cabai',s:21},{n:'Topi Penjelajah',f:()=>bit(save.toko)>=16,q:'16 stiker'},{n:'Telinga Oren',f:()=>bit(save.kcg)>=8,q:'8 kucing'},{n:'Mahkota Raja',f:()=>save.menang>0,q:'Menang catur'}],bit=n=>{let c=0;for(n=n|0;n;n&=n-1)c++;return c;},buka=h=>h.f?h.f():allStars()>=h.s,hatG=[pl.tq];
{const mk=()=>{const g=new T.Group();g.visible=false;pl.headG.add(g);hatG.push(g);return g;};
 mk().add(new Kit().add(lathe([[0,.2],[.94,-.06],[.98,-.02],[.5,.3],[0,.62]],22),'#E3BE72',[0,.08,0],{o:.035}).add(new T.TorusGeometry(.5,.02,6,24),'#A06F3A',[0,.38,0],{r:[Math.PI/2,0,0],o:0}).add(new T.TorusGeometry(.77,.02,6,24),'#A06F3A',[0,.2,0],{r:[Math.PI/2,0,0],o:0}).build());
 const tall=(c,b,extra)=>{const k=new Kit().add(lathe([[0,0],[.33,0],[.33,.2],[.36,.6],[.43,.9],[.4,1.05],[0,1.12]],24),c,[0,.02,0],{o:.035}).add(cyl(.345,.345,.11,24),b,[0,.13,0],{o:.018});extra(k);mk().add(k.build());};
 tall('#7A4E2A','#E8B12E',k=>{for(let y=0;y<3;y++)for(let i=0;i<8;i++){const a=i/8*TAU+y*.4;k.add(sph(.05,7,6),y%2?'#F6E7C1':'#E8B12E',[Math.cos(a)*(.36+y*.03),.36+y*.24,Math.sin(a)*(.36+y*.03)],{o:.01});}});
 {const g=mk();g.add(new T.Mesh(sph(.86,24,18),new T.MeshBasicMaterial({color:0xBFE8FF,transparent:true,opacity:.15,depthWrite:false})));g.children[0].position.y=-.06;g.add(new Kit().add(new T.TorusGeometry(.72,.09,8,28),'#fff',[0,-.5,0],{r:[Math.PI/2,0,0],o:.03}).add(cyl(.02,.02,.5,6),'#fff',[.5,.75,0],{o:.02}).add(sph(.09,10,8),'#C8372D',[.5,1.02,0],{o:.02}).add(lathe([[0,0],[.2,0],[.2,.18],[.24,.4],[0,.5]],14),'#fff',[0,.04,0],{o:.03}).build());}
 tall('#F5C22E','#C8372D',k=>{for(let i=0;i<5;i++){const a=i/5*TAU;k.add(sph(.07,8,6),'#fff',[Math.cos(a)*.37,.13,Math.sin(a)*.37],{o:.015});}});
 {const k=new Kit().add(cyl(.42,.4,.2,24),'#E8B12E',[0,.12,0],{o:.03});for(let i=0;i<9;i++){const a=i/9*TAU;k.add(cyl(0,.1,.6,8),i%2?'#FF6A2A':'#E0301E',[Math.cos(a)*.38,.5,Math.sin(a)*.38],{r:[Math.sin(a)*.25,0,-Math.cos(a)*.25],o:.025}).add(sph(.045,6,5),'#3E8E4E',[Math.cos(a)*.38,.2,Math.sin(a)*.38],{o:.01});}mk().add(k.build());}}
{const mk=()=>{const g=new T.Group();g.visible=false;pl.headG.add(g);hatG.push(g);return g;};
 mk().add(new Kit().add(cyl(.95,.98,.06,22),'#C9A66B',[0,.1,0],{o:.03}).add(lathe([[.44,0],[.46,.12],[.4,.42],[.2,.52],[0,.46]].reverse(),20),'#C9A66B',[0,.1,0],{o:.03}).add(cyl(.47,.47,.12,20),'#7A3B22',[0,.2,0],{o:.015}).add(sph(.09,8,6),'#FFD43B',[0,.22,.46],{o:.015}).build());
 {const k=new Kit().add(new T.TorusGeometry(.5,.05,6,20,Math.PI),'#F08A2C',[0,.02,0],{o:.02});for(const e of[-.32,.32])k.add(cyl(0,.2,.4,4),'#F08A2C',[e,.52,0],{o:.03}).add(cyl(0,.11,.26,4),'#FFC9D6',[e,.48,.1],{o:0});mk().add(k.build());}
 {const k=new Kit().add(cyl(.46,.4,.3,20),'#FFD43B',[0,.17,0],{o:.03}).add(cyl(.42,.42,.08,20),'#C8372D',[0,.06,0],{o:.02});for(let i=0;i<8;i++){const a=i/8*TAU;k.add(cyl(0,.12,.3,6),'#FFD43B',[Math.cos(a)*.42,.45,Math.sin(a)*.42],{o:.025}).add(sph(.07,7,5),['#C8372D','#3E86A8'][i%2],[Math.cos(a)*.42,.62,Math.sin(a)*.42],{o:.015}).add(sph(.05,6,5),'#fff',[Math.cos(a)*.44,.18,Math.sin(a)*.44],{o:.01});}k.add(box(.08,.3,.08),'#E8B12E',[0,.62,0],{o:.02}).add(box(.22,.08,.08),'#E8B12E',[0,.68,0],{o:.02});mk().add(k.build());}}
let hat=0;const setHat=i=>{hat=i;hatG.forEach((g,k)=>g.visible=k===i);};

/* ---------- gambar bahan jadi tekstur ---------- */
const texIng={};
async function ingTex(id){const s=R.icon(id).replace('<svg ','<svg width="192" height="192" '),im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);await im.decode().catch(()=>{});texIng[id]=cnv(192,192,g=>{try{g.drawImage(im,0,0,192,192);}catch(e){}});}
const spr=(id,s)=>{const m=new T.Sprite(new T.SpriteMaterial({map:texIng[id],transparent:true,alphaTest:.05}));m.scale.setScalar(s);return m;};
const beamT=cnv(8,128,(g,w,h)=>{const r=g.createLinearGradient(0,0,0,h);r.addColorStop(0,'rgba(255,212,59,0)');r.addColorStop(1,'rgba(255,212,59,.75)');g.fillStyle=r;g.fillRect(0,0,w,h);});
const beamG=new T.CylinderGeometry(.75,.75,9,20,1,true),beamM=new T.MeshBasicMaterial({map:beamT,transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending}),beamR=beamM.clone();beamR.color.set('#FF5040');const beamB=beamM.clone();beamB.color.set('#7FD8FF');
const kBeam=new T.Mesh(new T.CylinderGeometry(3.2,3.2,12,28,1,true),beamM);kBeam.position.set(KX,6,KZ);scene.add(kBeam);
const kyBeam=new T.Mesh(new T.CylinderGeometry(1.1,1.1,12,20,1,true),(()=>{const m=beamM.clone();m.opacity=.45;return m;})());scene.add(kyBeam);
// panah di kaki
const arrow=new T.Mesh((()=>{const s=new T.Shape();s.moveTo(0,.42);s.lineTo(.34,-.2);s.lineTo(0,-.04);s.lineTo(-.34,-.2);const g=new T.ShapeGeometry(s);g.rotateX(Math.PI/2);return g;})(),new T.MeshBasicMaterial({color:0xFFD43B,side:T.DoubleSide}));scene.add(arrow);
/* ---------- partikel ---------- */
const PN=160,pt={p:new Float32Array(PN*3),v:new Float32Array(PN*3),s:new Float32Array(PN),k:new Float32Array(PN*3),l:new Float32Array(PN),g:new Float32Array(PN),z:new Float32Array(PN),i:0};
const pG=new T.BufferGeometry();pG.setAttribute('position',new T.BufferAttribute(pt.p,3));pG.setAttribute('s',new T.BufferAttribute(pt.s,1));pG.setAttribute('k',new T.BufferAttribute(pt.k,3));
const pM=new T.Points(pG,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:ptMat.uniforms,vertexShader:ptMat.vertexShader.replace('220.','h*.05'),fragmentShader:'varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;vec3 o=d>.74?vec3(.12,.1,.09):c;gl_FragColor=vec4(o,1.);}'}));pM.frustumCulled=false;scene.add(pM);
function puff(x,y,z,n,cols,o={}){const sp=o.sp||4;for(let i=0;i<n;i++){const j=pt.i=(pt.i+1)%PN,a=Math.random()*TAU,u=Math.random();pt.p.set([x+(o.r||0)*Math.cos(a),y,z+(o.r||0)*Math.sin(a)],j*3);pt.v.set([Math.cos(a)*sp*u,(o.up||4)*(.5+Math.random()*.7),Math.sin(a)*sp*u],j*3);const c=new T.Color(cols[i%cols.length]).convertLinearToSRGB();pt.k.set([c.r,c.g,c.b],j*3);pt.l[j]=o.life||.8;pt.g[j]=o.g===undefined?12:o.g;pt.z[j]=(o.size||.3)*(.6+Math.random()*.7);}}
function parts(dt){for(let j=0;j<PN;j++){if(pt.l[j]>0){pt.l[j]-=dt;pt.v[j*3+1]-=pt.g[j]*dt;for(let k=0;k<3;k++)pt.p[j*3+k]+=pt.v[j*3+k]*dt;pt.s[j]=pt.z[j]*clamp(pt.l[j]*3);}else pt.s[j]=0;}for(const a of Object.values(pG.attributes))a.needsUpdate=true;}

/* ---------- kembang api ---------- */
const FN=900,fw={p:new Float32Array(FN*3),v:new Float32Array(FN*3),s:new Float32Array(FN),k:new Float32Array(FN*3),l:new Float32Array(FN),i:0},fG=new T.BufferGeometry();fG.setAttribute('position',new T.BufferAttribute(fw.p,3));fG.setAttribute('s',new T.BufferAttribute(fw.s,1));fG.setAttribute('k',new T.BufferAttribute(fw.k,3));
const fP=new T.Points(fG,ptMat);fP.frustumCulled=false;scene.add(fP);const FC=[['#FFD43B','#FF8A1F'],['#FF5C7A','#FFC9D6'],['#6CD4FF','#fff'],['#8EF06C','#FFF6A0'],['#C98CFF','#FF9CF0']];
function boom(x,y,z,sc=1){const c=FC[Math.floor(Math.random()*FC.length)],n=70;for(let q=0;q<n;q++){const j=fw.i=(fw.i+1)%FN,u=Math.acos(1-2*(q+.5)/n),a=q*2.4,v=(9+Math.random()*2)*sc*(q%3?1:.6);fw.p.set([x,y,z],j*3);fw.v.set([Math.sin(u)*Math.cos(a)*v,Math.cos(u)*v,Math.sin(u)*Math.sin(a)*v],j*3);const o=new T.Color(c[q%2]).convertLinearToSRGB();fw.k.set([o.r,o.g,o.b],j*3);fw.l[j]=1.5+Math.random()*.5;}sfx.boom();}
function skyBoom(n=1){for(let i=0;i<n;i++){cam.getWorldDirection(_v);const w=innerWidth<innerHeight?.6:1.3,A=Math.atan2(_v.x,_v.z)+(Math.random()-.5)*w,d=50+Math.random()*28,x=cam.position.x+Math.sin(A)*d,z=cam.position.z+Math.cos(A)*d;boom(x,23+Math.random()*15,z,1.3);}}
function fires(dt){for(let j=0;j<FN;j++){if(fw.l[j]>0){fw.l[j]-=dt;const q=Math.exp(-1.5*dt);for(let k=0;k<3;k++){fw.v[j*3+k]*=q;fw.p[j*3+k]+=fw.v[j*3+k]*dt;}fw.v[j*3+1]-=2.4*dt;fw.s[j]=1.9*clamp(fw.l[j]*1.2);}else fw.s[j]=0;}for(const a of Object.values(fG.attributes))a.needsUpdate=true;}
/* ================= SUARA ================= */
let AC=null,mute=false;try{mute=localStorage.getItem('kk_mute')==='1';}catch(e){}
const MUS={};let mus='';
function music(n){mus=n;if(mute)n='';for(const k of['tema','dapur','boss'])if(k!==n&&MUS[k])MUS[k].pause();if(!n)return;if(!MUS[n]){const a=MUS[n]=new Audio('music/'+n+'.mp3');a.loop=true;a.volume=.42;}MUS[n].play().catch(()=>{});}
function ac(){if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}if(AC&&AC.state==='suspended')AC.resume();}
function tone(f,d=.12,ty='square',v=.12,to=0,at=0){if(mute||!AC)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d);}
function noise(d=.3,f=3000,v=.2,q=1){if(mute||!AC)return;const n=AC.sampleRate*d,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;fl.type='bandpass';fl.frequency.value=f;fl.Q.value=q;g.gain.value=v;s.connect(fl).connect(g).connect(AC.destination);s.start();}
const sfx={boom:()=>{noise(.6,160,.3,.7);noise(.5,4200,.05,.6);},fly:()=>[392,523,659,784].forEach((f,i)=>tone(f,.22,'sine',.22,f*1.5,i*.07)),combo:n=>tone(523*Math.pow(2,Math.min(n,14)/12),.12,'triangle',.2),near:()=>tone(900,.16,'sine',.16,1500),jump:()=>tone(300,.16,'sine',.2,620),bounce:()=>{tone(180,.28,'sine',.3,760);},pick:()=>{tone(660,.1,'triangle',.25);tone(990,.18,'triangle',.25,0,.08);},krp:()=>{noise(.07,5200,.22,3);tone(1200+Math.random()*300,.05,'triangle',.08);},hit:()=>{noise(.25,500,.5);tone(220,.3,'sawtooth',.14,70);},honk:()=>{tone(420,.16,'square',.07);tone(520,.16,'square',.07);},cat:()=>tone(700,.3,'sawtooth',.09,380),fire:()=>noise(.7,900,.4,.6),sizzle:()=>noise(.9,6000,.26,.5),good:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.2,'triangle',.22,0,i*.09)),bad:()=>tone(200,.4,'sawtooth',.15,90),tick:()=>tone(880,.05,'square',.06),win:()=>[523,523,784,659,784,1047].forEach((f,i)=>tone(f,.24,'triangle',.24,0,i*.12)),lose:()=>[392,349,311,262].forEach((f,i)=>tone(f,.34,'triangle',.22,0,i*.2))};
function setMute(m){mute=m;try{localStorage.setItem('kk_mute',m?'1':'0');}catch(e){}for(const b of['bMute','bMute2'])$(b).textContent='Suara: '+(m?'mati':'nyala');music(mus);}

/* ================= SIMPANAN ================= */
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n);}catch(e){}};
const stars=n=>n>=8.8?3:n>=7.2?2:n>0?1:0,allStars=()=>Object.values(save.best).reduce((a,b)=>a+stars(b),0);
let save={open:1,best:{}};try{const s=JSON.parse(localStorage.getItem('kk_save')||'null');if(s&&s.best)save=s;}catch(e){}
const store=()=>{try{localStorage.setItem('kk_save',JSON.stringify(save));}catch(e){}};
const fmt=n=>n.toFixed(1).replace('.',',');

/* ================= PERMAINAN ================= */
const S={mode:'title',day:0,t:0,time:0,items:[],stack:[],krp:0,krpN:0,hits:0,cook:0,phase:'ambil',shake:0,yaw:0,inv:0,stun:0,boost:0,fly:0};
const pos=new T.Vector3(),vel=new T.Vector3();let head=0,onG=true,step=0;
const kpos=new T.Vector3(),kvel=new T.Vector3();let kgoal=null,khead=0;
let motos=[],thieves=[],krps=[],chilies=[],bigs=[],kInst,kInstO;
const KMAX=110;{const k=new Kit().add(cyl(.36,.36,.1,10),'#FFE9B0',[0,0,0],{r:[Math.PI/2,0,0],o:.035}).add(cyl(.09,.09,.12,8),'#E0B25A',[-.13,.1,0],{r:[Math.PI/2,0,0],o:0}).add(cyl(.09,.09,.12,8),'#E0B25A',[.14,.03,0],{r:[Math.PI/2,0,0],o:0}).add(cyl(.09,.09,.12,8),'#E0B25A',[-.02,-.16,0],{r:[Math.PI/2,0,0],o:0});kInst=new T.InstancedMesh(k.geo(),vmat,KMAX);kInstO=new T.InstancedMesh(k.ogeo(),omat,KMAX);kInst.frustumCulled=kInstO.frustumCulled=false;scene.add(kInst,kInstO);}
const free=(x,z,r=.8)=>Math.abs(x)<HALF+3&&Math.abs(z)<HALF+3&&!colliders.some(c=>x>c.x0-r&&x<c.x1+r&&z>c.z0-r&&z<c.z1+r);
{for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){for(const[a,b]of[[0,0],[P/2,0],[0,P/2],[P/4,0],[0,P/4]]){const x=i*P+a,z=j*P+b;if(free(x,z,1)&&Math.hypot(x-KX,z-KZ)>11)spots.push([x,0,z]);}}
 for(const[a,b]of[[-3,0],[3,4],[0,-4]])spots.push([-1.5*P+a,.15,-.5*P+b]);}
let COL=colliders,DLM=0;
function ground(x,z,y){let g=0,k='';for(const c of COL)if(x>c.x0-.22&&x<c.x1+.22&&z>c.z0-.22&&z<c.z1+.22&&c.top<=y+.4&&c.top>g){g=c.top;k=c.kind;}return[g,k];}
// peta jalan 1 meter buat jejak kuning
const GN=118,GO=-59,okG=new Uint8Array(GN*GN);for(let i=0;i<GN;i++)for(let j=0;j<GN;j++)okG[i*GN+j]=!colliders.some(c=>c.top>.5&&GO+i>c.x0-.62&&GO+i<c.x1+.62&&GO+j>c.z0-.62&&GO+j<c.z1+.62)&&Math.abs(GO+i)<HALF+4&&Math.abs(GO+j)<HALF+4?1:0;
const qB=new Int32Array(GN*GN),dB=new Int16Array(GN*GN);
function near(x,z){let bi=-1,bd=1e9;const a=Math.round(x-GO),b=Math.round(z-GO);for(let i=a-7;i<=a+7;i++)for(let j=b-7;j<=b+7;j++)if(i>=0&&j>=0&&i<GN&&j<GN&&okG[i*GN+j]){const d=(i-a)**2+(j-b)**2;if(d<bd){bd=d;bi=i*GN+j;}}return bi;}
function route(ax,az,bx,bz){const s=near(ax,az),e=near(bx,bz);if(s<0||e<0)return[];dB.fill(-1);let h=0,t=0;qB[t++]=e;dB[e]=0;while(h<t){const c=qB[h++];if(c===s)break;const i=(c/GN)|0,j=c%GN;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=i+u,y=j+v;if(x<0||y<0||x>=GN||y>=GN)continue;const k=x*GN+y;if(okG[k]&&dB[k]<0){dB[k]=dB[c]+1;qB[t++]=k;}}}
  if(dB[s]<0)return[];const out=[];let c=s;while(c!==e&&out.length<260){const i=(c/GN)|0,j=c%GN;out.push([GO+i,GO+j]);let b=c;for(const[u,v]of[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]]){const x=i+u,y=j+v;if(x<0||y<0||x>=GN||y>=GN)continue;const k=x*GN+y;if(dB[k]<0)continue;if(u&&v&&(!okG[(i+u)*GN+j]||!okG[i*GN+j+v]))continue;if(dB[k]<dB[b])b=k;}if(b===c)break;c=b;}out.push([bx,bz]);
  for(let q=0;q<3;q++)for(let i=1;i<out.length-1;i++)out[i]=[(out[i-1][0]+out[i][0]*2+out[i+1][0])/4,(out[i-1][1]+out[i][1]*2+out[i+1][1])/4];return out;}
const TN=34,trailI=(()=>{const s=new T.Shape();s.moveTo(0,.62);s.lineTo(.62,-.1);s.lineTo(.62,-.5);s.lineTo(0,.16);s.lineTo(-.62,-.5);s.lineTo(-.62,-.1);const g=new T.ShapeGeometry(s);g.rotateX(Math.PI/2);const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xFFD43B,side:T.DoubleSide}),TN);m.frustumCulled=false;scene.add(m);return m;})();
let trail=[],trT=0;
function drawTrail(dt){const on=S.mode==='run';trailI.visible=on&&!(S.glide>0);if(!on)return;trT-=dt;if(trT<=0){trT=.3;let t=target();trail=[];if(t){let x=t.p.x,z=t.p.z;if(t.p.y>2.5&&pos.y<2.5){let b=pads[0],bd=1e9;for(const q of pads){const d=Math.hypot(q[0]-x,q[1]-z);if(d<bd){bd=d;b=q;}}[x,z]=b;}if(pos.y<2.5)trail=route(pos.x,pos.z,x,z);}}
  let k=0,acc=1.2-(vt*3.4)%2.1,dist=0;for(let i=0;i<trail.length-1&&k<TN;i++){const a=trail[i],b=trail[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);while(acc<=dist+L&&k<TN){const q=(acc-dist)/(L||1),x=lerp(a[0],b[0],q),z=lerp(a[1],b[1],q),dp=Math.hypot(x-pos.x,z-pos.z),sc=clamp((dp-1.4)*.8)*clamp((TN*2.1-acc)/14);_e.set(0,Math.atan2(b[0]-a[0],b[1]-a[1]),0);_q.setFromEuler(_e);_m.compose(_v.set(x,.2+(Math.hypot(x-KX,z-KZ)<6.4?.06:-.1),z),_q,new T.Vector3(sc,1,sc));if(sc>.05)trailI.setMatrixAt(k++,_m);acc+=2.1;}dist+=L;}
  _m.makeScale(0,0,0);for(;k<TN;k++)trailI.setMatrixAt(k,_m);trailI.instanceMatrix.needsUpdate=true;}
function pushOut(p,r,y){for(const c of COL){if(y>=c.top-.38)continue;const nx=clamp(p.x,c.x0,c.x1),nz=clamp(p.z,c.z0,c.z1),dx=p.x-nx,dz=p.z-nz,d2=dx*dx+dz*dz;if(d2>=r*r)continue;
  if(d2>1e-6){const d=Math.sqrt(d2);p.x=nx+dx/d*r;p.z=nz+dz/d*r;}else{const a=[p.x-c.x0,c.x1-p.x,p.z-c.z0,c.z1-p.z],m=Math.min(...a),i=a.indexOf(m);if(i===0)p.x=c.x0-r;else if(i===1)p.x=c.x1+r;else if(i===2)p.z=c.z0-r;else p.z=c.z1+r;}}
  if(DLM){p.x=clamp(p.x,-5.05,5.05);p.z=clamp(p.z,-4,4.1);}else{p.x=clamp(p.x,-LIM,LIM);p.z=clamp(p.z,-LIM,LIM);}}
function putItem(id,at,trap){const g=new T.Group(),s=spr(id,1.35);s.position.y=1.15;g.add(s);const b=new T.Mesh(beamG,trap?beamR:beamM);b.position.y=4.5;g.add(b);g.position.set(at[0],at[1],at[2]);scene.add(g);const it={id,g,s,trap};S.items.push(it);return it;}
function clearRun(){for(const c of KCG)scene.remove(c.g,c.sh);KCG.length=0;for(const i of S.items)scene.remove(i.g);for(const s of S.stack)pl.tray.remove(s.m);for(const m of motos)scene.remove(m.g,m.sh);for(const t of thieves)scene.remove(t.g,t.sh);for(const c of chilies)scene.remove(c.g);S.items=[];S.stack=[];motos=[];thieves=[];chilies=[];krps=[];if(bigs)for(const b of bigs)scene.remove(b.g);bigs=[];trail=[];trT=0;}
const JEL={dish:'Jelajah',need:[],time:1e9,moto:3,thief:0,sky:1},D=()=>S.jel?JEL:DAYS[S.day];
function skyFor(i){const s=SKY[i];skyU.a.value.set(s[0]);skyU.b.value.set(s[1]);skyU.c.value.set(s[2]);skyU.st.value=i>=4?1:i>=1?.35:0;scene.fog.color.set(s[1]);bmat.color.set(s[3]);wmat.color.set(s[3]);gmat.color.set(s[4]);hillM[0].color.set(s[1]).lerp(new T.Color(s[0]),.55);hillM[1].color.set(s[0]).lerp(new T.Color('#1A0F3A'),.35);glowMat.opacity=i===0?.2:i===5?.5:.36;}
function setup(day){
  clearRun();S.day=day;const d=D(),r=rng(900+day*31);skyFor(d.sky);
  Object.assign(S,{phase:'ambil',time:d.time,krp:0,hits:0,cook:0,inv:1.05,stun:0,boost:0,quiz:0,warn:0,lay:0,glide:0,combo:0,comboT:0,slow:0,fov:0,contd:0,moved:0,fwT:0,kt:0});glide.scale.setScalar(.0001);
  pos.set(KX,.2,KZ+8.6);vel.set(0,0,0);head=0;S.yaw=0;
  // bahan: tersebar, nggak nempel satu sama lain
  const used=[[KX,KZ]],pick=(L,md)=>{let best=null,bs=-1;for(let k=0;k<26;k++){const c=L[Math.floor(r()*L.length)],m=Math.min(...used.map(u=>Math.hypot(u[0]-c[0],u[1]-c[2])));const far=Math.hypot(c[0]-KX,c[2]-KZ),sc=Math.min(m,md)-(far>46?(far-46)*.8:0);if(sc>bs){bs=sc;best=c;}}used.push([best[0],best[2]]);return best;};
  d.need.forEach((id,i)=>{const hi=(d.high||0)>i;const L=hi?roofs.map(q=>[q[0],q[1],q[2]]):spots;putItem(id,pick(L,24));});
  if(d.trap)for(let i=0;i<4;i++)putItem(d.trap,pick(spots,14),true);
  for(let i=0;i<3;i++){const at=pick(spots,14),g=new T.Group(),s=spr('cabai',1.1);s.position.y=1;g.add(s);g.position.set(at[0],0,at[2]);scene.add(g);chilies.push({g,s,on:true});}
  // kerupuk
  for(let n=0;n<11&&krps.length<KMAX-8;n++){const i=Math.floor(r()*5)-2,a=(Math.floor(r()*4)-1.5)*P,ax=r()<.5;for(let k=0;k<5;k++){const o=a-4+k*2,l=i*P+(r()<.5?0:.01),x=ax?o:l,z=ax?l:o;if(free(x,z,.5)&&!krps.some(q=>Math.hypot(q.x-x,q.z-z)<1))krps.push({x,y:.75+Math.sin(k/4*Math.PI)*.9*(n%2),z,on:true});}}
  for(const q of roofs.slice().sort(()=>r()-.5).slice(0,3))krps.push({x:q[0]+1.6,y:q[1]+.75,z:q[2]+1.6,on:true,v:3},{x:q[0]-1.6,y:q[1]+.75,z:q[2]-1.6,on:true,v:3});
  // kerupuk raksasa: satu tepat di depan start, sisanya tersebar
  const mkBig=(x,z)=>{const g=new T.Group(),k=gli.build();k.rotation.x=Math.PI/2;k.position.y=1.7;k.scale.setScalar(.62);g.add(k);const b=new T.Mesh(beamG,beamB);b.position.y=4.5;b.scale.set(1.5,1.4,1.5);g.add(b);g.position.set(x,0,z);scene.add(g);bigs.push({g,k,on:true});};
  S.mkBig=mkBig;for(let i=0;i<2;i++){const a=pick(spots,14);mkBig(a[0],a[2]);}
  S.krpN=krps.length;
  for(let i=0;i<d.moto;i++){const m=makeMoto(i);m.ax=i%2;m.line=((i*2+day)%5-2)*P;m.dir=i%4<2?1:-1;m.u=(r()-.5)*2*LIM;m.sp=7+day*.5+r()*2;motos.push(m);}
  for(let i=0;i<d.thief;i++){const boss=d.boss&&i===0,t=boss?{g:ky.g,sh:ky.sh,boss:1}:makeCat();const h=pick(spots,16);t.home=new T.Vector3(h[0],0,h[2]);t.p=t.home.clone();t.st='tidur';t.cd=0;t.hd=0;thieves.push(t);}
  // tujuan
  if(S.jel){S.phase='jelajah';ib.g.visible=ib.sh.visible=false;ky.g.visible=ky.sh.visible=true;kpos.set(MEJ[0],.1,MEJ[1]-1.75);khead=0;const q=S.dari||[KX,KZ+9.4,0];pos.set(q[0],.05,q[1]);head=q[2];S.yaw=head+Math.PI;for(let i=0;i<3;i++){const a=pick(spots,14);S.mkBig(a[0],a[2]);}kucing();drawMap();place();hudJel();return;}
  ib.g.visible=ib.sh.visible=!!d.boss;ky.g.visible=ky.sh.visible=true;
  const goal=d.boss?[-1.5*P,.12,-.5*P+.6]:[[-1.5*P,.15,-.5*P],[P,0,-P/2],[-P,0,P],[P*2,0,P/2],[-P/2,0,-P],[0,0,-P*1.5]][day];
  kpos.set(goal[0],goal[1],goal[2]);kgoal=null;if(d.boss){ib.g.position.copy(kpos);}
  // mulai di sisi dapur yang paling dekat ke bahan pertama, langsung menghadap ke sana
  {let b=null,bd=1e9;for(const i of S.items)if(!i.trap){const q=i.g.position.distanceTo(KITCH);if(q<bd){bd=q;b=i;}}const a=Math.atan2(b.g.position.x-KX,b.g.position.z-KZ);const c=Math.round(a/(Math.PI/2))*(Math.PI/2);pos.set(KX+Math.sin(c)*9.3,.05,KZ+Math.cos(c)*9.3);head=c;S.yaw=c+Math.PI;
   {const rt=route(pos.x,pos.z,b.g.position.y>2.5?pads[0][0]:b.g.position.x,b.g.position.y>2.5?pads[0][1]:b.g.position.z),q=rt[Math.min(9,rt.length-1)]||[pos.x+Math.sin(c)*8,pos.z+Math.cos(c)*8];S.mkBig(q[0],q[1]);}}
  $('hFace').innerHTML=d.boss?R.ibu():R.kenyang({nospoon:1});$('hBar').style.background='#5BB450';
  drawNeed();drawMap();place();
}
function drawNeed(){$('need').innerHTML=D().need.map(id=>`<div class="${S.stack.some(s=>s.id===id)||S.phase!=='ambil'?'ok':''}">${R.icon(id)}</div>`).join('');$('need').classList.toggle('many',D().need.length>4);$('kNum').textContent=S.krp;}
let msgT=0,talkT=0;function msg(t,d=1.3){$('msg').textContent=t;$('msg').classList.add('on');msgT=d;}function talk(t,d=2.6){$('talk').textContent=t;$('talk').classList.add('on');talkT=d;}
function restack(){S.stack.forEach((s,i)=>{s.m.position.set(0,.3+i*.36,0);});}
function take(it){scene.remove(it.g);S.items.splice(S.items.indexOf(it),1);const p=it.g.position;
  if(it.trap){S.time-=6;S.hits++;S.shake=.3;sfx.bad();msg('REMAH!');talk('Roti lagi! Remahnya ke mana-mana!');puff(p.x,p.y+1.1,p.z,26,['#D6944A','#FFE8BE'],{g:.6,up:1.5,sp:2.4,life:2.2,size:.2});return;}
  const m=spr(it.id,.62);pl.tray.add(m);S.stack.push({id:it.id,m});restack();sfx.pick();msg(R.ING[it.id][0].toUpperCase()+'!',.9);puff(p.x,p.y+1.1,p.z,14,['#FFD43B','#fff','#C8372D']);
  if(!S.items.some(i=>!i.trap)){S.phase='masak';talk('Lengkap! Ayo ke wajan raksasa!');sfx.good();}drawNeed();}
function lose(why){
  S.inv=2.2;S.hits++;S.combo=0;buzz([40,40,40]);S.shake=.45;sfx.hit();puff(pos.x,pos.y+1,pos.z,14,['#fff','#FFD43B','#E8792B']);
  if(S.phase==='antar'){S.time-=4;msg('ADUH!');talk(why);return;}
  const s=S.stack.pop();if(!s){S.time-=3;msg('ADUH!');talk(why);return;}
  pl.tray.remove(s.m);let b=null,bd=1e9;for(const q of spots){const d=Math.hypot(q[0]-pos.x,q[2]-pos.z);if(d>5&&Math.abs(d-8)<bd&&!S.items.some(i=>i.g.position.distanceTo(_v.set(...q))<2)){bd=Math.abs(d-8);b=q;}}
  putItem(s.id,b);S.phase='ambil';restack();drawNeed();msg(R.ING[s.id][0].toUpperCase()+' JATUH!');talk(why);}

/* ---------- masukan ---------- */
const keys={},inp={x:0,y:0,j:false};let stk=null,camP=null;
addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)&&(S.mode==='run'||S.mode==='cook'||S.mode==='ruang'))e.preventDefault();
  if(e.repeat)return;if((e.code==='KeyE'||e.code==='Enter')&&aksi&&(S.mode==='run'||S.mode==='ruang')&&!S.beku){e.preventDefault();pakaiAksi();}if(e.code==='Space'){if(S.mode==='run'||S.mode==='ruang')inp.j=true;else if(S.mode==='cook'&&document.activeElement!==$('bCook'))tapCook();}
  if((e.code==='KeyP'||e.code==='Escape')){if(S.mode==='run'||S.mode==='ruang')pause();else if(S.mode==='pause')resume();}if(e.code==='KeyM')setMute(!mute);});
addEventListener('keyup',e=>{keys[e.code]=false;});addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
const stE=$('stick'),stI=stE.firstElementChild;
canvas.addEventListener('pointerdown',e=>{ac();if(S.mode==='catur'){catur.sentuh(e);return;}if(S.mode!=='run'&&S.mode!=='ruang')return;if(e.pointerType==='mouse'||e.clientX>innerWidth*.6){camP={id:e.pointerId,x:e.clientX};}else if(!stk){stk={id:e.pointerId,x:e.clientX,y:e.clientY};stE.style.left=e.clientX+'px';stE.style.top=e.clientY+'px';stE.style.bottom='auto';stE.style.margin='-60px 0 0 -60px';stE.style.opacity=1;}try{canvas.setPointerCapture(e.pointerId);}catch(_){}} );
canvas.addEventListener('pointermove',e=>{if(stk&&e.pointerId===stk.id){let dx=e.clientX-stk.x,dy=e.clientY-stk.y,l=Math.hypot(dx,dy),m=Math.min(l,52);if(l>78){stk.x+=dx*(l-78)/l;stk.y+=dy*(l-78)/l;stE.style.left=stk.x+'px';stE.style.top=stk.y+'px';}const k=l?m/l:0;stI.style.transform=`translate(${dx*k}px,${dy*k}px)`;const a=l<8?0:Math.min(1,m/40);inp.x=l?dx/l*a:0;inp.y=l?-dy/l*a:0;}
  else if(camP&&e.pointerId===camP.id){S.yaw-=(e.clientX-camP.x)*.006;camP.x=e.clientX;S.free=1.2;}});
const up=e=>{if(stk&&e.pointerId===stk.id){stk=null;inp.x=inp.y=0;stI.style.transform='';stE.style.opacity=.75;}if(camP&&e.pointerId===camP.id)camP=null;};
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
$('jump').addEventListener('pointerdown',e=>{e.preventDefault();inp.j=true;});
document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('gesturestart',e=>e.preventDefault());

/* ---------- gerak utama ---------- */
let jbuf=0,coy=0;
function run(dt){
  if(S.slow>0){S.slow-=dt;dt*=.35;}
  const d=D(),fl=S.glide>0,G=d.moon?8.5:23,JV=d.moon?7.4:8.6;S.t+=dt;if(!S.jel)S.time-=dt;S.inv=Math.max(0,S.inv-dt);S.stun=Math.max(0,S.stun-dt);S.boost=Math.max(0,S.boost-dt);S.free=Math.max(0,(S.free||0)-dt);
  let ix=inp.x+((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0),iy=inp.y+((keys.KeyW||keys.ArrowUp)?1:0)-((keys.KeyS||keys.ArrowDown)?1:0),l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l;l=1;}if(S.stun>0)l=ix=iy=0;
  const sp=(fl?12.5:7.8)*(S.boost>0?1.6:1),fx=-Math.sin(S.yaw),fz=-Math.cos(S.yaw),tx=(fx*iy-fz*ix)*sp,tz=(fz*iy+fx*ix)*sp,ac_=onG?13:d.moon?4:7;
  vel.x=lerp(vel.x,tx,1-Math.exp(-ac_*dt));vel.z=lerp(vel.z,tz,1-Math.exp(-ac_*dt));
  if(l>.1){S.moved+=dt;const h=Math.atan2(tx,tz);head+=angd(h,head)*(1-Math.exp(-14*dt));if(!S.free){const df=angd(head+Math.PI,S.yaw);S.yaw+=df*dt*1.9*l*clamp(1.35-Math.abs(df)/2.6,0,1);}}
  if(fl&&inp.j){S.glide=0;inp.j=false;}
  // lompat otomatis kalau mentok peti
  if(onG&&l>.5)for(const c of colliders)if(c.kind==='peti'&&c.top-pos.y>.38&&c.top-pos.y<1.3){const ax=pos.x+Math.sin(head)*.85,az=pos.z+Math.cos(head)*.85;if(ax>c.x0-.1&&ax<c.x1+.1&&az>c.z0-.1&&az<c.z1+.1)jbuf=.14;}
  if(inp.j){jbuf=.14;inp.j=false;}jbuf-=dt;coy=onG?.1:coy-dt;
  if(jbuf>0&&coy>0&&!S.stun){vel.y=JV;onG=false;coy=0;jbuf=0;sfx.jump();puff(pos.x,pos.y+.1,pos.z,5,['#fff','#E9D3F0'],{sp:2,up:1,life:.4,size:.24});}
  const oy=pos.y;pos.x+=vel.x*dt;pos.z+=vel.z*dt;if(fl){S.glide-=dt;vel.y=(13.2+Math.sin(S.t*2.2)*.5-pos.y)*2.6;const tg=target();if(tg&&S.glide<5.6&&Math.hypot(tg.p.x-pos.x,tg.p.z-pos.z)<4)S.glide=0;if(S.glide<=0){S.fall=1;talk('Pegangan, Chef!',1.2);}}else vel.y-=G*dt;if(S.fall&&!fl){vel.y=Math.max(vel.y,-9);if(onG)S.fall=0;}
  pos.y+=vel.y*dt;pushOut(pos,.42,Math.max(oy,pos.y));
  const[gy,gk]=ground(pos.x,pos.z,oy);
  if(!fl&&pos.y<=gy&&vel.y<=0){const hard=vel.y<-6;pos.y=gy;S.sq=hard?1:0;if(gk==='pantul'){vel.y=d.moon?10.5:15.5;onG=false;sfx.bounce();buzz(25);msg('BOIIING!',.7);puff(pos.x,pos.y+.3,pos.z,14,['#FFD43B','#E0301E','#fff']);}else if(gk==='terpal'){vel.y=d.moon?9.5:13;onG=false;sfx.bounce();msg('BOING!',.6);puff(pos.x,pos.y,pos.z,8,['#fff','#C8372D']);}else{vel.y=0;if(!onG&&hard)puff(pos.x,pos.y+.1,pos.z,5,['#fff'],{sp:2.4,up:.8,life:.35,size:.22});onG=true;}}else if(pos.y>gy+.05)onG=false;
  // ambil
  for(const it of[...S.items]){const p=it.g.position;if(Math.hypot(p.x-pos.x,p.z-pos.z)<(it.trap?1.1:1.9)&&Math.abs(p.y-pos.y)<1.9)take(it);}
  // kerupuk ketarik ke Chef, ganjel perut Kenyang, dan jadi kombo
  S.comboT-=dt;if(S.comboT<=0)S.combo=0;
  for(const k of krps)if(k.on){const dx=pos.x-k.x,dy=pos.y+.9-k.y,dz=pos.z-k.z,q=Math.hypot(dx,dy,dz);if(q<3.4){const m=Math.min(1,(5+(3.4-q)*7)*dt/q);k.x+=dx*m;k.y+=dy*m;k.z+=dz*m;}
    if(q<1.1){k.on=false;S.krp+=k.v||1;S.time=Math.min(d.time,S.time+.6);S.combo++;S.comboT=1.6;sfx.krp();sfx.combo(S.combo);puff(k.x,k.y,k.z,6,['#FFE9B0','#E0B25A'],{sp:2.4,up:2.4,life:.45,size:.18});const e=$('kNum');e.textContent=S.krp;const b=$('krp');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
      if(S.combo%5===0){msg('KOMBO x'+S.combo+'!',.8);buzz(15);S.krp+=S.combo/5;e.textContent=S.krp;puff(pos.x,pos.y+2,pos.z,14,['#FFD43B','#C8372D','#3E86A8','#fff'],{sp:5,up:5});}}}
  for(const b of bigs)if(b.on&&!fl&&Math.hypot(b.g.position.x-pos.x,b.g.position.z-pos.z)<1.9&&pos.y<2.6){b.on=false;b.g.visible=false;S.glide=6.6;S.fall=0;onG=false;vel.y=12;sfx.fly();buzz(40);msg('TERBAAANG!',1.6);talk('Lepas landas! Tekan TURUN kalau mau mendarat.',2.2);puff(pos.x,pos.y+1,pos.z,30,['#FFE9B0','#E0B25A','#fff','#7FD8FF'],{sp:6,up:7,size:.36});
    const t=target(),a=t?Math.atan2(t.p.x-pos.x,t.p.z-pos.z):head,D1=t?Math.hypot(t.p.x-pos.x,t.p.z-pos.z):50;for(let i=0;i<16;i++){const q=9+i*2.6;if(q>Math.max(24,D1-3))break;let k=krps.find(z=>!z.on);if(!k){if(krps.length>=KMAX)break;k={};krps.push(k);}Object.assign(k,{x:clamp(pos.x+Math.sin(a)*q+Math.sin(i*.6)*1.6*Math.cos(a),-LIM,LIM),y:14+Math.sin(i*.6)*.5,z:clamp(pos.z+Math.cos(a)*q-Math.sin(i*.6)*1.6*Math.sin(a),-LIM,LIM),on:true,v:1});}}
  for(const c of chilies)if(c.on&&Math.hypot(c.g.position.x-pos.x,c.g.position.z-pos.z)<1.2&&pos.y<1.6){c.on=false;c.g.visible=false;S.boost=4.2;sfx.fire();msg('PEDAAAS!');}
  // motor
  for(const m of motos){if(m.ko>0){m.ko-=dt;m.g.position.y+=m.vy*dt;m.vy-=16*dt;m.g.position.x+=m.vx*dt;m.g.position.z+=m.vz*dt;m.g.rotation.x+=9*dt;m.g.rotation.z+=5*dt;m.sh.position.y=-9;if(m.ko<=0){m.g.rotation.set(0,0,0);m.u=-m.dir*(LIM+14);}continue;}m.u+=m.dir*m.sp*dt;if(Math.abs(m.u)>LIM+14)m.u=-m.dir*(LIM+14);const o=m.line+m.dir*(m.ax?1.7:-1.7),x=m.ax?m.u:o,z=m.ax?o:m.u;m.g.position.set(x,Math.abs(Math.sin(S.t*18+m.u))*.03,z);m.g.rotation.y=m.ax?(m.dir>0?Math.PI/2:-Math.PI/2):(m.dir>0?0:Math.PI);m.sh.position.set(x,.04,z);
    const dx=x-pos.x,dz=z-pos.z,ds=Math.hypot(dx,dz);if(ds<13&&!S.jel&&!(m.hk>0)&&(m.ax?Math.sign(pos.x-x)===m.dir&&Math.abs(dz)<2.4:Math.sign(pos.z-z)===m.dir&&Math.abs(dx)<2.4)){m.hk=2.5;sfx.honk();}m.hk=(m.hk||0)-dt;
    if(ds<1.7&&pos.y<1.8&&S.boost>0){m.ko=2;m.vy=12;m.vx=(x-pos.x)*5;m.vz=(z-pos.z)*5;S.krp+=3;$('kNum').textContent=S.krp;sfx.hit();buzz(30);msg('MINGGIR!',.8);S.slow=.12;puff(x,1,z,18,['#FF8A1F','#FFD43B','#fff']);continue;}
    if(ds<2.5&&ds>1.35&&pos.y<1.6&&!(m.nr>0)&&S.inv<=0&&Math.hypot(vel.x,vel.z)>3){m.nr=3;S.slow=.28;S.krp+=2;$('kNum').textContent=S.krp;sfx.near();msg('NYARIS! +2',.7);}m.nr=(m.nr||0)-dt;
    if(ds<1.15&&pos.y<1.5&&S.inv<=0&&S.boost<=0){vel.x=(m.ax?m.dir:0)*9;vel.z=(m.ax?0:m.dir)*9;vel.y=5.5;onG=false;S.stun=.55;lose('Permisi, Mas! Lagi bawa pesanan!');}}
  // pencuri
  for(const t of thieves){t.cd-=dt;const dx=pos.x-t.p.x,dz=pos.z-t.p.z,ds=Math.hypot(dx,dz)||1,carry=S.stack.length>0&&S.phase!=='antar';let mv=0,vx=0,vz=0;
    if(t.st==='tidur'){if(ds<(t.boss?15:10)&&t.cd<=0&&carry&&pos.y<2){t.st='kejar';t.run=t.boss?6.5:4.8;if(t.boss)talk('Nyicip dikit, Chef!');sfx.cat();}else{const hx=t.home.x-t.p.x,hz=t.home.z-t.p.z,h=Math.hypot(hx,hz);if(h>.6){mv=3;vx=hx/h;vz=hz/h;}}}
    if(t.st==='kejar'){t.run-=dt;mv=t.boss?6.7:6.1;vx=dx/ds;vz=dz/ds;if(ds<1&&Math.abs(pos.y-t.p.y)<1){if(S.boost>0){t.st='tidur';t.cd=6;puff(t.p.x,.6,t.p.z,12,['#FF8A1F','#FFD43B']);}else if(S.inv<=0){lose(t.boss?'KENYANG! Itu buat Ibu!':'Kucing oren! Balikin!');t.st='tidur';t.cd=6;sfx.cat();}}else if(t.run<0||!carry||pos.y>2.4){t.st='tidur';t.cd=3;}}
    t.p.x+=vx*mv*dt;t.p.z+=vz*mv*dt;pushOut(t.p,.4,0);if(mv)t.hd+=angd(Math.atan2(vx,vz),t.hd)*(1-Math.exp(-10*dt));t.mv=mv;
    if(!t.boss){t.g.position.set(t.p.x,mv?Math.abs(Math.sin(S.t*14))*.13:0,t.p.z);t.g.rotation.y=t.hd;t.sh.position.set(t.p.x,.04,t.p.z);t.L.forEach((f,i)=>f.rotation.x=mv?Math.sin(S.t*18+(i%3?0:Math.PI))*.8:0);}}
  // kenyang
  if(d.boss){const t=thieves[0];kykai(t.p.x,0,t.p.z,t.hd,t.mv);}
  else{let mv=0;if(d.run&&S.phase==='antar'){const ds=kpos.distanceTo(pos);if(!kgoal||Math.hypot(kgoal[0]-kpos.x,kgoal[1]-kpos.z)<.5){const cx=Math.round(kpos.x/P),cz=Math.round(kpos.z/P),N=[[1,0],[-1,0],[0,1],[0,-1]].map(q=>[cx+q[0],cz+q[1]]).filter(q=>Math.abs(q[0])<3&&Math.abs(q[1])<3).map(q=>[q[0]*P,q[1]*P]);const on=Math.abs(kpos.x-cx*P)<1&&Math.abs(kpos.z-cz*P)<1;kgoal=on?N.sort((a,b)=>Math.hypot(b[0]-pos.x,b[1]-pos.z)-Math.hypot(a[0]-pos.x,a[1]-pos.z))[0]:[cx*P,cz*P];}
      S.kt=(S.kt||0)+dt*(ds<20?1:.25);mv=Math.max(.9,(ds<16?5:3.2)-S.kt*.34);if(S.kt>9&&S.lay<2){S.lay=2;talk('Hah... hah... capek, Chef...');}const gx=kgoal[0]-kpos.x,gz=kgoal[1]-kpos.z,gl=Math.hypot(gx,gz)||1;kpos.x+=gx/gl*mv*dt;kpos.z+=gz/gl*mv*dt;kpos.y=0;khead+=angd(Math.atan2(gx,gz),khead)*(1-Math.exp(-8*dt));if(ds<16&&!S.lay){S.lay=1;talk('Kejar gue kalau bisa, Chef!');}}
    else khead+=angd(Math.atan2(pos.x-kpos.x,pos.z-kpos.z),khead)*(1-Math.exp(-5*dt));kykai(kpos.x,kpos.y,kpos.z,khead,mv);}
  if(S.jel)jelTick(dt);
  // masak / antar
  if(S.phase==='masak'&&Math.hypot(pos.x-KX,pos.z-KZ)<5.4)startCook();
  if(S.phase==='antar'&&Math.hypot(pos.x-kpos.x,pos.z-kpos.z)<1.9&&Math.abs(pos.y-kpos.y)<1.6)win();
  // perut
  const f=clamp(S.time/d.time);$('hBar').style.transform=`scaleX(${f})`;if(f<.5&&S.warn<1){S.warn=1;$('hBar').style.background='#E8B12E';talk(d.boss?'Ibu nungguin lho...':'Chef... perut gue udah bunyi...');}if(f<.22&&S.warn<2){S.warn=2;$('hBar').style.background='#C8372D';talk(d.boss?'Ibu masak sendiri aja ya?':'CHEF! GUE LIAT CAHAYA!');}
  if(S.warn===2){const s=Math.ceil(S.time);if(s!==S.ls){S.ls=s;sfx.tick();}}
  if(S.time<=0)fail();
}
function kykai(x,y,z,h,mv){const t=S.t;ky.g.position.set(x,y,z);ky.g.rotation.y=h;ky.b.position.y=.86+(mv?Math.abs(Math.sin(t*12))*.16:Math.sin(t*5)*.04);ky.b.rotation.z=mv?Math.sin(t*12)*.12:0;ky.b.scale.set(1,1+Math.sin(t*5)*.025,1);ky.sp.rotation.z=-.4+Math.sin(t*(mv?14:6))*.35;ky.F.forEach((f,i)=>f.rotation.x=mv?Math.sin(t*12+i*Math.PI)*.9:0);ky.sh.position.set(x,y+.04,z);}
function target(){if(S.jel)return tujuJel();if(S.phase==='ambil'){let b=null,bd=1e9;for(const i of S.items)if(!i.trap){const d=i.g.position.distanceTo(pos);if(d<bd){bd=d;b=i;}}return b?{p:b.g.position,h:1.9,id:b.id}:null;}if(S.phase==='masak')return{p:KITCH,h:3.4};return{p:kpos,h:2};}
const camPos=new T.Vector3(0,5,10),look=new T.Vector3();
function place(){const h=S.yaw,D0=innerWidth<innerHeight?7.6:7;camPos.set(pos.x+Math.sin(h)*D0,pos.y+4,pos.z+Math.cos(h)*D0);look.set(pos.x,pos.y+1.5,pos.z);}
function follow(dt){
  const fl=S.glide>0||S.fall,h=S.yaw;S.zz=lerp(S.zz||0,fl?1:0,1-Math.exp(-3*dt));S.fov=lerp(S.fov||0,S.boost>0?17:fl?9:0,1-Math.exp(-6*dt));cam.fov=(innerWidth<innerHeight?70:58)+(calm?0:S.fov);cam.updateProjectionMatrix();const D0=(innerWidth<innerHeight?7.8:7.2)+S.zz*3.4;let d=D0;
  for(let k=1;k<=12;k++){const q=k/12*D0,x=pos.x+Math.sin(h)*q,z=pos.z+Math.cos(h)*q,y=pos.y+1.7+q*.33;if(colliders.some(c=>{const e=c.kind==='pohon'?1.5:.35;return c.kind!=='tiang'&&x>c.x0-e&&x<c.x1+e&&z>c.z0-e&&z<c.z1+e&&y<c.top+.25;})){d=Math.max(2.2,q-.7);break;}}
  S.cd=S.cd===undefined?d:lerp(S.cd,d,1-Math.exp(-(d<S.cd?16:4)*dt));const lift=(D0-S.cd)*.28;
  _v.set(pos.x+Math.sin(h)*S.cd,pos.y+1.7+S.cd*.33+lift,pos.z+Math.cos(h)*S.cd);camPos.x=_v.x;camPos.z=_v.z;camPos.y=lerp(camPos.y,_v.y,1-Math.exp(-9*dt));look.x=pos.x;look.z=pos.z;look.y=lerp(look.y,pos.y+1.55-S.zz*2.4,1-Math.exp(-10*dt));
  cam.position.copy(camPos);if(S.shake>0&&!calm){S.shake-=dt;cam.position.x+=(Math.random()-.5)*S.shake*.7;cam.position.y+=(Math.random()-.5)*S.shake*.7;}cam.lookAt(look);
}
const fl0=()=>S.glide>0;
function animP(dt){const v=Math.hypot(vel.x,vel.z),r=clamp(v/7.6,0,1.5);step+=dt*(6+r*8)*(r>.05?1:0);const s=Math.sin(step)*r,a=S.t;
  pl.g.position.copy(pos);pl.g.rotation.y=head;pl.LL.rotation.x=onG?s*.95:.7;pl.RL.rotation.x=onG?-s*.95:-.5;pl.RA.rotation.x=onG?s*.9:-2.4;pl.RA.rotation.z=onG?.35:.6;pl.LA.rotation.set(-.55,0,-1.25);
  pl.bodyG.position.y=onG?Math.abs(Math.cos(step))*.06*r:0;pl.bodyG.rotation.x=r*.12;pl.headG.position.y=1.5+(onG?Math.abs(Math.cos(step+.4))*.08*r+Math.sin(a*4)*.015*(1-r):.05);pl.headG.rotation.z=Math.sin(step)*.07*r;pl.headG.rotation.x=r*.08;
  for(const q of hatG)if(q!==pl.tq){q.position.y=onG?0:clamp(-vel.y*.02,0,.2);}pl.tq.position.y=S.inv>1.5?.35:onG?0:clamp(-vel.y*.035,0,.4);pl.tq.rotation.z=S.inv>1.5?Math.sin(a*30)*.15:0;pl.tray.rotation.z=Math.sin(step*1)*.07*r;S.stack.forEach((q,i)=>{q.m.position.x=Math.sin(step+i*.7)*.035*i*r;});pl.tray.visible=S.stack.length>0||S.phase==='antar';
  {const f=S.glide>0||S.fall?1:0;S.gl=lerp(S.gl||0,f,1-Math.exp(-10*dt));glide.scale.setScalar(Math.max(.0001,S.gl*(S.glide>0&&S.glide<1.5?1+Math.sin(a*30)*.05:1)));glide.position.set(pos.x-Math.sin(head)*.2,pos.y+3.55,pos.z-Math.cos(head)*.2);glide.rotation.set(Math.sin(a*2)*.08,head+a*.6,Math.sin(a*2.6)*.1);if(f){pl.RA.rotation.set(-3,0,.12);pl.LL.rotation.x=.5+Math.sin(a*5)*.25;pl.RL.rotation.x=.3-Math.sin(a*5)*.25;}
  S.sq=lerp(S.sq||0,0,1-Math.exp(-9*dt));const st=clamp(vel.y*.012,-.06,.16);pl.g.scale.set(1+S.sq*.22-st*.5,1-S.sq*.26+st,1+S.sq*.22-st*.5);}
  pl.g.visible=!(S.hits>0&&S.inv>0&&S.stun<=0&&!fl0()&&Math.floor(S.inv*14)%2===0&&S.mode==='run');
  const[gy]=ground(pos.x,pos.z,pos.y);pl.sh.position.set(pos.x,gy+.05,pos.z);pl.sh.scale.setScalar(clamp(1.1-(pos.y-gy)*.12,.4,1.1));
  if(S.boost>0&&S.mode==='run'&&Math.random()<.75)puff(pos.x,pos.y+1.7,pos.z,2,['#FF8A1F','#FFD43B','#E0301E'],{sp:.8,up:2.6,g:-3,life:.42,size:.42,r:.35});}

/* ---------- masak ---------- */
const STEP=['TUMIS!','BUMBUIN!','ANGKAT!'],HINT=['Tekan pas jarumnya di hijau.','Makin tengah, makin wangi.','Jangan sampai gosong!'];
const ck={i:0,x:0,dir:1,sp:1,z:0,w:0,pts:[],wait:0};
function startCook(){S.mode='cook';music(D().boss?'boss':'dapur');Object.assign(ck,{i:0,pts:[],wait:0});vel.set(0,0,0);stk=null;inp.x=inp.y=0;stI.style.transform='';$('hud').classList.remove('on');$('cook').classList.add('on');
  const a=Math.atan2(pos.x-KX,pos.z-KZ);S.ca=a;pos.set(KX+Math.sin(a)*3.9,.16,KZ+Math.cos(a)*3.9);head=a+Math.PI;sfx.fire();for(const s of S.stack)pl.tray.remove(s.m);S.stack.forEach((s,i)=>{s.f=0;s.m.scale.setScalar(1);scene.add(s.m);s.d=i*.12;});nextCook();}
function nextCook(){ck.w=[.24,.2,.16][ck.i]-S.day*.008;ck.z=.42+Math.random()*(.5-ck.w);ck.x=0;ck.dir=1;ck.sp=.78+ck.i*.22+S.day*.05;$('cStep').textContent=STEP[ck.i];$('cHint').textContent=HINT[ck.i];$('cZone').style.left=ck.z*100+'%';$('cZone').style.width=ck.w*100+'%';}
function tapCook(){if(S.mode!=='cook'||ck.wait>0)return;const c=ck.z+ck.w/2,e=Math.abs(ck.x-c)/(ck.w/2);let p,t;if(e<.32){p=1;t='SEMPURNA!';}else if(e<=1){p=.72;t='ENAK!';}else if(ck.x>c){p=.2;t='GOSONG!';}else{p=.3;t='MENTAH!';}ck.pts.push(p);$('cStep').textContent=t;ck.wait=.75;if(p>.5){sfx.sizzle();sfx.pick();}else sfx.bad();if(p===1){boom(KX,9,KZ,.55);S.flare=1;buzz(30);}puff(KX,2.4,KZ,p>.5?34:16,p>.5?['#FF8A1F','#FFD43B','#fff']:['#555','#333'],{sp:2.5,up:6,size:.42,r:1.2});if(!calm)S.shake=.2;}
$('bCook').addEventListener('pointerdown',e=>{e.preventDefault();ac();tapCook();});$('bCook').addEventListener('keydown',e=>{if(e.code==='Space'||e.code==='Enter'){e.preventDefault();if(!e.repeat)tapCook();}});
function cookTick(dt){S.t+=dt;
  S.stack.forEach((s,i)=>{s.d-=dt;if(s.d<0)s.f=Math.min(1,s.f+dt*1.6);const a=i/S.stack.length*TAU+S.t*1.6*s.f,r=s.f*1.1;_v.set(KX+Math.sin(S.ca)*3.9*(1-s.f)+Math.cos(a)*r,1.9+Math.sin(s.f*Math.PI)*2.2+(s.f>=1?.15+Math.abs(Math.sin(S.t*5+i))*.5:0),KZ+Math.cos(S.ca)*3.9*(1-s.f)+Math.sin(a)*r);s.m.position.copy(_v);});
  if(Math.random()<.6)puff(KX,.9,KZ,1,['#FF8A1F','#FFD43B','#E0301E'],{r:2.6,sp:.5,up:2,g:-2,life:.5,size:.5});
  if(ck.wait>0){ck.wait-=dt;if(ck.wait<=0){ck.i++;if(ck.i>2)endCook();else nextCook();}}else{ck.x+=ck.dir*ck.sp*dt;if(ck.x>1){ck.x=1;ck.dir=-1;}if(ck.x<0){ck.x=0;ck.dir=1;}$('cNd').style.left=ck.x*100+'%';}
  const tall=innerWidth<innerHeight,a=S.ca+1.15,R0=tall?11.6:9,k=1-Math.exp(-5*dt),mx=KX+Math.sin(S.ca)*1.5,mz=KZ+Math.cos(S.ca)*1.5;camPos.lerp(_v.set(mx+Math.sin(a)*R0,5.6,mz+Math.cos(a)*R0),k);look.lerp(_v.set(mx,tall?-.4:.9,mz),k);cam.position.copy(camPos);if(S.shake>0){S.shake-=dt;cam.position.y+=(Math.random()-.5)*S.shake;}cam.lookAt(look);
  pl.RA.rotation.set(-1.5+Math.sin(S.t*9)*.3,0,.2);pl.g.position.copy(pos);pl.g.rotation.y=head;pl.tq.position.y=ck.wait>0?.2:0;pl.LA.rotation.set(-1.1,0,-.3);pl.sh.position.set(pos.x,.2,pos.z);}
let dishSp=null;
function endCook(){S.cook=ck.pts.reduce((a,b)=>a+b,0)/3;for(const s of S.stack)scene.remove(s.m);S.stack=[];S.phase='antar';S.mode='run';$('cook').classList.remove('on');$('hud').classList.add('on');S.yaw=S.ca+Math.PI;S.cd=undefined;S.inv=1.2;
  if(!dishSp){dishSp=new T.Group();dishSp.add(new Kit().add(cyl(.42,.3,.08,20),'#fff',[0,.08,0],{o:.03}).add(sph(.32,14,10),'#E8A23A',[0,.12,0],{o:.03,s:[1,.7,1]}).add(sph(.1,8,6),'#C8372D',[.12,.32,.1],{o:.02}).add(sph(.1,8,6),'#4CA64F',[-.12,.3,.06],{o:.02}).add(sph(.09,8,6),'#fff',[0,.33,-.12],{o:.02}).build());pl.tray.add(dishSp);}dishSp.visible=true;
  // jauhkan motor biar nggak ketabrak pas keluar dapur
  drawNeed();sfx.good();msg('ANTAR!');talk(D().boss?'Antar ke Ibu di lapangan!':D().run?'Kenyang jalan-jalan. Kejar!':'Antar ke Kenyang sebelum pingsan!');}

/* ---------- hasil ---------- */
const show=(...ids)=>{for(const s of document.querySelectorAll('.scr'))s.classList.toggle('on',ids.includes(s.id));$('hud').classList.toggle('on',S.mode==='run'||S.mode==='ruang');$('hud').classList.toggle('jel',!!S.jel);$('hud').classList.toggle('dlm',S.mode==='ruang');};
function ibuSays(n){return n>=9.6?'Ini... kayak masakan Ibu waktu muda. Tapi jangan geer dulu.':n>=8.6?'Enak. Nambah sedikit boleh? Sedikit aja. Yang penuh.':n>=7.4?'Lumayan. Tapi dapurnya siapa yang beresin?':n>=6?'Boleh. Garamnya ketinggalan di hati ya?':'Ibu makan kok. Tapi pelan-pelan, sambil minum.';}
function win(){S.mode='result';const d=D(),kf=S.krpN?clamp(S.krp/(S.krpN*.45)):0,tf=clamp(S.time/d.time/.42);let n=5.1+2.3*tf+1.9*S.cook+.7*kf-.4*S.hits;n=clamp(Math.round(n*10)/10,1,10);S.score=n;
  sfx.win();puff(kpos.x,kpos.y+1.6,kpos.z,60,['#FFD43B','#C8372D','#fff','#3E86A8','#4CA64F'],{sp:6,up:9,life:1.8,size:.34});S.vic=0;S.glide=0;glide.scale.setScalar(.0001);pl.g.scale.set(1,1,1);S.fwT=.1;buzz([30,50,30,50,80]);dishSp.visible=false;pl.tray.visible=false;$('hud').classList.remove('on');music(d.boss?'tema':mus);
  // pilih sisi kamera yang nggak ketutup bangunan
  {const dx=pos.x-kpos.x,dz=pos.z-kpos.z,l=Math.hypot(dx,dz)||1,mx=(pos.x+kpos.x)/2,mz=(pos.z+kpos.z)/2;let bs=-1;for(const g of[1,-1])for(const w of[0,.6,-.6,1.1,-1.1]){const a=Math.atan2(dz/l*g,-dx/l*g)+w;let q=0;for(;q<7;q+=.5){const x=mx+Math.sin(a)*q,z=mz+Math.cos(a)*q;if(colliders.some(c=>c.top>1.4&&x>c.x0-.5&&x<c.x1+.5&&z>c.z0-.5&&z<c.z1+.5))break;}if(q-Math.abs(w)*.4>bs){bs=q-Math.abs(w)*.4;S.va=a;S.vd=Math.min(6.2,Math.max(2.5,q-.5));}}}track('level_complete',{day:S.day+1,score:n});
  setTimeout(()=>{if(S.mode!=='result')return;result();},1500);}
function commit(){const o=save.best[S.day]||0;if(S.score>o)save.best[S.day]=S.score;save.open=Math.max(save.open,Math.min(7,S.day+2));store();}
const star=(on,i)=>`<svg viewBox="0 0 100 100" class="${on?'on':''}" style="animation-delay:${i*.24}s"><path d="M50 6 L63 36 L95 39 L71 61 L78 93 L50 76 L22 93 L29 61 L5 39 L37 36 Z" fill="${on?'#FFD43B':'#D9CFBE'}" stroke="#1F1A17" stroke-width="7" stroke-linejoin="round"/></svg>`;
function result(){const d=D();S.st0=allStars();commit();$('rDay').textContent='HARI '+(S.day+1);$('rFace').innerHTML=R.ibu({mood:S.score>=7.4?'smile':'flat'});$('rNum').textContent=fmt(S.score);$('rSay').textContent=ibuSays(S.score);const st0=stars(S.score);$('rStar').innerHTML=[1,2,3].map(i=>star(i<=st0,i)).join('');for(let i=0;i<st0;i++)setTimeout(()=>sfx.combo(4+i*4),250+i*260);{const n=allStars(),h=HATS.findIndex(q=>q.s>S.st0&&q.s<=n);$('rNew').classList.toggle('hide',h<0);if(h>0){$('rNew').textContent='Kostum baru: '+HATS[h].n+'!';save.hat=h;store();setHat(h);}}
  $('rList').innerHTML=[['Sisa waktu',Math.max(0,Math.round(S.time))+' dtk'],['Masakan',S.cook>.9?'Sempurna':S.cook>.65?'Enak':'Gosong dikit'],['Kerupuk',S.krp],['Kena sial',S.hits+'x']].map(r=>`<li><span>${r[0]}</span><b>${r[1]}</b></li>`).join('');
  $('rQuiz').innerHTML=`<strong>Mitos atau fakta? Bonus 0,3</strong><p>${d.q}</p><div class="two"><button data-a="0">MITOS</button><button data-a="1">FAKTA</button></div>`;
  $('rQuiz').querySelectorAll('button').forEach(b=>b.onclick=()=>{const ok=(b.dataset.a==='1')===d.a;track('quiz',{day:S.day+1,ok});if(ok){S.score=clamp(Math.round((S.score+.3)*10)/10,1,10);$('rNum').textContent=fmt(S.score);commit();sfx.good();}else sfx.bad();$('rQuiz').innerHTML=`<strong>${ok?'Bener!':'Yah, kejebak.'} Ini ${d.a?'FAKTA':'MITOS'}.</strong><p class="ans">${d.why}</p>`;});
  $('aEp').textContent=d.epT;$('aEp').href=d.ep?yt(d.ep):CFG.channel+'/videos';$('bNext').textContent=S.day<6?'HARI '+(S.day+2)+': '+DAYS[S.day+1].dish.toUpperCase():'LIHAT NILAI AKHIR';if(window.__HOLD)return;show('res');$('res').firstElementChild.scrollTop=0;}
function fail(){S.mode='fail';music('');sfx.lose();$('fFace').innerHTML=D().boss?R.ibu({mood:'flat'}):R.kenyang({mouth:'faint'});$('fail').querySelector('h2').textContent=D().boss?'Ibu keburu masak sendiri!':'Kenyang pingsan!';$('fTxt').textContent=S.phase==='ambil'?`Kurang ${S.items.filter(i=>!i.trap).length} bahan lagi. Sikat cabai biar ngebut!`:S.phase==='masak'?'Bahannya udah lengkap, tinggal masak!':'Dikit lagi sampai, Chef!';track('level_fail',{day:S.day+1});$('bCont').classList.toggle('hide',!!S.contd);show('fail');}
function cont(){S.contd=1;S.hits++;S.time=30;S.warn=0;$('hBar').style.background='#5BB450';S.mode='run';S.inv=2;music(D().boss?'boss':'dapur');show();msg('AYO, CHEF!',1.2);}
function finale(){S.mode='fin';const v=DAYS.map((_,i)=>save.best[i]||0),a=v.reduce((x,y)=>x+y,0)/7;$('nFace').innerHTML=R.wajan({pose:'cheer',eyes:'happy'})+R.ibu()+R.kenyang({mouth:'happy'});$('nAvg').textContent=fmt(a);$('nSay').textContent='Rata-rata dari Ibu. '+(a>=8.6?'Resmi boleh pakai dapur Ibu.':a>=7.4?'Boleh pakai dapur Ibu, asal cuci piring.':'Ulang lagi, ya. Dari telur.');$('nSeven').innerHTML=v.map(x=>`<div>${x?fmt(x):'-'}</div>`).join('');$('aSub').href=CFG.channel;track('game_complete',{avg:a});sfx.win();show('fin');}

/* ================= IKLAN CHANNEL CHEF WAJAN ================= */
const IKL=[...DAYS.filter(d=>d.ep).map(d=>({t:d.epT.replace('Tonton: ',''),u:yt(d.ep),ic:d.need[0]})),{t:'Episode baru tiap minggu',u:CFG.channel+'/videos',ic:'kerupuk'}],ikT=cnv(1024,576,()=>{}),ikI={};let ikN=-1,ikNow=0;
async function ikSiap(){for(const[k,v]of[['w',R.wajan({pose:'cheer',eyes:'happy'})],['k',R.kenyang({mouth:'happy'})]]){const im=new Image(),q=v.match(/viewBox="([\d.\- ]+)"/),[,,w,h]=q?q[1].split(' ').map(Number):[0,0,100,140];im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent((/xmlns=/.test(v)?v:v.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')).replace('<svg ',`<svg width="${w*3}" height="${h*3}" `));await im.decode().catch(()=>{});ikI[k]={im,r:w/h};}}
function ikGambar(){const e=IKL[ikNow],g=ikT.image.getContext('2d'),C=[['#C8372D','#FF8A3C'],['#24407A','#3EA6C8'],['#7A2E62','#E8638C'],['#1F6B4C','#6CC04A']][ikNow%4],W=1024,H=576;const q=g.createLinearGradient(0,0,W,H);q.addColorStop(0,C[0]);q.addColorStop(1,C[1]);g.fillStyle=q;g.fillRect(0,0,W,H);
  g.save();g.translate(790,330);g.globalAlpha=.2;g.fillStyle='#fff';for(let i=0;i<12;i++){g.rotate(TAU/12);g.beginPath();g.moveTo(0,0);g.lineTo(-90,-800);g.lineTo(90,-800);g.fill();}g.restore();
  const put=(k,x,y,h)=>{const o=ikI[k];if(o&&o.im.naturalWidth)try{g.drawImage(o.im,x-h*o.r/2,y-h,h*o.r,h);}catch(_){}};put('k',930,566,210);put('w',780,570,430);if(texIng[e.ic])g.drawImage(texIng[e.ic].image,560,384,170,170);
  g.lineJoin='round';g.textAlign='left';g.textBaseline='middle';g.font='900 44px Inter,system-ui,sans-serif';g.fillStyle='#FFD43B';g.strokeStyle='#1F1A17';g.lineWidth=12;g.strokeText('TONTON CHEF WAJAN',46,66);g.fillText('TONTON CHEF WAJAN',46,66);
  const ws=e.t.toUpperCase().split(' '),L=[''];g.font='900 88px Inter,system-ui,sans-serif';for(const w of ws){const t=(L[L.length-1]+' '+w).trim();if(g.measureText(t).width>560&&L[L.length-1])L.push(w);else L[L.length-1]=t;}const f=L.length>3?70:88;g.font=`900 ${f}px Inter,system-ui,sans-serif`;g.lineWidth=20;L.forEach((t,i)=>{const y=166+i*f*1.06;g.strokeText(t,46,y);g.fillStyle='#fff';g.fillText(t,46,y);});
  g.fillStyle='#FFD43B';g.lineWidth=9;g.beginPath();g.roundRect(46,464,430,82,41);g.fill();g.stroke();g.fillStyle='#1F1A17';g.beginPath();g.moveTo(84,482);g.lineTo(124,505);g.lineTo(84,528);g.fill();g.font='900 40px Inter,system-ui,sans-serif';g.fillText('DI YOUTUBE',146,508);g.lineWidth=18;g.strokeRect(0,0,W,H);ikT.needsUpdate=true;}
const ikM=new T.MeshBasicMaterial({map:ikT,fog:false}),LYR=[];
// layar besar di pinggir jalan
{const k=new Kit(),A=[[KX-11.2,KZ-6.6,Math.PI/4],[-1.5*P-6.9,-.5*P+.6,Math.PI/2],[P+4.6,-P+4.7,-Math.PI/4*3+Math.PI],[-P-4.7,P+4.7,Math.PI/4*3]];for(const[x0,z0,ry]of A){let x=x0,z=z0;if(!free(x,z,.5)){let b=1e9;for(let a=-6;a<=6;a++)for(let c=-6;c<=6;c++)if(free(x0+a*.5,z0+c*.5,.6)&&a*a+c*c<b){b=a*a+c*c;x=x0+a*.5;z=z0+c*.5;}}
  const q=(u,y,v)=>[x+u*Math.cos(ry)+v*Math.sin(ry),y,z-u*Math.sin(ry)+v*Math.cos(ry)],o={r:[0,ry,0],o:.05};k.add(cyl(.2,.26,3.2,10),'#8D8595',q(0,1.6,0),o).add(box(5.5,3.25,.3),'#1F1A17',q(0,4.7,0),{...o,o:.07}).add(box(5.5,.22,.5),'#FFD43B',q(0,6.4,.05),o);const m=new T.Mesh(new T.PlaneGeometry(5.2,2.93),ikM);m.position.set(...q(0,4.7,.17));m.rotation.y=ry;scene.add(m);const m2=m.clone();m2.position.set(...q(0,4.7,-.17));m2.rotation.y=ry+Math.PI;scene.add(m2);LYR.push({x,z});colliders.push({x0:x-.3,x1:x+.3,z0:z-.3,z1:z+.3,top:8,kind:'tiang'});}
  scene.add(k.build());for(let i=0;i<GN;i++)for(let j=0;j<GN;j++)for(const l of LYR)if(Math.hypot(GO+i-l.x,GO+j-l.z)<.95)okG[i*GN+j]=0;}
// balon zeppelin
const zep=new T.Group();{const k=new Kit().add(sph(1,22,14),'#FFD43B',[0,0,0],{s:[6.4,1.9,1.9],o:.1}).add(box(1.6,.12,2.6),'#C8372D',[-5.6,0,0],{o:.07}).add(box(1.6,2.6,.12),'#C8372D',[-5.6,0,0],{o:.07}).add(box(2.6,.8,1),'#A06F3A',[.4,-2.15,0],{o:.07});for(let i=0;i<4;i++)k.add(box(.4,.36,1.04),'#FFE58A',[-.5+i*.62,-2.1,0],{o:0,lit:1});zep.add(k.build());const t=cnv(1024,200,g=>{g.fillStyle='#C8372D';g.fillRect(0,0,1024,200);g.lineWidth=14;g.strokeStyle='#1F1A17';g.strokeRect(0,0,1024,200);g.font='900 104px Inter,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=20;g.strokeText('TONTON CHEF WAJAN',512,106,960);g.fillStyle='#fff';g.fillText('TONTON CHEF WAJAN',512,106,960);});
  for(const s of[1,-1]){const m=new T.Mesh(new T.PlaneGeometry(8.6,1.68),new T.MeshBasicMaterial({map:t}));m.position.set(.3,-.1,s*2.02);m.rotation.y=s>0?0:Math.PI;zep.add(m);}scene.add(zep);}
let ikC=0;function iklanTick(dt){ikC-=dt;if(ikC<=0){ikC=5;ikNow=(ikNow+1)%IKL.length;ikGambar();}const a=vt*.05+2.2;zep.position.set(Math.cos(a)*34,19+Math.sin(vt*.6)*.6,Math.sin(a)*34);zep.rotation.y=-a-Math.PI/2;zep.visible=S.mode!=='cook';}
function tonton(dari){const e=IKL[ikNow];S.beku=1;inp.x=inp.y=0;stk=null;$('tvJ').textContent=e.t;$('tvG').getContext('2d').drawImage(ikT.image,0,0,640,360);const a=$('tvA');a.href=e.u;a.onclick=()=>track('watch_click',{from:dari,ep:e.t});track('promo_open',{from:dari});$('tv').classList.add('on');}

/* ================= JELAJAH KOTA ================= */
const PINTU='<svg viewBox="0 0 100 100"><rect x="22" y="8" width="56" height="84" rx="8" fill="#C8372D" stroke="#1F1A17" stroke-width="7"/><rect x="33" y="20" width="34" height="30" fill="#FFE58A" stroke="#1F1A17" stroke-width="5"/><circle cx="67" cy="62" r="5" fill="#FFD43B" stroke="#1F1A17" stroke-width="3"/></svg>';
let aksi=null;const setAksi=a=>{if((aksi&&aksi.k)===(a&&a.k)){aksi=a;return;}aksi=a;const b=$('act');b.classList.toggle('on',!!a);if(a){b.textContent=a.t;sfx.tick();}};
function pakaiAksi(){if(aksi&&!S.beku){const a=aksi;ac();a.f();}}
$('act').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pakaiAksi();});
// pintu yang depannya kosong
const PT=doors.filter(d=>free(clamp(d.x+d.nx*.2,-LIM,LIM),clamp(d.z+d.nz*.2,-LIM,LIM),.1)||Math.abs(d.x)>HALF+2||Math.abs(d.z)>HALF+2).filter(d=>!colliders.some(c=>c.kind!=='gedung'&&c.kind!=='atap'&&d.x+d.nx*.5>c.x0-.3&&d.x+d.nx*.5<c.x1+.3&&d.z+d.nz*.5>c.z0-.3&&d.z+d.nz*.5<c.z1+.3));
const PTi=(()=>{const g=new T.ShapeGeometry((()=>{const s=new T.Shape();s.moveTo(0,-.5);s.lineTo(.42,.05);s.lineTo(.17,.05);s.lineTo(.17,.5);s.lineTo(-.17,.5);s.lineTo(-.17,.05);s.lineTo(-.42,.05);return s;})()),m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide}),PT.length);m.frustumCulled=false;for(let i=0;i<PT.length;i++)m.setColorAt(i,new T.Color('#FFD43B'));scene.add(m);return m;})();
const KCG=[],KP=[[roofs[1][0]+2,roofs[1][1],roofs[1][2]-2],[roofs[5][0]-2,roofs[5][1],roofs[5][2]-2],[roofs[8][0]+2,roofs[8][1],roofs[8][2]+2],[roofs[11][0]-2,roofs[11][1],roofs[11][2]+2],[-1.5*P-4.6,.12,-.5*P-6.4],[KX+7.8,.02,KZ-7.6],[LIM-.6,.02,LIM-.8],[-LIM+.8,.02,-LIM+.6]];
function kucing(){KP.forEach((p,i)=>{const c=makeCat();c.i=i;c.dpt=(save.kcg|0)>>i&1;c.g.position.set(...p);c.sh.position.set(p[0],p[1]+.05,p[2]);KCG.push(c);});}
function hudJel(){$('nStk').textContent=bit(save.toko)+'/16';$('nKcg').textContent=bit(save.kcg)+'/8';}
const baru=d=>!((save.toko|0)>>d.type&1);
let tjT=0,tj=null;
function tujuJel(){if(!tj||vt-tjT>.5||vt<tjT){tjT=vt;let b=null,bd=1e9;for(const d of PT)if(baru(d)){const q=Math.hypot(d.x-pos.x,d.z-pos.z)-(tj&&tj.d===d?4:0);if(q<bd){bd=q;b=d;}}tj=b?{p:new T.Vector3(b.x,0,b.z),h:2.9,d:b}:{p:new T.Vector3(MEJ[0],0,MEJ[1]+1.8),h:2.4};}return tj;}
const OBR=[['Assalamualaikum, Chef!','Sarungnya baru. Keren ya?','Catur di lapangan yuk!'],['Pasarnya rame banget!','Tomatnya murah hari ini.','Kenyang lewat, dagangan habis!'],['Bentar, Chef, lagi balas chat.','Fotoin dong, Chef!','Sinyalnya di sini kenceng.'],['Bobanya kenyal banget!','Udah coba Es Teh Jumbo?','Atapnya bagus buat foto.'],['Mampir, mampir!','Hangat, baru diangkat!','Buat Chef, gratis lihat-lihat.'],['Chef! Balonku mirip Kenyang!','Aku nemu kucing oren di atap!','Lompat di trampolin yuk!'],['Cucu Nenek lapar, ya?','Dulu di sini sawah semua.','Hati-hati nyebrang, Nak.'],['Paket! Eh, salah orang.','Numpang tanya, Rumah Ibu mana?','Macetnya cuma di sini doang.'],['Kakek Skak itu jago, lho.','Batiknya cocok buat kondangan.','Jamnya beneran nyala, Chef.'],['Es krimku mau jatuh!','Komidi putarnya ayam semua!','Kenyang lucu banget!'],['Mau request lagu, Chef?','Jreng jreng... laper.','Lagunya judulnya "Diaduk".'],['Excuse me, sate where?','Kotanya cantik sekali!','Saya mau makan semuanya.']];
let bub=null;function balon2(p,t){bub={p,t:2.8};p.say=2.8;$('bub').textContent=t;$('bub').classList.add('on');}
function bubTick(dt,h=2){const e=$('bub');if(!bub){return;}bub.t-=dt;if(bub.t<=0){bub=null;e.classList.remove('on');return;}_v.set(bub.p.x,bub.p.y+h,bub.p.z).project(cam);e.style.opacity=_v.z>1?0:1;e.style.transform=`translate(${clamp((_v.x*.5+.5)*innerWidth,110,innerWidth-110).toFixed(0)}px,${clamp((-_v.y*.5+.5)*innerHeight,150,innerHeight*.8).toFixed(0)}px) translate(-50%,-100%)`;}
function jelTick(dt){let a=null,bd=1.75;for(const d of PT){const q=Math.hypot(d.x-pos.x,d.z-pos.z);if(q<bd&&pos.y<1.2){bd=q;a={k:'d'+d.b+d.type,t:'MASUK',f:()=>masuk(d)};}}
  if(!a&&pos.y<2&&!(S.glide>0))for(const l of LYR)if(Math.hypot(pos.x-l.x,pos.z-l.z)<3.4)a={k:'yt',t:'TONTON',f:()=>tonton('layar')};
  if(!a&&Math.hypot(pos.x-MEJ[0],pos.z-MEJ[1])<3)a={k:'cat',t:'MAIN CATUR',f:()=>mulaiCatur('jel')};setAksi(a);
  for(const c of KCG){const p=c.g.position,q=Math.hypot(p.x-pos.x,p.z-pos.z);c.g.rotation.y+=angd(Math.atan2(pos.x-p.x,pos.z-p.z),c.g.rotation.y)*.08;c.g.position.y=KP[c.i][1]+(q<5?Math.abs(Math.sin(vt*6))*.14:0);c.L.forEach((f,i)=>f.rotation.x=i<2?0:-.9);if(q<1.4&&Math.abs(p.y-pos.y)<1.2&&!c.dpt){c.dpt=1;save.kcg=(save.kcg|0)|1<<c.i;store();hudJel();sfx.cat();sfx.good();buzz(30);msg('MEONG!',1.2);talk(bit(save.kcg)>=8?'Semua kucing ketemu! Kostum baru: Telinga Oren.':`Kucing oren ketemu! ${bit(save.kcg)} dari 8.`,3);puff(p.x,p.y+.8,p.z,24,['#FF5C7A','#FFC9D6','#fff'],{sp:3,up:5});}}
  if(!bub){let b=null,m=2.3;for(const p of WAR.all){if(p.cd>vt)continue;const q=Math.hypot(p.x-pos.x,p.z-pos.z);if(q<m&&Math.abs(p.y-pos.y)<1.6){m=q;b=p;}}if(b){b.cd=vt+9;b.n=((b.n===undefined?Math.floor(b.ph*3):b.n)+1)%3;balon2(b,OBR[b.t][b.n]);tone(300+b.t*30,.06,'triangle',.1);tone(360+b.t*30,.06,'triangle',.1,0,.08);}}
  bubTick(dt);
  PT.forEach((d,i)=>{const n=baru(d),b=n?1:.55;_e.set(0,Math.atan2(d.nx,d.nz),0);_q.setFromEuler(_e);_m.compose(_v.set(d.x-d.nx*.35,2.95+Math.sin(vt*4+i)*.1,d.z-d.nz*.35),_q,_v2.set(b,b,b));PTi.setMatrixAt(i,_m);PTi.setColorAt(i,cW.set(n?'#FFD43B':'#8ED46F'));});PTi.instanceMatrix.needsUpdate=PTi.instanceColor.needsUpdate=true;}
const cW=new T.Color();
function jelajah(){S.jel=1;JEL.sky=save.sky===undefined?1:save.sky;setup(1);S.mode='run';S.cd=undefined;S.hits=0;pl.g.visible=pl.sh.visible=true;if(dishSp)dishSp.visible=false;$('talk').classList.remove('on');talkT=0;mkId='';show();music('tema');msg('JELAJAH KOTA!',1.6);talk('Ikuti jejak kuning ke pintu. Cari 16 stiker dan 8 kucing oren!',4.5);track('explore_start',{});last=performance.now();}
function tirai(f){const t=$('tirai');t.classList.add('on');S.beku=1;setTimeout(()=>{f();t.classList.remove('on');S.beku=0;},window.__STOP?0:260);}

/* ---------- ruangan ---------- */
const rsc=new T.Scene();rsc.background=new T.Color('#2A1A52');let RG=null,HS=[],RC=[],stkr=null,own=null,rT=null,RK=[];
const legK=(k,t)=>{for(const e of[-.12,.12])k.add(cyl(.085,.07,.42,6),LEGC[t],[e,.29,0],{o:.02}).add(box(.15,.1,.26),INK,[e,.08,.05],{o:.02});return k;};
const orangG=t=>legK(orang(t),t).build();
const buang=g=>g.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material&&m.material!==ikM&&m.material.map&&m.material.own){m.material.map.dispose();m.material.dispose();}});
function masuk(d){if(S.beku)return;sfx.pick();tirai(()=>{S.dari=[clamp(d.x+d.nx*.5,-LIM,LIM),clamp(d.z+d.nz*.5,-LIM,LIM),Math.atan2(d.nx,d.nz)];bangun(d.type,d);DLM=1;COL=RC;S.mode='ruang';bub=null;$('bub').classList.remove('on');setAksi(null);rsc.add(pl.g,pl.sh,pM);pos.set(0,0,3.3);vel.set(0,0,0);head=Math.PI;S.inv=0;S.glide=0;S.fall=0;S.boost=0;glide.scale.setScalar(.0001);S.t0=S.t;$('talk').classList.remove('on');$('msg').classList.remove('on');talkT=msgT=0;show();track('enter_shop',{shop:SHOPS[d.type].n});});}
function keluar(diam){DLM=0;COL=colliders;scene.add(pl.g,pl.sh,pM,ky.g,ky.sh,ib.g,ib.sh);ky.g.scale.setScalar(1);if(RG){rsc.remove(RG);buang(RG);RG=null;}bub=null;$('bub').classList.remove('on');setAksi(null);if(diam)return;const q=S.dari;pos.set(q[0],.05,q[1]);vel.set(0,0,0);head=q[2];S.yaw=head;S.cd=undefined;S.mode='run';S.inv=1;S.hits=0;kpos.set(MEJ[0],.1,MEJ[1]-1.75);ky.g.visible=ky.sh.visible=true;ib.g.visible=ib.sh.visible=false;place();show();}
const own_=t=>[4,0,8,7,3,1,6,3,6,8,1,2,3,4][t];
function bangun(ty,d){RG=new T.Group();rsc.add(RG);HS=[];RC=[];RK=[];const S0=SHOPS[ty],k=new Kit(),r=rng(ty*77+Math.round(d.x*3+d.z*7)),W=5.5,Dd=4.5,H=4.4,L=[];
  const tex=(w,h,f)=>{const m=new T.MeshBasicMaterial({map:cnv(w,h,f)});m.own=1;return m;},pln=(w,h,m,x,y,z,ry,rx=0)=>{const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.set(rx,ry,0);RG.add(p);return p;};
  pln(2*W,H,tex(1100,440,g=>drawWall(g,ty,0)),0,H/2,-Dd,0);pln(2*Dd,H,tex(900,440,g=>{g.scale(900/1100,1);drawWall(g,ty,1);}),-W,H/2,0,Math.PI/2).material.color.set('#EADCF0');pln(2*Dd,H,tex(900,440,g=>{g.scale(900/1100,1);drawWall(g,ty,2);}),W,H/2,0,-Math.PI/2).material.color.set('#F6E9E0');
  pln(2*W,2*Dd,tex(704,576,g=>{const A=['#E9C08A','#F3E3C8','#D9B7A0','#C9D6D0'][ty%4],B=['#C98F55','#C96A5A','#A9785E','#7FA39A'][ty%4];if(ty%2)for(let y=0;y<9;y++)for(let x=0;x<11;x++){g.fillStyle=(x+y)%2?A:B;g.fillRect(x*64,y*64,64,64);g.strokeStyle='rgba(30,20,20,.35)';g.lineWidth=2;g.strokeRect(x*64,y*64,64,64);}else for(let y=0;y<18;y++){g.fillStyle=y%3?A:'#DDB27C';g.fillRect(0,y*32,704,32);g.fillStyle='rgba(60,30,10,.4)';g.fillRect(0,y*32,704,3);for(let x=(y*97)%200;x<704;x+=200)g.fillRect(x,y*32,3,32);}}),0,0,0,0,-Math.PI/2);
  const box_=(x,z,w,dd,top,kd='')=>RC.push({x0:x-w/2,x1:x+w/2,z0:z-dd/2,z1:z+dd/2,top,kind:kd}),add=(g,c,p,o={})=>k.add(g,c,p,{o:.035,...o});
  const pt=(t,x,z,ry,y=0,duduk)=>{if(t===6)t=8;const g=orangG(t);g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(KID[t]||1);RG.add(g);RK.push({g,ph:r()*9,y,duduk});return g;};
  for(const[w,x,z,ry]of[[11,0,-Dd,0],[9,-W,0,Math.PI/2],[9,W,0,-Math.PI/2]])pln(w,1.6,tex(256,64,g=>{g.fillStyle=S0.w;g.fillRect(0,0,256,64);for(let q=0;q<16;q++){g.fillStyle=q%2?S0.s:'#FFF1D0';g.fillRect(q*16,34,16,10);}g.fillStyle='rgba(40,10,40,.22)';g.fillRect(0,0,256,34);}),x,H+.8,z,ry);
  pln(11,2.4,tex(64,16,g=>{g.fillStyle='#8B5A2B';g.fillRect(0,0,64,16);}),0,-.02,5.7,0,-Math.PI/2);{const c=pln(11,9.6,tex(352,288,g=>{g.fillStyle='#5A3A2A';g.fillRect(0,0,352,288);for(let y=0;y<288;y+=18){g.fillStyle=y%36?'#6B4632':'#7A5038';g.fillRect(0,y+2,352,14);}}),0,6,0,0,Math.PI/2);}
  for(const z of[-3.2,-1,1.2,3.2])add(box(11,.3,.34),'#A0683A',[0,5.85,z],{o:.04});for(let q=0;q<16;q++){const x=-5+q*.667;L.push([x,5.1-Math.sin(q/15*Math.PI)*.7,-1,BUL[q%4],1.5],[x,5.1-Math.sin(q/15*Math.PI)*.7,1.2,BUL[(q+2)%4],1.5]);}add(box(11.4,.25,.3),'#8B5A2B',[0,H,-Dd+.1]);add(cyl(1.9,1.9,.03,28),S0.s,[0,.02,1],{o:.02});add(cyl(1.6,1.6,.035,28),'#FFE8BE',[0,.025,1],{o:0});add(cyl(1.25,1.25,.04,28),S0.s,[0,.03,1],{o:0});add(box(2,.06,.9),'#7A3B22',[0,.03,4.05]);add(box(1.7,.07,.6),'#C98F45',[0,.035,4.05],{o:0});
  for(const x of[-3.4,0,3.4]){add(cyl(.02,.02,2.4,4),INK,[x,H+.35,-.6],{o:0});add(cyl(.12,.5,.36,10),S0.s,[x,H-1,-.6]);add(sph(.17,8,6),'#FFF3C0',[x,H-1.2,-.6],{o:0,lit:1});L.push([x,H-1.25,-.6,'#FFE08A',3.4]);}
  for(const x of[-5,5]){add(cyl(.34,.26,.5,10),'#C96A3F',[x,.25,3.4]);for(let q=0;q<5;q++)add(sph(.36,7,5),q%2?'#3E8E4E':'#6CC04A',[x+Math.cos(q*1.3)*.22,.75+q*.2,3.4+Math.sin(q*1.3)*.22]);}
  // meja kasir + pemilik
  const cx=-2.4,cz=-2.6;add(box(4.4,1.05,.8),S0.s,[cx,.52,cz],{o:.05});add(box(4.6,.12,1),'#8B5A2B',[cx,1.1,cz],{o:.045});for(let q=0;q<6;q++)add(box(.5,.62,.05),q%2?'#FFF1D0':'#FFD43B',[cx-1.85+q*.74,.5,cz+.41],{o:.015});box_(cx,cz,4.6,1,1.16);
  add(box(.5,.34,.36),'#24282E',[cx+1.7,1.33,cz]);add(box(.4,.12,.03),'#8EF06C',[cx+1.7,1.42,cz+.19],{o:0,lit:1});for(let q=0;q<3;q++)prop(C3,k,ty===15?7:ty,cx-1.6+q*1.05,1.17,cz,.24);
  // benda raksasa
  add(cyl(1.55,1.7,.4,24),'#FFF1D0',[3,.2,-2.5],{o:.05});add(cyl(1.6,1.6,.06,24),'#FFD43B',[3,.4,-2.5],{o:.02});prop(C3,k,ty,3,.44,-2.5,.98);box_(3,-2.5,3,3,2.4,'prop');for(let q=0;q<14;q++){const a=q/14*TAU;L.push([3+Math.cos(a)*1.68,.36,-2.5+Math.sin(a)*1.68,'#FFD98A',.9]);}
  const meja=(x,z,c)=>{add(cyl(.09,.24,.72,8),'#8B5A2B',[x,.36,z]);add(cyl(.8,.8,.09,18),c,[x,.76,z],{o:.04});box_(x,z,1.35,1.35,.82,'meja');};
  const HS_=(x,z,rad,t,f)=>HS.push({x,z,r:rad,t,f});let sp0=[[4.4,.9,.4],[-4.6,.9,-3.6],[-4.6,.9,2.2]];
  if(ty<8||ty===13){for(const[x,z,t]of[[-3.4,1.2,1],[3.3,1.7,5]]){meja(x,z,'#C8372D');prop(C3,k,ty===13?13:ty,x,.82,z,.26);for(const e of[-1,1]){add(cyl(.28,.24,.46,10),'#2F6F8F',[x+e*1.05,.23,z]);if(r()<.85)pt((t+ty+(e>0?4:0))%12,x+e*1.05,z,-e*Math.PI/2,.12,1);}}
    HS_(3,-.6,1.5,'CICIPIN',()=>{const n=(8+Math.random()*1.9).toFixed(1).replace('.',',');sfx.krp();setTimeout(()=>sfx.good(),180);S.sq=1;puff(pos.x,pos.y+1.7,pos.z,18,['#FFD43B','#fff','#C8372D']);talk([`Nilai dari Chef: ${n}/10. Kurang sedikit cinta.`,`${n}/10! Kenyang bakal nangis bahagia.`,`Hmm... ${n}/10. Ibu harus coba ini.`][Math.floor(Math.random()*3)],2.8);});}
  if(ty===13)add(box(2,2.2,.6),'#A0522D',[-4.4,1.1,-4.1]),add(box(1.3,.8,.1),'#FF8A1F',[-4.4,1.2,-3.78],{lit:1});
  if(ty===8){for(const[x,z]of[[-3.3,1.1],[3.3,1.6]]){meja(x,z,'#8B5A2B');for(let i=0;i<6;i++)for(let j=0;j<6;j++)add(box(.17,.03,.17),(i+j)%2?'#7A3B22':'#FFF1D0',[x-.43+i*.17,.83,z-.43+j*.17],{o:0});for(let q=0;q<9;q++)add(cyl(.02,.06,.16,6),q%2?'#F29E38':'#fff',[x-.43+(q*5%6)*.17,.92,z-.43+(q*2%6)*.17],{o:.012});for(const e of[-1,1]){add(cyl(.28,.24,.46,10),'#24282E',[x+e*1.05,.23,z]);pt([0,8,6,2][(x>0?2:0)+(e>0?1:0)],x+e*1.05,z,-e*Math.PI/2,.12,1);}}HS_(3,-.6,1.6,'MAIN CATUR',()=>mulaiCatur('ruang'));}
  if(ty===9){const nt=[392,440,494,523,587,659];for(let q=0;q<6;q++){const x=-4.7+q*1.05;add(lathe([[0,0],[.3,.05],[.44,.26],[.4,.26],[0,.1]],14),['#33333A','#5A5A62','#B5533C'][q%3],[x-.2+.2,2.15-(q%2)*.5+.5,1.2*0-1.2],{r:[Math.PI/2,0,0]});add(cyl(.015,.015,2,4),INK,[x,3.6,-1.2],{o:0});}for(const x of[-3.4,3.4]){add(box(2.2,.1,.8),'#8B5A2B',[x,.9,1.8]);add(box(2,.9,.6),'#C98F45',[x,.45,1.8]);box_(x,1.8,2.2,.9,.95,'peti');for(let q=0;q<3;q++)prop(C3,k,9,x-.7+q*.7,.95,1.8,.3);}
    let i=0;HS_(-1.6,-.9,1.7,'KETOK WAJAN',()=>{const f=nt[[0,2,4,2,3,5,4,1][i++%8]];tone(f,.9,'triangle',.25);tone(f*2.76,.5,'sine',.08);S.shake=.1;puff(-4.7+(i%6)*1.05,2.6,-1.1,6,['#FFD43B','#fff'],{sp:2,up:2});if(i===8)talk('Udah jadi satu lagu, Chef!');});}
  if(ty===10){for(let q=0;q<5;q++){const c=['#7A3B22','#24407A','#C8372D','#2F9A8C','#8E4A9E'][q],x=-4.4+q*.9+(q>2?3.2:0);const m=tex(128,192,g=>{g.fillStyle=c;g.fillRect(0,0,128,192);for(let y=0;y<210;y+=32)for(let u=0;u<140;u+=32)for(const[a,b]of[[0,-8],[0,8],[8,0],[-8,0]]){g.fillStyle='#F6E7C1';g.beginPath();g.ellipse(u+a+(q%2?16*(y/32%2):0),y+b,b?4:8,b?8:4,0,0,7);g.fill();}g.strokeStyle='#E8B12E';g.lineWidth=8;g.strokeRect(4,4,120,184);});m.side=T.DoubleSide;const p=pln(.8,1.9,m,x,2.6,1.4+(q%2)*.4,.25);RK.push({kain:p,ph:q});add(cyl(.02,.02,1,4),INK,[x,4,1.4+(q%2)*.4],{o:0});}add(box(1.5,2.4,.12),'#E8B12E',[4.6,1.3,.9],{r:[0,-1.1,0]});add(box(1.25,2.1,.13),'#BFE8FF',[4.57,1.3,.91],{r:[0,-1.1,0],o:0,lit:1});pt(3,-4.2,2.4,1.4);
    HS_(3.7,1.1,1.7,'COBA KOSTUM',()=>{const o=HATS.map((h,i)=>i).filter(i=>buka(HATS[i])),n=o[(o.indexOf(hat)+1)%o.length];save.hat=n;store();setHat(n);sfx.good();puff(pos.x,pos.y+2,pos.z,20,['#FFD43B','#fff','#E8638C']);talk(o.length>1?HATS[n].n+'! Cocok banget.':'Baru punya satu topi. Kumpulkan bintang dulu, Chef!');});}
  if(ty===11){for(let q=0;q<5;q++){const x=q<3?-4.4+q*1.5:2.6+(q-3)*1.6,z=q<3?1:2;add(box(1.05,1.9,.9),['#4B2AA8','#C8372D','#2F9A8C','#E8792B','#8E4A9E'][q],[x,.95,z]);add(box(1.05,.3,.3),'#FFD43B',[x,1.95,z+.35],{lit:1});add(box(1.05,.12,.4),INK,[x,.86,z+.55]);add(sph(.08,6,5),'#E0301E',[x-.25,1.05,z+.55],{o:.015});add(sph(.05,6,5),'#8EF06C',[x+.15,.95,z+.6],{o:.01});box_(x,z,1.1,1.3,1.95,'mesin');const t=cnv(64,64,()=>{}),m=new T.MeshBasicMaterial({map:t});m.own=1;t.magFilter=T.NearestFilter;pln(.86,.76,m,x,1.4,z+.462,0);RK.push({scr:t,n:q,ph:q*3});if(q%2===0)pt([5,9,2][q/2],x,z+1.25,Math.PI);}
    HS_(3,-.6,1.6,'ADU PENCET',()=>{if(S.adu){S.adu.n++;S.adu.n%2?sfx.tick():sfx.krp();msg(S.adu.n+'!',.5);S.shake=.06;return;}S.adu={n:0,t:5};msg('PENCET SECEPATNYA!',1);talk('Pencet terus tombolnya! 5 detik!',2);});}
  if(ty===12){for(const[x,z]of[[-3.6,.6],[-3.6,2.3],[3.6,1.2]]){add(box(2.4,2,.5),'#8B5A2B',[x,1,z]);for(let y=0;y<3;y++)for(let q=0;q<9;q++)add(box(.2,.42+(q*y%3)*.05,.3),AW[(q*3+y)%6],[x-1+q*.25,.42+y*.62,z+.16],{o:.012});box_(x,z,2.4,.6,2.05,'rak');}pt(6,1.6,2.6,-2.4);let i=0;HS_(3,-.6,1.6,'BACA BUKU',()=>{const q=DAYS[i++%7];sfx.pick();talk(q.why,4.5);});}
  if(ty===14){add(box(2.6,.5,1),'#E7A3B5',[-3.4,.35,2.3]);add(box(2.6,.8,.3),'#E7A3B5',[-3.4,.8,2.75]);for(const e of[-1.3,1.3])add(box(.3,.7,1.1),'#D98AA2',[-3.4+e,.45,2.3]);box_(-3.4,2.4,2.8,1.1,.62,'terpal');meja(3.3,1.6,'#8B5A2B');prop(C3,k,14,3.3,.82,1.6,.42);for(const e of[-1,1])add(cyl(.28,.24,.46,10),'#C98F45',[3.3+e*1.1,.23,1.6]);HS_(-1.4,-1.1,1.5,'SALIM IBU',()=>{S.krp+=5;$('kNum').textContent=S.krp;sfx.good();puff(-2.4,2.2,-3.2,20,['#FF5C7A','#FFC9D6'],{sp:2,up:3});talk('"Anak baik. Nih, kerupuk lima. Jangan bilang Kenyang."',3);});}
  if(ty===15){add(box(2.6,.35,1.7),'#6FA8DC',[-3.3,.2,2]);add(box(.8,.22,1.2),'#fff',[-4.2,.45,2]);box_(-3.3,2,2.6,1.7,.4,'terpal');add(box(1.1,2.3,1),'#D8E0E6',[4.6,1.15,.8]);add(box(1.12,.05,1.02),INK,[4.6,1.5,.8],{o:0});box_(4.6,.8,1.1,1,2.3);for(let q=0;q<12;q++)add(box(.3,.08,.22),['#C8372D','#FFD43B','#2F6F8F','#fff'][q%4],[-4.5+r()*8.5,.06,.2+r()*3.2],{r:[0,r()*6,0],o:.015});HS_(-1.4,-1.1,1.5,'KASIH KERUPUK',()=>{if(S.krp<1){talk('Kerupuk Chef habis. Kenyang mulai menatap tajam...');return;}S.krp--;$('kNum').textContent=S.krp;sfx.krp();own.lo=1;puff(own.x,1.6,own.z,14,['#FFE9B0','#E0B25A']);talk(['Kriuk! Lagi!','Itu tadi pembuka, kan?','Chef sahabat gue SELAMANYA. Lagi?'][Math.floor(Math.random()*3)]);});}
  // TV: iklan channel
  add(box(.16,1.5,2.5),INK,[-W+.12,2.75,-.7],{o:.05});{const m=pln(2.3,1.3,ikM,-W+.22,2.75,-.7,Math.PI/2);m.name='tv';}
  {const x=4.25,z=-3.45;k.add(box(2.9,1.75,.14).rotateY(-.7),INK,[x,4.25,z],{o:.05});pln(2.65,1.49,ikM,x-.055,4.25,z+.065,-.7);}HS_(-4.3,-.8,1.15,'NONTON',()=>tonton('tv '+S0.n));
  // pemilik
  const ox=cx-.4,oz=cz-.95;if(ty===15){rsc.add(ky.g,ky.sh);ky.g.visible=ky.sh.visible=true;own={x:ox,z:oz+.05,y:.5,ky:1};}else if(ty===14){rsc.add(ib.g,ib.sh);ib.g.visible=ib.sh.visible=true;ib.g.position.set(ox,.1,oz);own={x:ox,z:oz,y:.1,ib:1};}else{const g=pt(own_(ty),ox,oz,0,.16);RK.pop();own={x:ox,z:oz,y:.16,g};}
  let oi=0;HS.unshift({x:ox,z:cz+1.1,r:1.35,t:'NGOBROL',f:()=>{balon2({x:own.x,y:own.y,z:own.z},S0.t[oi++%3]);own.lo=1;tone(320,.07,'triangle',.12);tone(400,.07,'triangle',.12,0,.09);}});
  // stiker
  if((save.toko|0)>>ty&1)stkr=null;else{const p=sp0[(ty+Math.floor(r()*3))%3];if(ty===12||ty===11||ty===10||ty===9||ty===14||ty===15)p.splice(0,3,.2,.9,-.9);const m=new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,map:cnv(256,256,g=>{g.fillStyle='#fff';g.beginPath();for(let q=0;q<24;q++){const a=q/24*TAU,R0=q%2?122:108;g.lineTo(128+Math.cos(a)*R0,128+Math.sin(a)*R0);}g.fill();g.fillStyle=S0.w;g.beginPath();g.arc(128,128,96,0,7);g.fill();g.lineWidth=7;g.strokeStyle='#1F1A17';g.stroke();foodIcon(g,ty,128,128,2.3);})});m.own=1;const s=new T.Mesh(new T.PlaneGeometry(.95,.95),m);s.position.set(...p);RG.add(s);stkr={m:s,p,ty};L.push([p[0],p[1],p[2]-.02,'#FFF3B0',3]);}
  RG.add(k.build());const lp=[],ls=[],lk=[];for(const[x,y,z,h,w]of L){lp.push(x,y,z);ls.push(w);const c=new T.Color(h).convertLinearToSRGB();lk.push(c.r,c.g,c.b);}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(lp,3));G.setAttribute('s',new T.Float32BufferAttribute(ls,1));G.setAttribute('k',new T.Float32BufferAttribute(lk,3));RG.add(new T.Points(G,ptMat));
  S.adu=null;}
function ruangTick(dt){S.t+=dt;S.inv=0;let ix=inp.x+((keys.KeyD||keys.ArrowRight)?1:0)-((keys.KeyA||keys.ArrowLeft)?1:0),iy=inp.y+((keys.KeyW||keys.ArrowUp)?1:0)-((keys.KeyS||keys.ArrowDown)?1:0),l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l;l=1;}if(S.beku)l=ix=iy=0;
  const k=1-Math.exp(-12*dt);vel.x=lerp(vel.x,ix*5.4,k);vel.z=lerp(vel.z,-iy*5.4,k);if(l>.1)head+=angd(Math.atan2(ix,-iy),head)*(1-Math.exp(-14*dt));
  if(inp.j){inp.j=false;if(onG&&!S.beku){vel.y=8;onG=false;sfx.jump();}}const oy=pos.y;pos.x+=vel.x*dt;pos.z+=vel.z*dt;vel.y-=22*dt;pos.y+=vel.y*dt;pushOut(pos,.42,Math.max(oy,pos.y));const[gy,gk]=ground(pos.x,pos.z,oy);if(pos.y<=gy&&vel.y<=0){S.sq=vel.y<-6?1:0;pos.y=gy;if(gk==='terpal'){vel.y=10;onG=false;sfx.bounce();msg('BOING!',.5);}else{vel.y=0;onG=true;}}else if(pos.y>gy+.05)onG=false;
  animP(dt);const tall=innerWidth<innerHeight,q=1-Math.exp(-6*dt);_v.set(clamp(pos.x*.72,-2.7,2.7),tall?4.3:4,pos.z*.45+(tall?7.7:6.8));_v2.set(clamp(pos.x*.8,-2.9,2.9),tall?1.75:1.5,pos.z*.45-2.2);if(S.t-S.t0<.05){camPos.copy(_v);look.copy(_v2);}camPos.lerp(_v,q);look.lerp(_v2,q);cam.fov=tall?66:54;cam.updateProjectionMatrix();cam.position.copy(camPos);if(S.shake>0){S.shake-=dt;cam.position.y+=(Math.random()-.5)*S.shake*.6;}cam.lookAt(look);
  for(const o of RK){if(o.g){o.g.position.y=o.y+Math.abs(Math.sin(S.t*2.4+o.ph))*.05;o.g.rotation.z=Math.sin(S.t*2+o.ph)*.05;}if(o.kain)o.kain.rotation.x=Math.sin(S.t*1.6+o.ph)*.08;if(o.scr&&(o.f=(o.f||0)+dt)>.09){o.f=0;screen(o.scr.image.getContext('2d'),S.t+o.ph,o.n);o.scr.needsUpdate=true;}}
  own.lo=Math.max(0,(own.lo||0)-dt*1.2);const yy=own.y+Math.abs(Math.sin(S.t*(own.lo?11:2.4)))*(own.lo?.3:.05),ha=clamp(angd(Math.atan2(pos.x-own.x,pos.z-own.z),0),-1,1);if(own.ky)kykai(own.x,yy,own.z,ha,0);else if(own.ib){ib.g.position.y=yy;ib.g.rotation.y=ha;ib.sh.position.set(own.x,.12,own.z);}else{own.g.position.y=yy;own.g.rotation.y=ha;}
  if(S.adu){S.adu.t-=dt;if(S.adu.t<=0){const n=S.adu.n,o=save.adu||0;S.adu=null;if(n>o){save.adu=n;store();}sfx.win();msg(n+' PENCETAN!',1.6);talk(n>o?'Rekor baru!':'Rekornya masih '+o+'. Coba lagi!',3);puff(pos.x,2,pos.z,30,['#FFD43B','#C8372D','#7FF0E0'],{sp:5,up:6});}}
  if(stkr){stkr.m.rotation.y=S.t*2.2;stkr.m.position.y=stkr.p[1]+Math.sin(S.t*3)*.1;if(Math.hypot(pos.x-stkr.p[0],pos.z-stkr.p[2])<1.05){const t=stkr.ty;stkr.m.visible=false;stkr=null;save.toko=(save.toko|0)|1<<t;store();hudJel();sfx.win();buzz([20,30,60]);puff(pos.x,pos.y+1.5,pos.z,40,['#FFD43B','#C8372D','#fff','#3E86A8'],{sp:5,up:7});kartu(t);}}
  let a=null,bd=9;if(pos.z>3.55&&Math.abs(pos.x)<1.5&&S.t-S.t0>.8)a={k:'out',t:'KELUAR',f:()=>{if(S.beku)return;sfx.pick();tirai(()=>keluar());}};else for(const h of HS){const q=Math.hypot(h.x-pos.x,h.z-pos.z);if(q<h.r&&q<bd){bd=q;a={k:h.t,t:h.t,f:h.f};}}setAksi(a);bubTick(dt,2.25);}
function gambar(cv,t){const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);foodIcon(g,t,cv.width/2,cv.height/2,cv.width/74);}
function kartu(t){S.beku=1;inp.x=inp.y=0;const n=bit(save.toko),h=SHOPS[t];gambar($('kaGbr'),t);$('kaGbr').style.background=h.w;$('kaNama').textContent=h.k;$('kaIsi').textContent=h.c;$('kaKe').textContent=n>=16?'Album lengkap! Kostum baru: Topi Penjelajah.':`Stiker ${n} dari 16`;track('sticker',{n});setTimeout(()=>{$('kartu').classList.add('on');},window.__STOP?0:500);}
function album(){const g=$('aGrid');g.innerHTML='';SHOPS.forEach((h,i)=>{const ok=(save.toko|0)>>i&1,d=document.createElement('div'),c=document.createElement('canvas');c.width=c.height=120;d.className=ok?'ok':'';d.style.background=ok?h.w:'';if(ok)gambar(c,i);d.append(c,Object.assign(document.createElement('span'),{textContent:ok?h.k:'?'}));g.append(d);});$('aKcg').textContent=`Kucing oren: ${bit(save.kcg)} dari 8`;show('album');}
const catur=makeCatur({T,Kit,box,cyl,sph,lathe,tube,cnv,C3,prop,orangG,makeKenyang,makeWajan,ren,$,R,sfx,tone,store,track,buzz,share,fmt,puff,pM,fP,boom,ptMat,hias:dt=>{fires(dt);parts(dt);if(msgT>0&&(msgT-=dt)<=0)$('msg').classList.remove('on');},save:()=>save,INK,clamp,lerp,TAU,LOD:()=>LOD,
  tutup(dari){scene.add(fP);if(dari==='title'){scene.add(pM);title();}else{(DLM?rsc:scene).add(pM);S.mode=dari==='ruang'?'ruang':'run';S.inv=1;show();music('tema');}},menang(){save.menang=(save.menang|0)+1;const b=save.menang===1;if(b){save.hat=8;setHat(8);}store();return b;}});
function mulaiCatur(dari){inp.x=inp.y=0;stk=null;tirai(()=>{S.mode='catur';show('catur');music('dapur');catur.buka(dari);});}

/* ---------- alur layar ---------- */
function title(){S.mode='title';S.jel=0;S.dari=null;S.beku=0;if(DLM)keluar(1);aksi=null;$('act').classList.remove('on');clearRun();skyFor(1);ib.g.visible=ib.sh.visible=false;ky.g.visible=ky.sh.visible=false;pl.g.visible=false;pl.sh.visible=false;music('tema');show('title');}
function intro(day){S.jel=0;S.dari=null;setup(day);S.mode='intro';pl.g.visible=pl.sh.visible=true;const d=D();if(dishSp)dishSp.visible=false;$('iDay').textContent='HARI '+(day+1);$('iDish').textContent=d.dish;$('iFace').innerHTML=d.boss?R.ibu({mood:'talk'}):R.kenyang();$('iFace').style.display='contents';$('iSay').textContent=d.say;$('iIng').innerHTML=d.need.map(i=>`<div>${R.icon(i)}${R.ING[i][0]}</div>`).join('');$('iTip').textContent=d.tip;music(d.boss?'boss':'dapur');show('intro');}
function begin(){S.mode='run';S.cd=undefined;$('talk').classList.remove('on');talkT=0;show();msg('AMBIL BAHANNYA!',1.6);track('level_start',{day:S.day+1});last=performance.now();}
function pause(){S.md=S.mode;S.mode='pause';$('bSky').classList.toggle('hide',!S.jel||S.md==='ruang');$('bAlb').classList.toggle('hide',!S.jel);show('pause');}function resume(){S.mode=S.md||'run';show();}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(S.mode==='run'||S.mode==='ruang')pause();for(const k in MUS)MUS[k].pause();}else if(S.mode!=='pause')music(mus);});
function days(){$('dGrid').innerHTML=DAYS.map((d,i)=>`<button data-i="${i}" ${i<save.open?'':'disabled'}><span>${i+1}. ${d.dish}</span><span class="st">${save.best[i]?[1,2,3].map(k=>star(k<=stars(save.best[i]),0)).join(''):i<save.open?'Main':'Terkunci'}</span></button>`).join('');$('dGrid').querySelectorAll('button:not([disabled])').forEach(b=>b.onclick=()=>intro(+b.dataset.i));show('days');}
function hats(){const n=allStars();$('hCnt').textContent=n;$('hGrid').innerHTML=HATS.map((h,i)=>`<button data-i="${i}" ${buka(h)?'':'disabled'} class="${i===hat?'cur':''}"><span>${h.n}</span><span>${i===hat?'Dipakai':buka(h)?'Pakai':h.q||h.s+' bintang'}</span></button>`).join('');$('hGrid').querySelectorAll('button:not([disabled])').forEach(b=>b.onclick=()=>{save.hat=+b.dataset.i;store();setHat(save.hat);sfx.pick();hats();});show('hats');}
const on=(id,f)=>$(id).addEventListener('click',()=>{ac();sfx.tick();f();});
on('bJel',jelajah);on('bYt',()=>tonton('menu'));on('hYt',()=>tonton('catur'));on('tvX',()=>{$('tv').classList.remove('on');S.beku=0;});on('bCat',()=>mulaiCatur('title'));on('bAlb',album);on('bAlb2',()=>show('pause'));on('bKa',()=>{$('kartu').classList.remove('on');S.beku=0;if(bit(save.toko)>=16){save.hat=6;store();setHat(6);}});on('bSky',()=>{save.sky=JEL.sky=((JEL.sky+1)%7);store();skyFor(JEL.sky);resume();});on('bGo',()=>intro(Math.min(6,save.open-1)));on('bDays',days);on('bBack',()=>show('title'));on('bMute',()=>setMute(!mute));on('bMute2',()=>setMute(!mute));on('bStart',begin);on('bPause',pause);on('bResume',resume);on('bQuit',title);on('bRetry',()=>{intro(S.day);begin();});on('bHome',title);on('bCont',cont);on('bHats',hats);on('bBack2',()=>show('title'));on('bHome2',title);on('bAgain',()=>{intro(S.day);begin();});on('bNext',()=>S.day<6?intro(S.day+1):finale());
$('aEp').addEventListener('click',()=>track('watch_click',{day:S.day+1}));$('aSub').addEventListener('click',()=>track('channel_click',{}));
async function share(btn,txt){const url=CFG.gameUrl||CFG.channel,full=txt+' '+url;track('share',{});try{if(navigator.share&&CFG.gameUrl){await navigator.share({text:txt,url});return;}}catch(e){if(e.name==='AbortError')return;}const o=btn.textContent;try{await navigator.clipboard.writeText(full);btn.textContent='Tersalin!';}catch(e){btn.textContent='Belum bisa menyalin';}setTimeout(()=>btn.textContent=o,1600);}
on('bShare',()=>share($('bShare'),`Ibu kasih gue ${fmt(S.score)}/10 buat ${D().dish} di Kenyang Kelaperan. Berani ngalahin?`));
on('bShare2',()=>share($('bShare2'),`7 hari masak buat Kenyang, nilai Ibu: ${$('nAvg').textContent}/10. Berani ngalahin?`));

/* ---------- peta kecil + penanda ---------- */
const mapBase=document.createElement('canvas');mapBase.width=mapBase.height=300;const MS=300/(LIM*2+8);
function drawMap(){const g=mapBase.getContext('2d');g.fillStyle='#8A78AE';g.fillRect(0,0,300,300);const w=v=>(v+LIM+4)*MS;for(const c of colliders){g.fillStyle=c.kind==='gedung'?'#3B2A66':c.kind==='atap'?'#C9826B':c.kind==='terpal'?'#C8372D':c.kind==='wajan'?'#1F1A17':'#C98F45';g.fillRect(w(c.x0),w(c.z0),(c.x1-c.x0)*MS,(c.z1-c.z0)*MS);}}
const mg=$('map').getContext('2d');
function minimap(){const g=mg,Z=1.75,W=208;g.setTransform(1,0,0,1,0,0);g.fillStyle='#3B2A66';g.fillRect(0,0,W,W);g.translate(W/2,W/2);g.rotate(S.yaw);g.scale(Z,Z);const X=v=>(v-pos.x)*MS,Zz=v=>(v-pos.z)*MS;g.drawImage(mapBase,-(pos.x+LIM+4)*MS,-(pos.z+LIM+4)*MS);
  const dot=(x,z,r,f,cl)=>{let a=X(x),b=Zz(z);const l=Math.hypot(a,b),m=W/2/Z-r-1;if(l>m){if(!cl)return;a*=m/l;b*=m/l;}g.beginPath();g.arc(a,b,r,0,7);g.fillStyle=f;g.fill();g.lineWidth=1.6;g.strokeStyle='#1F1A17';g.stroke();};
  for(const m of motos)dot(m.g.position.x,m.g.position.z,3,'#fff');for(const t of thieves)dot(t.p.x,t.p.z,4,'#F08A2C');for(const c of chilies)if(c.on)dot(c.g.position.x,c.g.position.z,3.4,'#E0301E');
  if(S.phase==='ambil')for(const i of S.items)if(!i.trap)dot(i.g.position.x,i.g.position.z,5,'#FFD43B',1);if(S.phase==='masak')dot(KX,KZ,6,'#FFD43B',1);if(S.phase==='antar')dot(kpos.x,kpos.z,6,'#FFD43B',1);
  g.setTransform(1,0,0,1,0,0);g.translate(W/2,W/2);g.rotate(Math.PI+S.yaw-head);g.beginPath();g.moveTo(0,-15);g.lineTo(11,11);g.lineTo(0,5);g.lineTo(-11,11);g.closePath();g.fillStyle='#C8372D';g.fill();g.lineWidth=4;g.strokeStyle='#fff';g.stroke();}
let mkId='';const mk=$('mk');
function marker(){const t=target();if(!t){mk.style.display='none';return;}mk.style.display='';const W=innerWidth,H=innerHeight;_v.set(t.p.x,t.p.y+t.h,t.p.z);const d=Math.hypot(t.p.x-pos.x,t.p.z-pos.z);_v.project(cam);let x=(_v.x*.5+.5)*W,y=(-_v.y*.5+.5)*H;if(_v.z>1){x=W-x;y=H*.8;}const X0=112,X1=W-54,Y0=176,Y1=H*.66;const cx=clamp(x,X0,X1),cy=clamp(y,cx>W-150?300:Y0,Math.max(300,Y1));
  mk.style.transform=`translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px)`;const id=t.id||S.phase+(D().boss?'i':'');if(S.jel&&mkId!=='jel'){mkId='jel';mk.innerHTML=`<span></span>${PINTU}<i></i>`;}else if(!S.jel&&id!==mkId){mkId=id;mk.innerHTML=`<span></span>${t.id?R.icon(t.id):S.phase==='masak'?R.wajanFace():D().boss?R.ibu():R.kenyang({nospoon:1})}<i></i>`;}mk.firstChild.textContent=Math.round(d)+' m';
  arrow.visible=S.mode==='run'&&onG&&!S.jel;const a=Math.atan2(t.p.x-pos.x,t.p.z-pos.z);arrow.position.set(pos.x+Math.sin(a)*1.15,pos.y+.09,pos.z+Math.cos(a)*1.15);arrow.rotation.y=a;}

/* ================= LOOP ================= */
let last=performance.now(),fT=0,fN=0;
function tick(now){requestAnimationFrame(tick);const raw=(now-last)/1000;last=now;if(raw>0&&raw<1&&S.mode==='run'){fT+=raw;if(++fN>=50){const f=fT/fN;if(f>.027){if(pr>.75){pr=Math.max(.75,pr-.25);ren.setPixelRatio(pr);size();}else if(LOD>.6)LOD-=.2;}fT=fN=0;}}frame(Math.min(raw,.05));}
let vt=0;
function frame(dt){
  vt+=dt;iklanTick(dt);signs.visible=S.mode!=='cook';ptMat.uniforms.h.value=ren.domElement.height*.62;
  if(S.mode==='run'){run(dt);if(S.mode==='run'){animP(dt);follow(dt);marker();minimap();}}
  else if(S.mode==='cook')cookTick(dt);
  else if(S.mode==='ruang'||(S.mode==='pause'&&DLM)){if(S.mode==='ruang')ruangTick(dt);}
  else if(S.mode==='catur'){catur.tick(dt);return;}
  else if(S.mode==='title'&&$('hats').classList.contains('on')){S.t+=dt;pl.g.visible=pl.sh.visible=true;pos.set(KX,.16,KZ+5.4);vel.set(0,0,0);onG=true;head=vt*.9;S.inv=0;animP(dt);cam.position.set(KX,2.9,KZ+(innerWidth<innerHeight?11.4:10));cam.lookAt(KX,innerWidth<innerHeight?.35:.6,KZ+5.4);}
  else if(S.mode==='title'){S.t+=dt;pl.g.visible=pl.sh.visible=false;const a=-.42+(calm?0:Math.sin(vt*.12)*.21),q=innerWidth<innerHeight;cam.position.set(KX+Math.sin(a)*(q?21:17),q?9:7,KZ+Math.cos(a)*(q?21:17));cam.lookAt(KX,q?3.5:3,KZ);}
  else if(S.mode==='intro'||S.mode==='pause'||S.mode==='fail'){S.t+=dt*.2;if(S.mode==='intro'){animP(dt);follow(dt);const d=D();if(d.boss)kykai(thieves[0].p.x,0,thieves[0].p.z,0,0);else kykai(kpos.x,kpos.y,kpos.z,khead,0);for(const m of motos){m.g.position.set(0,-9,0);m.sh.position.set(0,-9,0);}for(const t of thieves)if(!t.boss){t.g.position.copy(t.p);t.sh.position.set(t.p.x,.04,t.p.z);}}}
  else if(S.mode==='result'){S.t+=dt;S.vic=(S.vic||0)+dt;const dx=pos.x-kpos.x,dz=pos.z-kpos.z,l=Math.hypot(dx,dz)||1;head=Math.atan2(-dx,-dz);pl.g.position.set(pos.x,kpos.y+Math.abs(Math.sin(S.t*7))*.5,pos.z);pl.g.rotation.y=head+angd(S.va,head)*.45;pl.RA.rotation.set(-2.8,0,.4);pl.LA.rotation.set(-2.8,0,-.4);pl.sh.position.set(pos.x,kpos.y+.05,pos.z);if(!D().boss)kykai(kpos.x,kpos.y+Math.abs(Math.sin(S.t*8))*.4,kpos.z,Math.atan2(dx,dz)+angd(S.va,Math.atan2(dx,dz))*.5,0);else ib.g.rotation.y=Math.atan2(dx,dz)+angd(S.va,Math.atan2(dx,dz))*.5;
    const k=1-Math.exp(-4*dt);camPos.lerp(_v.set((pos.x+kpos.x)/2+Math.sin(S.va)*S.vd,kpos.y+2.5,(pos.z+kpos.z)/2+Math.cos(S.va)*S.vd),k);look.lerp(_v.set((pos.x+kpos.x)/2,kpos.y+1.15,(pos.z+kpos.z)/2),k);cam.position.copy(camPos);cam.lookAt(look);}
  if(S.mode!=='run'){arrow.visible=false;if(S.mode!=='pause')glide.scale.setScalar(.0001);}
  for(const b of balon){b.position.y=b.userData.y+Math.sin(vt*.5+b.userData.p*2)*1.2;b.rotation.y=vt*.12+b.userData.p;b.visible=S.mode!=='cook';}bigK.position.y=23+Math.sin(vt*.7)*.8;bigK.rotation.y=Math.atan2(cam.position.x+13,cam.position.z-13)+Math.sin(vt*.5)*.15;bigK.visible=S.mode!=='cook';
  for(const b of bigs)if(b.on){b.k.rotation.z=vt*1.3;b.k.position.y=1.7+Math.sin(vt*3)*.2;}
  S.fwT=(S.fwT||0)-dt;if(S.fwT<=0){const M=S.mode;if(M==='title'||M==='result'||M==='fin'){skyBoom(M==='title'?1:2);S.fwT=M==='title'?1.1:.45;}else if(M==='run'&&(S.day>=3||S.glide>0)){skyBoom(1);S.fwT=S.glide>0?.7:3.6;}else S.fwT=1;}fires(dt);drawTrail(dt);
  $('spd').style.opacity=S.mode==='run'?clamp(S.boost>0?1:S.glide>0?.55:0):0;$('jump').textContent=S.glide>0?'TURUN':'LOMPAT';PTi.visible=S.mode==='run'&&!!S.jel;
  if(S.mode==='run'){const h=$('hand');h.classList.toggle('on',S.day===0&&S.moved<1&&save.open<2);}
  if(ib.g.visible&&S.mode==='run'){ib.sh.position.set(ib.g.position.x,ib.g.position.y+.04,ib.g.position.z);ib.g.rotation.y=Math.atan2(pos.x-ib.g.position.x,pos.z-ib.g.position.z);}
  kBeam.visible=S.phase==='masak'&&S.mode==='run';kyBeam.visible=S.phase==='antar'&&S.mode==='run';kyBeam.position.set(kpos.x,kpos.y+6,kpos.z);
  for(const i of S.items)i.s.position.y=1.15+Math.sin(vt*3+i.g.position.x)*.14;for(const c of chilies)c.s.position.y=1+Math.sin(vt*4+c.g.position.z)*.12;
  _e.set(0,vt*2.4,0);_q.setFromEuler(_e);for(let i=0;i<KMAX;i++){const k=krps[i];if(k&&k.on&&S.mode!=='title'&&S.mode!=='cook'){_v.set(k.x,k.y+Math.sin(vt*3+i)*.06,k.z);_m.compose(_v,_q,_s);}else _m.makeScale(0,0,0);kInst.setMatrixAt(i,_m);kInstO.setMatrixAt(i,_m);}kInst.instanceMatrix.needsUpdate=kInstO.instanceMatrix.needsUpdate=true;
  if(!DLM){moveNpc(vt,dt);hidup(vt);}if(Math.random()<dt*5&&S.mode!=='cook')puff(KX+(Math.random()-.5)*2,2.3,KZ+(Math.random()-.5)*2,1,['#FFFFFF'],{sp:.3,up:1.2,g:-1.2,life:1.5,size:.42});
  parts(dt);if(msgT>0&&(msgT-=dt)<=0)$('msg').classList.remove('on');if(talkT>0&&(talkT-=dt)<=0)$('talk').classList.remove('on');
  sky.position.copy(cam.position);ren.render(DLM?rsc:scene,cam);
}
if(location.hostname==='localhost')window.__KK={warga:t=>{moveNpc(t);hidup(t)},cam,scene,LYR,zep,tonton,catur,PT,masuk,keluar:()=>keluar(),HS:()=>HS,jelajah,pakaiAksi,aksi:()=>aksi,stkr:()=>stkr,WAR,MEJ,KP,rsc,bangun,S,pos,vel,spots,pads,route,bigs:()=>bigs,setHat,HATS,skyBoom,boom,colliders,roofs,frame,setup,intro,begin,target,keys,inp,DAYS,tapCook,ck,ren,kpos,save,free,finale,motos:()=>motos,thieves:()=>thieves};
/* ---------- mulai ---------- */
(async()=>{await Promise.all([ikSiap(),document.fonts&&document.fonts.ready,...Object.keys(R.ING).map(ingTex)]);$('loadbar').style.width='90%';
  $('cast').innerHTML=R.wajan({pose:'cheer',cls:'w'})+R.kenyang({cls:'k'});$('kIco').innerHTML=R.icon('kerupuk');setMute(mute);setHat(HATS[save.hat||0]&&buka(HATS[save.hat||0])?save.hat||0:0);title();frame(.016);$('loadbar').style.width='100%';if(!window.__STOP)requestAnimationFrame(tick);})();
