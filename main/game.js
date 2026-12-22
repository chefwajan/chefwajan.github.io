import * as T from './three.module.min.js';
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
const box=(w,h,d)=>new T.BoxGeometry(w,h,d),cyl=(a,b,h,n=14)=>new T.CylinderGeometry(a,b,h,n),sph=(r,a=16,b=12)=>new T.SphereGeometry(r,a,b);
const lathe=(pts,n=24)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),n);
const tube=(pts,r,n=12)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n,r,8);
function cnv(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;}

/* ================= KOTA ================= */
const P=26,HALF=2*P,LIM=HALF+4.2,colliders=[],spots=[],roofs=[],lights=[],glows=[],npcs=[];
const world=new T.Group();scene.add(world);
const rnd=rng(77);
const addBox=(x,z,w,d,top,kind='')=>colliders.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,top,kind});
// atlas depan toko
const SIGNS=['NASI GORENG','SATE AYAM','BAKSO','MARTABAK','ES TEH JUMBO','SOTO','PECEL','SEBLAK'];
const WALL=['#F2A65A','#5FB3A1','#E77E7E','#8E7CC3','#F6C94C','#6FA8DC','#E8A0BF','#A3C76D'];
const SGN=['#C8372D','#24407A','#7A2E62','#1F6B4C','#C8372D','#1F6B4C','#24407A','#7A2E62'];
const atlas=cnv(2048,1024,(g,W,H)=>{for(let i=0;i<8;i++){g.save();g.translate((i%4)*512,Math.floor(i/4)*512);const S=512;
  g.beginPath();g.rect(0,0,S,S);g.clip();g.fillStyle=WALL[i];g.fillRect(0,0,S,S);g.lineJoin='round';
  const r=(x,y,w,h,f,l=8)=>{g.fillStyle=f;g.fillRect(x,y,w,h);if(l){g.lineWidth=l;g.strokeStyle='#1F1A17';g.strokeRect(x,y,w,h);}};
  g.globalAlpha=.12;g.fillStyle='#000';for(let y=30;y<S;y+=44)g.fillRect(0,y,S,5);g.globalAlpha=1;
  // jendela atas
  const win=(x,y,on)=>{r(x,y,92,100,on?'#FFE58A':'#4A4478');g.lineWidth=6;g.beginPath();g.moveTo(x+46,y);g.lineTo(x+46,y+100);g.moveTo(x,y+48);g.lineTo(x+92,y+48);g.stroke();r(x-10,y+100,112,14,'#fff',6);if(on&&(i+x)%3===0){g.fillStyle='#1F1A17';g.beginPath();g.arc(x+66,y+72,15,0,7);g.fill();g.fillRect(x+48,y+84,36,14);}};
  for(let k=0;k<4;k++)win(26+k*122,40,(i*3+k*5)%4!==0);
  if(i%2){r(150,168,84,50,'#E9EEF2',6);g.beginPath();g.arc(192,193,17,0,7);g.stroke();}
  if(i%3===0){g.lineWidth=4;g.beginPath();g.moveTo(262,166);g.quadraticCurveTo(372,190,486,166);g.stroke();['#C8372D','#fff','#3E86A8','#FFD43B'].forEach((c,k)=>r(286+k*46,176,32,34,c,4));}
  // papan nama
  r(22,232,S-44,82,SGN[i]);g.fillStyle='#fff';g.font='900 58px Inter,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';let t=SIGNS[i];while(g.measureText(t).width>S-84){g.font=g.font.replace(/(\d+)px/,(m,n)=>(n-3)+'px');}g.fillText(t,S/2,276);
  // terpal garis + isi toko
  r(30,340,S-60,172,'#FFCF70');g.fillStyle='#7A3B22';g.fillRect(34,430,S-68,80);r(30,424,S-60,18,'#FFF1D0',6);
  for(let k=0;k<5;k++){g.fillStyle=['#C8372D','#4CA64F','#fff','#E8B12E','#8E4A9E'][(k+i)%5];g.beginPath();g.arc(84+k*86,408,20,Math.PI,0);g.fill();g.lineWidth=5;g.stroke();}
  for(let k=0;k<8;k++){g.fillStyle=k%2?'#fff':SGN[(i+3)%8];g.beginPath();g.moveTo(14+k*60.5,322);g.lineTo(74.5+k*60.5,322);g.lineTo(74.5+k*60.5,356);g.arc(44.25+k*60.5,356,30.2,0,Math.PI);g.closePath();g.fill();g.lineWidth=6;g.stroke();}
  g.lineWidth=16;g.strokeStyle='#1F1A17';g.strokeRect(0,0,S,S);g.restore();}});
const bmat=new T.MeshBasicMaterial({map:atlas,vertexColors:true}),bp=[],bu=[],bc=[];
const roofKit=new Kit();
function building(x,z,w,d,h,tile){
  const u0=(tile%4)/4,v1=1-Math.floor(tile/4)/2,hw=w/2,hd=d/2,low=h<4.5,e=.002;
  const face=(a,b,s,len)=>{const n=Math.max(1,Math.round(len/7.4));const c=new T.Color(s,s,s);for(let k=0;k<n;k++){const p=lerpP(a,b,k/n),q=lerpP(a,b,(k+1)/n);
    const vt=low?v1-.5*.44:v1-e,vb=v1-.5+e,U0=u0+e,U1=u0+.25-e;
    const V=[[p,0,U0,vb],[q,0,U1,vb],[q,h,U1,vt],[p,0,U0,vb],[q,h,U1,vt],[p,h,U0,vt]];
    for(const[o,y,u,v]of V){bp.push(o[0],y,o[1]);bu.push(u,v);bc.push(c.r,c.g,c.b);}}};
  const lerpP=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
  const A=[x-hw,z+hd],B=[x+hw,z+hd],C=[x+hw,z-hd],D=[x-hw,z-hd];
  face(A,B,1,w);face(B,C,.86,d);face(C,D,.74,w);face(D,A,.92,d);
  roofKit.add(box(w,.1,d),low?'#C9826B':'#6B5A86',[x,h-.02,z],{o:.05});
  if(!low){roofKit.add(box(w+.3,.45,.3),'#FFF1D0',[x,h+.1,z+hd],{o:.05}).add(box(w+.3,.45,.3),'#E8D6B4',[x,h+.1,z-hd],{o:.05}).add(box(.3,.45,d),'#F2E2C2',[x+hw,h+.1,z],{o:.05}).add(box(.3,.45,d),'#F2E2C2',[x-hw,h+.1,z],{o:.05});
    if(rnd()<.6)roofKit.add(cyl(.7,.7,1.2),'#F28C28',[x+(rnd()-.5)*3,h+.75,z+(rnd()-.5)*3],{o:.05});}
  addBox(x,z,w,d,h,low?'atap':'gedung');
  if(low)roofs.push([x,h,z]);
}
const sk=new Kit(); // semua benda diam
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
  for(const sx of[-1,1])for(const sz of[-1,1]){const low=k==='rendah'&&(sx*sz>0||sx>0),h=low?3.1:[5.4,7,8.4,10][Math.floor(rnd()*4)];building(cx+sx*3.75,cz+sz*3.75,7.2,7.2,h,(til++*3+1)%8);}
  if(k==='rendah'){crate(cx+8.1,cz+3.6,1.05);crate(cx+8.1,cz+5,2.1);crate(cx-3.6,cz-8.1,1.05);crate(cx-5,cz-8.1,2.1);pad(cx+8.9,cz-.2);}
}
// pagar kota luar
for(let i=-3;i<3;i++)for(const s of[-1,1]){const c=(i+.5)*P/1.5;for(const o of[-1,1]){const h=6+rnd()*7;building(c+o*4.4,s*(HALF+9.6),8.5,8,h,(til++*5+2)%8);building(s*(HALF+9.6),c+o*4.4,8,8.5,h+1,(til++*5+2)%8);}}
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
    for(let n=0;n<2;n++){const px=ax?b-1+n*1.6:line+side*2.55,pz=ax?line+side*2.55:b-1+n*1.6;npcs.push([px,pz,ax?(side>0?0:Math.PI):(side>0?Math.PI/2:-Math.PI/2),rnd()]);}
    sc++;}
}
// lampu gantung + bendera di atas jalan
const wires=[];const BUL=['#FFE58A','#FF9A6B','#FFD43B','#FFF6D8'];
function string(x0,z0,x1,z1,h,n=9,sag=1.1){let pv=null;for(let k=0;k<=n;k++){const t=k/n,p=[lerp(x0,x1,t),h-Math.sin(t*Math.PI)*sag,lerp(z0,z1,t)];if(pv)wires.push(...pv,...p);pv=p;if(k&&k<n)lights.push([p[0],p[1]-.12,p[2],BUL[k%4],.8]);}}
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
// pot tanaman dekat tembok
for(let i=0;i<46;i++){const g=(Math.floor(rnd()*4)-1.5)*P,s=rnd()<.5?-1:1,a=g+(rnd()-.5)*12,l=(Math.floor(rnd()*5)-2)*P+s*5.35;const x=i%2?a:l,z=i%2?l:a;if(Math.hypot(x-KX,z-KZ)<9||Math.hypot(x+1.5*P,z+.5*P)<10)continue;sk.add(cyl(.26,.2,.4,8),['#C96A3F','#fff','#3E86A8'][i%3],[x,.2,z],{o:.03}).add(sph(.36,7,6),'#3E8E4E',[x,.64,z],{o:.04});}
wmat.vertexColors=true;world.add(new T.Mesh(sk.geo(),wmat),new T.Mesh(sk.ogeo(),omat),new T.Mesh(roofKit.geo(),wmat),new T.Mesh(roofKit.ogeo(),omat));
{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(wires,3));world.add(new T.LineSegments(g,new T.LineBasicMaterial({color:0x2A2036})));}
// tanah
const gt=cnv(1024,1024,(g,S)=>{const m=S/P,c=S/2;g.fillStyle='#C7B2C9';g.fillRect(0,0,S,S);g.fillStyle='#A892B4';for(let i=0;i<S;i+=52){g.fillRect(i,0,3,S);g.fillRect(0,i,S,3);}
  g.fillStyle='#6E5F8C';g.fillRect(c-3.4*m,0,6.8*m,S);g.fillRect(0,c-3.4*m,S,6.8*m);g.fillStyle='#1F1A17';for(const s of[-1,1]){g.fillRect(c+s*3.45*m-3,0,6,c-3.4*m);g.fillRect(c+s*3.45*m-3,c+3.4*m,6,S);g.fillRect(0,c+s*3.45*m-3,c-3.4*m,6);g.fillRect(c+3.4*m,c+s*3.45*m-3,S,6);}
  const rr=rng(5);g.globalAlpha=.16;for(let i=0;i<70;i++){g.fillStyle=i%2?'#fff':'#2A1A52';g.beginPath();g.ellipse(rr()*S,rr()*S,10+rr()*34,5+rr()*12,0,0,7);g.fill();}g.globalAlpha=1;
  g.fillStyle='#FFF1D0';for(let k=0;k<6;k++){const o=c-3.1*m+k*1.08*m;for(const s of[-1,1]){g.fillRect(o,c+s*4.6*m-.65*m,.6*m,1.3*m);g.fillRect(c+s*4.6*m-.65*m,o,1.3*m,.6*m);}}
  g.fillStyle='#FFD43B';for(let k=0;k<4;k++){const o=c+6.4*m+k*1.8*m;for(const s of[1,-1]){const y=s>0?o:S-o-.9*m;g.fillRect(c-5,y,10,.9*m);g.fillRect(y,c-5,.9*m,10);}}});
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
// warga
const NC=[['#E8792B','#F0C39A'],['#3E86A8','#D9A06B'],['#8E4A9E','#F0C39A'],['#3E8E4E','#C98A5A'],['#C8372D','#F0C39A'],['#FFD43B','#D9A06B']],npcM=[];
{for(let k=0;k<6;k++){const K=new Kit().add(lathe([[0,0],[.3,0],[.34,.5],[.22,1],[0,1.05]],10),NC[k][0],[0,.05,0],{o:.04}).add(sph(.25,12,10),NC[k][1],[0,1.25,0],{o:.04});
  if(k%2)K.add(sph(.3,12,10),NC[(k+2)%6][0],[0,1.27,-.06],{o:.03,s:[1,1.05,.95]}).add(sph(.2,10,8),NC[k][1],[0,1.26,.13],{o:0}).add(cyl(.3,.38,.3,12),NC[(k+2)%6][0],[0,1,0],{o:.03});else K.add(cyl(.23,.25,.2,12),INK,[0,1.46,0],{o:.02});
  K.add(sph(.035,6,5),INK,[-.09,1.28,.25],{o:0}).add(sph(.035,6,5),INK,[.09,1.28,.25],{o:0});
  const L=npcs.filter((n,i)=>i%6===k),a=new T.InstancedMesh(K.geo(),vmat,L.length),b=new T.InstancedMesh(K.ogeo(),omat,L.length);a.frustumCulled=b.frustumCulled=false;npcM.push({a,b,L});world.add(a,b);}}
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_s=new T.Vector3(1,1,1);
function moveNpc(t){for(const n of npcM){n.L.forEach((p,i)=>{const j=Math.abs(Math.sin(t*3.2+p[3]*20))*.1;_e.set(0,p[2]+Math.sin(t+p[3]*9)*.25,0);_q.setFromEuler(_e);_v.set(p[0],j,p[1]);_m.compose(_v,_q,_s);n.a.setMatrixAt(i,_m);n.b.setMatrixAt(i,_m);});n.a.instanceMatrix.needsUpdate=n.b.instanceMatrix.needsUpdate=true;}}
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
const HATS=[{n:'Toque Chef',s:0},{n:'Caping Sawah',s:3},{n:'Toque Batik',s:7},{n:'Helm Astronot',s:11},{n:'Toque Emas',s:16},{n:'Mahkota Cabai',s:21}],hatG=[pl.tq];
{const mk=()=>{const g=new T.Group();g.visible=false;pl.headG.add(g);hatG.push(g);return g;};
 mk().add(new Kit().add(lathe([[0,.2],[.94,-.06],[.98,-.02],[.5,.3],[0,.62]],22),'#E3BE72',[0,.08,0],{o:.035}).add(new T.TorusGeometry(.5,.02,6,24),'#A06F3A',[0,.38,0],{r:[Math.PI/2,0,0],o:0}).add(new T.TorusGeometry(.77,.02,6,24),'#A06F3A',[0,.2,0],{r:[Math.PI/2,0,0],o:0}).build());
 const tall=(c,b,extra)=>{const k=new Kit().add(lathe([[0,0],[.33,0],[.33,.2],[.36,.6],[.43,.9],[.4,1.05],[0,1.12]],24),c,[0,.02,0],{o:.035}).add(cyl(.345,.345,.11,24),b,[0,.13,0],{o:.018});extra(k);mk().add(k.build());};
 tall('#7A4E2A','#E8B12E',k=>{for(let y=0;y<3;y++)for(let i=0;i<8;i++){const a=i/8*TAU+y*.4;k.add(sph(.05,7,6),y%2?'#F6E7C1':'#E8B12E',[Math.cos(a)*(.36+y*.03),.36+y*.24,Math.sin(a)*(.36+y*.03)],{o:.01});}});
 {const g=mk();g.add(new T.Mesh(sph(.86,24,18),new T.MeshBasicMaterial({color:0xBFE8FF,transparent:true,opacity:.15,depthWrite:false})));g.children[0].position.y=-.06;g.add(new Kit().add(new T.TorusGeometry(.72,.09,8,28),'#fff',[0,-.5,0],{r:[Math.PI/2,0,0],o:.03}).add(cyl(.02,.02,.5,6),'#fff',[.5,.75,0],{o:.02}).add(sph(.09,10,8),'#C8372D',[.5,1.02,0],{o:.02}).add(lathe([[0,0],[.2,0],[.2,.18],[.24,.4],[0,.5]],14),'#fff',[0,.04,0],{o:.03}).build());}
 tall('#F5C22E','#C8372D',k=>{for(let i=0;i<5;i++){const a=i/5*TAU;k.add(sph(.07,8,6),'#fff',[Math.cos(a)*.37,.13,Math.sin(a)*.37],{o:.015});}});
 {const k=new Kit().add(cyl(.42,.4,.2,24),'#E8B12E',[0,.12,0],{o:.03});for(let i=0;i<9;i++){const a=i/9*TAU;k.add(cyl(0,.1,.6,8),i%2?'#FF6A2A':'#E0301E',[Math.cos(a)*.38,.5,Math.sin(a)*.38],{r:[Math.sin(a)*.25,0,-Math.cos(a)*.25],o:.025}).add(sph(.045,6,5),'#3E8E4E',[Math.cos(a)*.38,.2,Math.sin(a)*.38],{o:.01});}mk().add(k.build());}}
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
function ground(x,z,y){let g=0,k='';for(const c of colliders)if(x>c.x0-.22&&x<c.x1+.22&&z>c.z0-.22&&z<c.z1+.22&&c.top<=y+.4&&c.top>g){g=c.top;k=c.kind;}return[g,k];}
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
function pushOut(p,r,y){for(const c of colliders){if(y>=c.top-.38)continue;const nx=clamp(p.x,c.x0,c.x1),nz=clamp(p.z,c.z0,c.z1),dx=p.x-nx,dz=p.z-nz,d2=dx*dx+dz*dz;if(d2>=r*r)continue;
  if(d2>1e-6){const d=Math.sqrt(d2);p.x=nx+dx/d*r;p.z=nz+dz/d*r;}else{const a=[p.x-c.x0,c.x1-p.x,p.z-c.z0,c.z1-p.z],m=Math.min(...a),i=a.indexOf(m);if(i===0)p.x=c.x0-r;else if(i===1)p.x=c.x1+r;else if(i===2)p.z=c.z0-r;else p.z=c.z1+r;}}
  p.x=clamp(p.x,-LIM,LIM);p.z=clamp(p.z,-LIM,LIM);}
function putItem(id,at,trap){const g=new T.Group(),s=spr(id,1.35);s.position.y=1.15;g.add(s);const b=new T.Mesh(beamG,trap?beamR:beamM);b.position.y=4.5;g.add(b);g.position.set(at[0],at[1],at[2]);scene.add(g);const it={id,g,s,trap};S.items.push(it);return it;}
function clearRun(){for(const i of S.items)scene.remove(i.g);for(const s of S.stack)pl.tray.remove(s.m);for(const m of motos)scene.remove(m.g,m.sh);for(const t of thieves)scene.remove(t.g,t.sh);for(const c of chilies)scene.remove(c.g);S.items=[];S.stack=[];motos=[];thieves=[];chilies=[];krps=[];if(bigs)for(const b of bigs)scene.remove(b.g);bigs=[];trail=[];trT=0;}
const D=()=>DAYS[S.day];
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
addEventListener('keydown',e=>{keys[e.code]=true;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)&&(S.mode==='run'||S.mode==='cook'))e.preventDefault();
  if(e.repeat)return;if(e.code==='Space'){if(S.mode==='run')inp.j=true;else if(S.mode==='cook'&&document.activeElement!==$('bCook'))tapCook();}
  if((e.code==='KeyP'||e.code==='Escape')){if(S.mode==='run')pause();else if(S.mode==='pause')resume();}if(e.code==='KeyM')setMute(!mute);});
addEventListener('keyup',e=>{keys[e.code]=false;});addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
const stE=$('stick'),stI=stE.firstElementChild;
canvas.addEventListener('pointerdown',e=>{ac();if(S.mode!=='run')return;if(e.pointerType==='mouse'||e.clientX>innerWidth*.6){camP={id:e.pointerId,x:e.clientX};}else if(!stk){stk={id:e.pointerId,x:e.clientX,y:e.clientY};stE.style.left=e.clientX+'px';stE.style.top=e.clientY+'px';stE.style.bottom='auto';stE.style.margin='-60px 0 0 -60px';stE.style.opacity=1;}try{canvas.setPointerCapture(e.pointerId);}catch(_){}} );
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
  const d=D(),fl=S.glide>0,G=d.moon?8.5:23,JV=d.moon?7.4:8.6;S.t+=dt;S.time-=dt;S.inv=Math.max(0,S.inv-dt);S.stun=Math.max(0,S.stun-dt);S.boost=Math.max(0,S.boost-dt);S.free=Math.max(0,(S.free||0)-dt);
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
    const dx=x-pos.x,dz=z-pos.z,ds=Math.hypot(dx,dz);if(ds<13&&!(m.hk>0)&&(m.ax?Math.sign(pos.x-x)===m.dir&&Math.abs(dz)<2.4:Math.sign(pos.z-z)===m.dir&&Math.abs(dx)<2.4)){m.hk=2.5;sfx.honk();}m.hk=(m.hk||0)-dt;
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
  // masak / antar
  if(S.phase==='masak'&&Math.hypot(pos.x-KX,pos.z-KZ)<5.4)startCook();
  if(S.phase==='antar'&&Math.hypot(pos.x-kpos.x,pos.z-kpos.z)<1.9&&Math.abs(pos.y-kpos.y)<1.6)win();
  // perut
  const f=clamp(S.time/d.time);$('hBar').style.transform=`scaleX(${f})`;if(f<.5&&S.warn<1){S.warn=1;$('hBar').style.background='#E8B12E';talk(d.boss?'Ibu nungguin lho...':'Chef... perut gue udah bunyi...');}if(f<.22&&S.warn<2){S.warn=2;$('hBar').style.background='#C8372D';talk(d.boss?'Ibu masak sendiri aja ya?':'CHEF! GUE LIAT CAHAYA!');}
  if(S.warn===2){const s=Math.ceil(S.time);if(s!==S.ls){S.ls=s;sfx.tick();}}
  if(S.time<=0)fail();
}
function kykai(x,y,z,h,mv){const t=S.t;ky.g.position.set(x,y,z);ky.g.rotation.y=h;ky.b.position.y=.86+(mv?Math.abs(Math.sin(t*12))*.16:Math.sin(t*5)*.04);ky.b.rotation.z=mv?Math.sin(t*12)*.12:0;ky.b.scale.set(1,1+Math.sin(t*5)*.025,1);ky.sp.rotation.z=-.4+Math.sin(t*(mv?14:6))*.35;ky.F.forEach((f,i)=>f.rotation.x=mv?Math.sin(t*12+i*Math.PI)*.9:0);ky.sh.position.set(x,y+.04,z);}
function target(){if(S.phase==='ambil'){let b=null,bd=1e9;for(const i of S.items)if(!i.trap){const d=i.g.position.distanceTo(pos);if(d<bd){bd=d;b=i;}}return b?{p:b.g.position,h:1.9,id:b.id}:null;}if(S.phase==='masak')return{p:KITCH,h:3.4};return{p:kpos,h:2};}
const camPos=new T.Vector3(0,5,10),look=new T.Vector3();
function place(){const h=S.yaw,D0=innerWidth<innerHeight?7.6:7;camPos.set(pos.x+Math.sin(h)*D0,pos.y+4,pos.z+Math.cos(h)*D0);look.set(pos.x,pos.y+1.5,pos.z);}
function follow(dt){
  const fl=S.glide>0||S.fall,h=S.yaw;S.zz=lerp(S.zz||0,fl?1:0,1-Math.exp(-3*dt));S.fov=lerp(S.fov||0,S.boost>0?17:fl?9:0,1-Math.exp(-6*dt));cam.fov=(innerWidth<innerHeight?70:58)+(calm?0:S.fov);cam.updateProjectionMatrix();const D0=(innerWidth<innerHeight?7.8:7.2)+S.zz*3.4;let d=D0;
  for(let k=1;k<=12;k++){const q=k/12*D0,x=pos.x+Math.sin(h)*q,z=pos.z+Math.cos(h)*q,y=pos.y+1.7+q*.33;if(colliders.some(c=>c.kind!=='tiang'&&x>c.x0-.35&&x<c.x1+.35&&z>c.z0-.35&&z<c.z1+.35&&y<c.top+.25)){d=Math.max(2.2,q-.7);break;}}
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
const show=(...ids)=>{for(const s of document.querySelectorAll('.scr'))s.classList.toggle('on',ids.includes(s.id));$('hud').classList.toggle('on',S.mode==='run');};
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

/* ---------- alur layar ---------- */
function title(){S.mode='title';clearRun();skyFor(1);ib.g.visible=ib.sh.visible=false;ky.g.visible=ky.sh.visible=false;pl.g.visible=false;pl.sh.visible=false;music('tema');show('title');}
function intro(day){setup(day);S.mode='intro';pl.g.visible=pl.sh.visible=true;const d=D();if(dishSp)dishSp.visible=false;$('iDay').textContent='HARI '+(day+1);$('iDish').textContent=d.dish;$('iFace').innerHTML=d.boss?R.ibu({mood:'talk'}):R.kenyang();$('iFace').style.display='contents';$('iSay').textContent=d.say;$('iIng').innerHTML=d.need.map(i=>`<div>${R.icon(i)}${R.ING[i][0]}</div>`).join('');$('iTip').textContent=d.tip;music(d.boss?'boss':'dapur');show('intro');}
function begin(){S.mode='run';S.cd=undefined;$('talk').classList.remove('on');talkT=0;show();msg('AMBIL BAHANNYA!',1.6);track('level_start',{day:S.day+1});last=performance.now();}
function pause(){S.mode='pause';show('pause');}function resume(){S.mode='run';show();}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(S.mode==='run')pause();for(const k in MUS)MUS[k].pause();}else if(S.mode!=='pause')music(mus);});
function days(){$('dGrid').innerHTML=DAYS.map((d,i)=>`<button data-i="${i}" ${i<save.open?'':'disabled'}><span>${i+1}. ${d.dish}</span><span class="st">${save.best[i]?[1,2,3].map(k=>star(k<=stars(save.best[i]),0)).join(''):i<save.open?'Main':'Terkunci'}</span></button>`).join('');$('dGrid').querySelectorAll('button:not([disabled])').forEach(b=>b.onclick=()=>intro(+b.dataset.i));show('days');}
function hats(){const n=allStars();$('hCnt').textContent=n;$('hGrid').innerHTML=HATS.map((h,i)=>`<button data-i="${i}" ${n>=h.s?'':'disabled'} class="${i===hat?'cur':''}"><span>${h.n}</span><span>${i===hat?'Dipakai':n>=h.s?'Pakai':h.s+' bintang'}</span></button>`).join('');$('hGrid').querySelectorAll('button:not([disabled])').forEach(b=>b.onclick=()=>{save.hat=+b.dataset.i;store();setHat(save.hat);sfx.pick();hats();});show('hats');}
const on=(id,f)=>$(id).addEventListener('click',()=>{ac();sfx.tick();f();});
on('bGo',()=>intro(Math.min(6,save.open-1)));on('bDays',days);on('bBack',()=>show('title'));on('bMute',()=>setMute(!mute));on('bMute2',()=>setMute(!mute));on('bStart',begin);on('bPause',pause);on('bResume',resume);on('bQuit',title);on('bRetry',()=>{intro(S.day);begin();});on('bHome',title);on('bCont',cont);on('bHats',hats);on('bBack2',()=>show('title'));on('bHome2',title);on('bAgain',()=>{intro(S.day);begin();});on('bNext',()=>S.day<6?intro(S.day+1):finale());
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
  mk.style.transform=`translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px)`;const id=t.id||S.phase+(D().boss?'i':'');if(id!==mkId){mkId=id;mk.innerHTML=`<span></span>${t.id?R.icon(t.id):S.phase==='masak'?R.wajanFace():D().boss?R.ibu():R.kenyang({nospoon:1})}<i></i>`;}mk.firstChild.textContent=Math.round(d)+' m';
  arrow.visible=S.mode==='run'&&onG;const a=Math.atan2(t.p.x-pos.x,t.p.z-pos.z);arrow.position.set(pos.x+Math.sin(a)*1.15,pos.y+.09,pos.z+Math.cos(a)*1.15);arrow.rotation.y=a;}

/* ================= LOOP ================= */
let last=performance.now(),fT=0,fN=0;
function tick(now){requestAnimationFrame(tick);const raw=(now-last)/1000;last=now;if(raw>0&&raw<1&&S.mode==='run'){fT+=raw;if(++fN>=50){const f=fT/fN;if(f>.027&&pr>.75){pr=Math.max(.75,pr-.25);ren.setPixelRatio(pr);size();}fT=fN=0;}}frame(Math.min(raw,.05));}
let vt=0;
function frame(dt){
  vt+=dt;signs.visible=S.mode!=='cook';ptMat.uniforms.h.value=ren.domElement.height*.62;
  if(S.mode==='run'){run(dt);if(S.mode==='run'){animP(dt);follow(dt);marker();minimap();}}
  else if(S.mode==='cook')cookTick(dt);
  else if(S.mode==='title'&&$('hats').classList.contains('on')){S.t+=dt;pl.g.visible=pl.sh.visible=true;pos.set(KX,.16,KZ+5.4);vel.set(0,0,0);onG=true;head=vt*.9;S.inv=0;animP(dt);cam.position.set(KX,2.9,KZ+(innerWidth<innerHeight?11.4:10));cam.lookAt(KX,innerWidth<innerHeight?.35:.6,KZ+5.4);}
  else if(S.mode==='title'){S.t+=dt;pl.g.visible=pl.sh.visible=false;const a=-.42+(calm?0:Math.sin(vt*.12)*.21),q=innerWidth<innerHeight;cam.position.set(KX+Math.sin(a)*(q?21:17),q?9:7,KZ+Math.cos(a)*(q?21:17));cam.lookAt(KX,q?3.5:3,KZ);}
  else if(S.mode==='intro'||S.mode==='pause'||S.mode==='fail'){S.t+=dt*.2;if(S.mode==='intro'){animP(dt);follow(dt);const d=D();if(d.boss)kykai(thieves[0].p.x,0,thieves[0].p.z,0,0);else kykai(kpos.x,kpos.y,kpos.z,khead,0);for(const m of motos){m.g.position.set(0,-9,0);m.sh.position.set(0,-9,0);}for(const t of thieves)if(!t.boss){t.g.position.copy(t.p);t.sh.position.set(t.p.x,.04,t.p.z);}}}
  else if(S.mode==='result'){S.t+=dt;S.vic=(S.vic||0)+dt;const dx=pos.x-kpos.x,dz=pos.z-kpos.z,l=Math.hypot(dx,dz)||1;head=Math.atan2(-dx,-dz);pl.g.position.set(pos.x,kpos.y+Math.abs(Math.sin(S.t*7))*.5,pos.z);pl.g.rotation.y=head+angd(S.va,head)*.45;pl.RA.rotation.set(-2.8,0,.4);pl.LA.rotation.set(-2.8,0,-.4);pl.sh.position.set(pos.x,kpos.y+.05,pos.z);if(!D().boss)kykai(kpos.x,kpos.y+Math.abs(Math.sin(S.t*8))*.4,kpos.z,Math.atan2(dx,dz)+angd(S.va,Math.atan2(dx,dz))*.5,0);else ib.g.rotation.y=Math.atan2(dx,dz)+angd(S.va,Math.atan2(dx,dz))*.5;
    const k=1-Math.exp(-4*dt);camPos.lerp(_v.set((pos.x+kpos.x)/2+Math.sin(S.va)*S.vd,kpos.y+2.5,(pos.z+kpos.z)/2+Math.cos(S.va)*S.vd),k);look.lerp(_v.set((pos.x+kpos.x)/2,kpos.y+1.15,(pos.z+kpos.z)/2),k);cam.position.copy(camPos);cam.lookAt(look);}
  if(S.mode!=='run'){arrow.visible=false;if(S.mode!=='pause')glide.scale.setScalar(.0001);}
  for(const b of balon){b.position.y=b.userData.y+Math.sin(vt*.5+b.userData.p*2)*1.2;b.rotation.y=vt*.12+b.userData.p;b.visible=S.mode!=='cook';}bigK.position.y=23+Math.sin(vt*.7)*.8;bigK.rotation.y=Math.atan2(cam.position.x+13,cam.position.z-13)+Math.sin(vt*.5)*.15;bigK.visible=S.mode!=='cook';
  for(const b of bigs)if(b.on){b.k.rotation.z=vt*1.3;b.k.position.y=1.7+Math.sin(vt*3)*.2;}
  S.fwT=(S.fwT||0)-dt;if(S.fwT<=0){const M=S.mode;if(M==='title'||M==='result'||M==='fin'){skyBoom(M==='title'?1:2);S.fwT=M==='title'?1.1:.45;}else if(M==='run'&&(S.day>=3||S.glide>0)){skyBoom(1);S.fwT=S.glide>0?.7:3.6;}else S.fwT=1;}fires(dt);drawTrail(dt);
  $('spd').style.opacity=S.mode==='run'?clamp(S.boost>0?1:S.glide>0?.55:0):0;$('jump').textContent=S.glide>0?'TURUN':'LOMPAT';
  if(S.mode==='run'){const h=$('hand');h.classList.toggle('on',S.day===0&&S.moved<1&&save.open<2);}
  if(ib.g.visible&&S.mode==='run'){ib.sh.position.set(ib.g.position.x,ib.g.position.y+.04,ib.g.position.z);ib.g.rotation.y=Math.atan2(pos.x-ib.g.position.x,pos.z-ib.g.position.z);}
  kBeam.visible=S.phase==='masak'&&S.mode==='run';kyBeam.visible=S.phase==='antar'&&S.mode==='run';kyBeam.position.set(kpos.x,kpos.y+6,kpos.z);
  for(const i of S.items)i.s.position.y=1.15+Math.sin(vt*3+i.g.position.x)*.14;for(const c of chilies)c.s.position.y=1+Math.sin(vt*4+c.g.position.z)*.12;
  _e.set(0,vt*2.4,0);_q.setFromEuler(_e);for(let i=0;i<KMAX;i++){const k=krps[i];if(k&&k.on&&S.mode!=='title'&&S.mode!=='cook'){_v.set(k.x,k.y+Math.sin(vt*3+i)*.06,k.z);_m.compose(_v,_q,_s);}else _m.makeScale(0,0,0);kInst.setMatrixAt(i,_m);kInstO.setMatrixAt(i,_m);}kInst.instanceMatrix.needsUpdate=kInstO.instanceMatrix.needsUpdate=true;
  moveNpc(vt);if(Math.random()<dt*5&&S.mode!=='cook')puff(KX+(Math.random()-.5)*2,2.3,KZ+(Math.random()-.5)*2,1,['#FFFFFF'],{sp:.3,up:1.2,g:-1.2,life:1.5,size:.42});
  parts(dt);if(msgT>0&&(msgT-=dt)<=0)$('msg').classList.remove('on');if(talkT>0&&(talkT-=dt)<=0)$('talk').classList.remove('on');
  sky.position.copy(cam.position);ren.render(scene,cam);
}
if(location.hostname==='localhost')window.__KK={S,pos,vel,spots,pads,route,bigs:()=>bigs,setHat,HATS,skyBoom,boom,colliders,roofs,frame,setup,intro,begin,target,keys,inp,DAYS,tapCook,ck,ren,kpos,save,free,finale,motos:()=>motos,thieves:()=>thieves};
/* ---------- mulai ---------- */
(async()=>{await Promise.all([document.fonts&&document.fonts.ready,...Object.keys(R.ING).map(ingTex)]);$('loadbar').style.width='90%';
  $('cast').innerHTML=R.wajan({pose:'cheer',cls:'w'})+R.kenyang({cls:'k'});$('kIco').innerHTML=R.icon('kerupuk');setMute(mute);setHat(HATS[save.hat||0]&&allStars()>=HATS[save.hat||0].s?save.hat||0:0);title();frame(.016);$('loadbar').style.width='100%';if(!window.__STOP)requestAnimationFrame(tick);})();
