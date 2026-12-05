/* Lumiere — edit PRODUCTS, FABRICS and I18N below to customise the site. */
const T=THREE,$=s=>document.querySelector(s),WA='963957890793';
let lang='ar',theme='dark';
try{lang=localStorage.getItem('lm_lang')||'ar';theme=localStorage.getItem('lm_theme')||'dark'}catch(e){}

/* ---------- Text (Arabic / English) ---------- */
const I18N={
ar:{nShop:'المجموعة',nCraft:'الحرفية',nContact:'تواصل',basket:'السلة',h1:'أثاث فاخر يضيء منزلك',hp:'كنبات وطاولات وقطع مميزة بتصاميم أنيقة. أدر أي قطعة بتقنية ثلاثية الأبعاد قبل الشراء.',cta1:'استعرض المجموعة',cta2:'تواصل معنا',
coll:'المجموعة',collSub:'اضغط على أي قطعة لعرضها بثلاثية الأبعاد. اسحب للتدوير، وكبّر بالعجلة أو بالإصبعين، واختر القماش واللون.',fAll:'الكل',fSofa:'كنبات',fTable:'طاولات',fChair:'كراسي',
f1t:'تشطيب يدوي',f1p:'كل هيكل وخياطة وتفصيل ذهبي يُفحص يدوياً.',f2t:'اختر قماشك',f2p:'قطيفة أو جلد أو كتان أو بوكليه بألوان متعددة. اسألنا عن ألوان خاصة.',f3t:'توصيل بعناية',f3p:'نؤمّن التوصيل والتركيب. راسلنا لتأكيد منطقتك.',
cT:'لنؤثث مساحتك',cS:'اتصل أو راسلنا أو اترك لنا رسالة. نرد غالباً في اليوم نفسه.',call:'اتصال',qT:'رسالة سريعة',pName:'اسمك',pPhone:'رقم الهاتف (اختياري)',pMsg:'أخبرنا بما تبحث عنه',send:'أرسل عبر واتساب',
hint:'اسحب للتدوير · العجلة للتكبير',add:'أضف إلى السلة',basketT:'سلتك',total:'المجموع',order:'اطلب عبر واتساب',empty:'سلتك فارغة. افتح أي قطعة لإضافتها.',
po:'السعر عند الطلب',fabric:'القماش',color:'اللون',finish:'التشطيب',added:'تمت الإضافة إلى السلة',addFirst:'أضف قطعة أولاً',no3d:'عرض ثلاثي الأبعاد غير مدعوم على هذا الجهاز',viewBtn:'عرض 3D',addCard:'أضف',
msg:'مرحباً لوميير، أرغب بطلب:',tot:'المجموع',hi:'مرحباً لوميير، أنا'},
en:{nShop:'Collection',nCraft:'Craft',nContact:'Contact',basket:'Basket',h1:'Luxury furniture that lights up your home',hp:'Sofas, tables and statement pieces in refined designs. Turn any piece in 3D before you buy.',cta1:'Explore the collection',cta2:'Talk to us',
coll:'The Collection',collSub:'Select any piece to open it in 3D. Drag to rotate, scroll or pinch to zoom, and pick your fabric and colour.',fAll:'All',fSofa:'Sofas',fTable:'Tables',fChair:'Chairs',
f1t:'Hand-finished',f1p:'Every frame, stitch and gold detail is checked by hand.',f2t:'Choose your fabric',f2p:'Velvet, leather, linen or bouclé in many colours. Ask us for custom shades.',f3t:'Delivered with care',f3p:'We arrange delivery and placement. Message us to confirm your area.',
cT:"Let's furnish your space",cS:'Call, message or send us a note. We usually reply the same day.',call:'Call',qT:'Quick message',pName:'Your name',pPhone:'Phone (optional)',pMsg:"Tell us what you're looking for",send:'Send on WhatsApp',
hint:'Drag to rotate · Scroll to zoom',add:'Add to basket',basketT:'Your basket',total:'Total',order:'Order on WhatsApp',empty:'Your basket is empty. Open any piece to add it.',
po:'Price on order',fabric:'Fabric',color:'Colour',finish:'Finish',added:'added to basket',addFirst:'Add a piece first',no3d:'3D view is not supported on this device',viewBtn:'View in 3D',addCard:'Add',
msg:'Hello Lumiere, I would like to order:',tot:'Total',hi:"Hello Lumiere, I'm"}};
/* Set to false to show the numeric prices again. Any single product can also use p:null to always show 'price on order'. */
const PRICE_ON_ORDER=true;
const t=k=>I18N[lang][k]||k,L=a=>a[lang==='ar'?0:1];

/* ---------- Catalogue ---------- */
const FABRICS=[{k:'velvet',n:['قطيفة','Velvet'],m:1},{k:'leather',n:['جلد','Leather'],m:1.25},{k:'linen',n:['كتان','Linen'],m:1},{k:'boucle',n:['بوكليه','Bouclé'],m:1.08}];
const GOLD=['ذهبي','Gold',0xc9a24b],CHAR=['فحمي','Charcoal',0x2b2b2e],IVO=['عاجي','Ivory',0xe8e0cf],EME=['زمردي','Emerald',0x1f5c47],BUR=['عنابي','Burgundy',0x5a1a26],NAV=['كحلي','Navy',0x1c2a4a];
const PRODUCTS=[
{id:1,n:['كنبة أورورا','Aurora Sofa'],c:'Sofa',p:1850,s:3,d:['كنبة ثلاثية عميقة بوسائد مريحة وأرجل ذهبية.','Deep three-seat sofa with plush cushions and gold tapered legs.'],cols:[GOLD,CHAR,IVO,EME],dist:7.8},
{id:2,n:['كنبة فيلور','Velour Loveseat'],c:'Sofa',p:1250,s:2,d:['كنبة ثنائية صغيرة بمساند دائرية ناعمة للغرف الصغيرة.','Compact two-seater with soft rounded arms for smaller rooms.'],cols:[EME,IVO,BUR,GOLD],dist:6.4},
{id:3,n:['كنبة نوار الكبيرة','Noir Grand Sofa'],c:'Sofa',p:2400,s:4,d:['كنبة بأربعة مقاعد لصالات المعيشة الواسعة.','A four-seat statement sofa for generous living rooms.'],cols:[CHAR,IVO,GOLD,NAV],dist:9.4},
{id:4,n:['طاولة رخام','Marble Coffee Table'],c:'Table',p:780,t:'rect',d:['سطح حجري مصقول على أرجل ذهبية نحيفة مع رف سفلي.','Polished stone top on slim gold legs with a lower shelf.'],cols:[['رخام أبيض','White marble',0xe9e6df],['رخام أسود','Black marble',0x1a1a1a],['رخام أخضر','Green marble',0x1f5c47]],dist:6.2},
{id:5,n:['طاولة أوربت الدائرية','Orbit Round Table'],c:'Table',p:640,t:'round',d:['طاولة دائرية بقاعدة ذهبية.','Round pedestal table finished in a gold base.'],cols:[['رخام أبيض','White marble',0xe9e6df],['رخام أسود','Black marble',0x1a1a1a],['جوز','Walnut',0x5b3a22]],dist:5.6},
{id:6,n:['كرسي لوميير','Lumiere Armchair'],c:'Chair',p:920,t:'arm',d:['كرسي استرخاء منحوت يكمل أي طقم كنب.','Sculpted lounge chair that completes any sofa set.'],cols:[GOLD,IVO,EME,CHAR],dist:5.4}];
PRODUCTS.forEach(p=>p.fab=p.c!=='Table');
const priced=p=>!PRICE_ON_ORDER&&p.p!=null,pt=(p,f)=>priced(p)?fmt(price(p,f)):t('po');
const price=(p,f)=>Math.round(p.p*(p.fab?FABRICS[f].m:1)/10)*10,fmt=n=>'$'+n.toLocaleString('en-US');

/* ---------- 3D models ---------- */
const mat=(c,r=.7)=>new T.MeshStandardMaterial({color:c,roughness:r}),gold=()=>new T.MeshStandardMaterial({color:0xd9a727,roughness:.25,metalness:.9});
const tx={};
function tex(k){if(tx[k])return tx[k];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#888';x.fillRect(0,0,128,128);
if(k==='linen'){for(let i=0;i<128;i+=2){x.fillStyle=i%4?'#aaa':'#666';x.fillRect(i,0,1,128);x.fillRect(0,i,128,1)}}
else if(k==='boucle'){for(let i=0;i<260;i++){x.strokeStyle=Math.random()>.5?'#ccc':'#555';x.lineWidth=3;x.beginPath();x.arc(Math.random()*128,Math.random()*128,2+Math.random()*4,0,6.3);x.stroke()}}
else{const s=k==='leather'?3:1;for(let i=0;i<2500;i++){const v=100+Math.random()*100|0;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(Math.random()*128,Math.random()*128,s,s)}}
const q=new T.CanvasTexture(c);q.wrapS=q.wrapT=T.RepeatWrapping;const r=k==='boucle'?2:4;q.repeat.set(r,r);return tx[k]=q}
function fabMat(k,c){const o={velvet:{roughness:.92,bumpScale:.3},leather:{roughness:.38,bumpScale:.8,clearcoat:.35,clearcoatRoughness:.4},linen:{roughness:1,bumpScale:1.2},boucle:{roughness:1,bumpScale:2.2}}[k];return new T.MeshPhysicalMaterial({color:c,bumpMap:tex(k),...o})}
function rb(w,h,d,r,m,b=.06){const s=new T.Shape(),W=w-2*b,H=h-2*b,R=Math.min(r,W/2,H/2),x=-W/2,y=-H/2;
s.moveTo(x+R,y);s.lineTo(x+W-R,y);s.quadraticCurveTo(x+W,y,x+W,y+R);s.lineTo(x+W,y+H-R);s.quadraticCurveTo(x+W,y+H,x+W-R,y+H);s.lineTo(x+R,y+H);s.quadraticCurveTo(x,y+H,x,y+H-R);s.lineTo(x,y+R);s.quadraticCurveTo(x,y,x+R,y);
const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:5,curveSegments:6});g.center();const e=new T.Mesh(g,m);e.castShadow=e.receiveShadow=true;return e}
const at=(o,x,y,z,rx=0)=>{o.position.set(x,y,z);o.rotation.x=rx;return o};
const cyl=(a,b,h,m,s=24)=>{const e=new T.Mesh(new T.CylinderGeometry(a,b,h,s),m);e.castShadow=true;return e};
function build(p,col,fi=0){const g=new T.Group(),f=p.fab?fabMat(FABRICS[fi].k,col):mat(col,.18),au=gold(),legs=(dx,dz,h,r)=>[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>g.add(at(cyl(r,r*.6,h,au),a*dx,h/2,b*dz)));
if(p.s){const n=p.s,W=n*1.15+.9;g.add(at(rb(W,.5,1.4,.2,f),0,.55,0));
for(let i=0;i<n;i++){const x=(i-(n-1)/2)*1.15;g.add(at(rb(1.1,.32,1.1,.12,f),x,.9,.14));g.add(at(rb(1.1,.85,.4,.2,f),x,1.35,-.52,-.14))}
[-1,1].forEach(s=>g.add(at(rb(.45,1,1.4,.2,f),s*(W/2-.22),.88,0)));legs(W/2-.2,.5,.32,.045)}
else if(p.t==='rect'){g.add(at(rb(3,.14,1.6,.07,f,.04),0,.82,0));g.add(at(rb(2.6,.06,1.2,.05,mat(0x15110a,.5),.02),0,.28,0));legs(1.35,.7,.8,.04)}
else if(p.t==='round'){g.add(at(cyl(1.2,1.2,.12,f,64),0,.9,0));g.add(at(cyl(.2,.28,.84,au),0,.45,0));g.add(at(cyl(.8,.85,.06,au,64),0,.03,0))}
else{g.add(at(rb(1.6,.5,1.5,.2,f),0,.5,0));g.add(at(rb(1.4,.3,1.2,.12,f),0,.84,.1));g.add(at(rb(1.5,1.2,.45,.22,f),0,1.25,-.55,-.18));
[-1,1].forEach(s=>g.add(at(rb(.4,.85,1.5,.18,f),s*.85,.78,0)));legs(.65,.55,.3,.045)}
return g}
function lights(sc){sc.add(new T.HemisphereLight(0xfff1cf,0x1a1206,.8));
const d=new T.DirectionalLight(0xfff0d0,1.1);d.position.set(4,7,5);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sc.add(d);
const p=new T.PointLight(0xe3b73f,.9,20);p.position.set(-5,3,3);sc.add(p);
const fl=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.45}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;sc.add(fl);
const ring=new T.Mesh(new T.RingGeometry(4.2,4.25,96),new T.MeshBasicMaterial({color:0xe3b73f,transparent:true,opacity:.35,side:2}));ring.rotation.x=-Math.PI/2;ring.position.y=.01;sc.add(ring)}

/* thumbnails are rendered on demand and cached */
const thumbs={};let TR;
function thumb(p,i){const k=p.id+'_'+i;if(thumbs[k])return thumbs[k];
try{if(!TR){TR=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});TR.setSize(560,420);TR.shadowMap.enabled=true}
const sc=new T.Scene();lights(sc);const m=build(p,p.cols[i][2],0);m.rotation.y=.6;sc.add(m);
const cam=new T.PerspectiveCamera(35,4/3,.1,100);cam.position.set(0,p.dist*.38,p.dist);cam.lookAt(0,.65,0);TR.render(sc,cam);return thumbs[k]=TR.domElement.toDataURL('image/png')}catch(e){return ''}}

/* ---------- Basket ---------- */
let cart=[],flt='all';
const toast=m=>{const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1900)};
function add(p,i,f){const k=[p.id,i,f].join('_'),x=cart.find(c=>c.k===k);x?x.q++:cart.push({k,p,i,f,q:1});draw();toast(lang==='ar'?t('added'):L(p.n)+' '+t('added'));const b=$('#cc');b.classList.add('pop');setTimeout(()=>b.classList.remove('pop'),300)}
const sum=()=>cart.reduce((a,c)=>a+(priced(c.p)?c.q*price(c.p,c.f):0),0),tots=()=>{const u=cart.some(c=>!priced(c.p)),n=sum();return n?fmt(n)+(u?' + '+t('po'):''):(u?t('po'):fmt(0))};
function draw(){$('#cc').textContent=cart.reduce((a,c)=>a+c.q,0);const el=$('#items');el.innerHTML=cart.length?'':`<p class="empty">${t('empty')}</p>`;
cart.forEach(c=>{const d=document.createElement('div');d.className='it';const fn=c.p.fab?L(FABRICS[c.f].n)+' · ':'';
d.innerHTML=`<img alt="" src="${thumb(c.p,c.i)}"><div><b>${L(c.p.n)}</b><br><small>${fn}${L(c.p.cols[c.i])} · ${pt(c.p,c.f)}</small><div class="q"><button aria-label="-">−</button>${c.q}<button aria-label="+">+</button></div></div><button aria-label="x" style="background:none;color:var(--mu);font-size:1.1rem">✕</button>`;
const [m,pl]=d.querySelectorAll('.q button');m.onclick=()=>{c.q--;if(c.q<1)cart=cart.filter(z=>z!==c);draw()};pl.onclick=()=>{c.q++;draw()};d.lastElementChild.onclick=()=>{cart=cart.filter(z=>z!==c);draw()};el.append(d)});
$('#tt').textContent=tots()}
const drawer=o=>{$('#dr').classList.toggle('open',o);$('#sc').classList.toggle('open',o)};
$('#cb').onclick=()=>drawer(true);$('#dx').onclick=$('#sc').onclick=()=>drawer(false);
$('#co').onclick=()=>{if(!cart.length)return toast(t('addFirst'));const l=cart.map(c=>`• ${L(c.p.n)} (${c.p.fab?L(FABRICS[c.f].n)+', ':''}${L(c.p.cols[c.i])}) x${c.q}${priced(c.p)?' - '+fmt(price(c.p,c.f)*c.q):' - '+t('po')}`).join('\n');
window.open(`https://wa.me/${WA}?text=`+encodeURIComponent(t('msg')+'\n'+l+'\n'+t('tot')+': '+tots()),'_blank')};

/* ---------- Product grid ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function renderGrid(){const g=$('#grid');g.innerHTML='';PRODUCTS.forEach((p,n)=>{if(flt!=='all'&&p.c!==flt)return;const c=document.createElement('article');c.className='card in';c.tabIndex=0;
c.innerHTML=`<div class="th"><img alt="${L(p.n)}" src="${thumb(p,0)}"><span class="tag">${t(p.c==='Sofa'?'fSofa':p.c==='Table'?'fTable':'fChair')} · ${t('viewBtn')}</span></div><h3>${L(p.n)}</h3><p class="d">${L(p.d)}</p><div class="row"><span class="price">${pt(p,0)}</span><button class="add">${t('addCard')}</button></div>`;
c.onclick=e=>e.target.closest('.add')?add(p,0,0):openV(p);c.onkeydown=e=>{if(e.key==='Enter')openV(p)};g.append(c)})}
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;flt=b.dataset.f;document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));renderGrid()};

/* ---------- 3D viewer ---------- */
let R,sc,cam,grp,cur,ci=0,fi=0,ry=.6,rx=.2,dist=7,td=7,auto=true,raf,drag=false,lx,ly;
function initV(){R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.toneMapping=T.ACESFilmicToneMapping;$('#cv').prepend(R.domElement);
sc=new T.Scene();lights(sc);cam=new T.PerspectiveCamera(35,1,.1,100);const c=R.domElement,zoom=v=>td=Math.max(cur.dist*.5,Math.min(cur.dist*1.5,v));
c.onpointerdown=e=>{drag=true;auto=false;lx=e.clientX;ly=e.clientY;c.setPointerCapture(e.pointerId)};c.onpointerup=()=>drag=false;
c.onpointermove=e=>{if(!drag)return;ry+=(e.clientX-lx)*.008;rx=Math.max(-.1,Math.min(1.2,rx+(e.clientY-ly)*.006));lx=e.clientX;ly=e.clientY};
c.addEventListener('wheel',e=>{e.preventDefault();zoom(td+e.deltaY*.01)},{passive:false});
let pd=0;c.addEventListener('touchmove',e=>{if(e.touches.length==2){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(pd)zoom(td-(d-pd)*.03);pd=d}});c.addEventListener('touchend',()=>pd=0);
new ResizeObserver(()=>{const b=$('#cv');R.setSize(b.clientWidth,b.clientHeight);cam.aspect=b.clientWidth/b.clientHeight;cam.updateProjectionMatrix()}).observe($('#cv'))}
function setModel(){if(grp)sc.remove(grp);grp=build(cur,cur.cols[ci][2],fi);sc.add(grp);
document.querySelectorAll('#sw button').forEach((b,j)=>b.classList.toggle('on',j===ci));document.querySelectorAll('#fabs button').forEach((b,j)=>b.classList.toggle('on',j===fi));$('#vp').textContent=pt(cur,fi)}
function viewerText(){if(!cur)return;$('#vt').textContent=t(cur.c==='Sofa'?'fSofa':cur.c==='Table'?'fTable':'fChair');$('#vn').textContent=L(cur.n);$('#vd').textContent=L(cur.d);
$('#fl').textContent=cur.fab?t('fabric'):'';$('#fl').style.display=cur.fab?'':'none';$('#cl').textContent=t(cur.fab?'color':'finish');
const fb=$('#fabs');fb.style.display=cur.fab?'':'none';fb.innerHTML='';FABRICS.forEach((f,j)=>{const b=document.createElement('button');b.textContent=L(f.n);b.onclick=()=>{fi=j;setModel()};fb.append(b)});
const s=$('#sw');s.innerHTML='';cur.cols.forEach((c,j)=>{const b=document.createElement('button');b.title=L(c);b.setAttribute('aria-label',L(c));b.style.background='#'+c[2].toString(16).padStart(6,'0');b.onclick=()=>{ci=j;setModel()};s.append(b)});setModel()}
function loop(){raf=requestAnimationFrame(loop);if(auto)ry+=.006;dist+=(td-dist)*.08;grp.rotation.y=ry;cam.position.set(0,.65+Math.sin(rx)*dist*.7,Math.cos(rx)*dist);cam.lookAt(0,.65,0);R.render(sc,cam)}
function openV(p){cur=p;ci=0;fi=0;if(!R)try{initV()}catch(e){toast(t('no3d'));return}
dist=p.dist*1.3;td=p.dist;auto=true;viewerText();$('#va').onclick=()=>{add(p,ci,fi);closeV()};$('#view').classList.add('open');cancelAnimationFrame(raf);loop()}
function closeV(){$('#view').classList.remove('open');setTimeout(()=>{if(!$('#view').classList.contains('open'))cancelAnimationFrame(raf)},500)}
$('#vx').onclick=closeV;$('#view').onclick=e=>{if(e.target.id==='view')closeV()};addEventListener('keydown',e=>{if(e.key==='Escape'){closeV();drawer(false)}});

/* ---------- Contact form, theme, language ---------- */
$('#qf').onsubmit=e=>{e.preventDefault();window.open(`https://wa.me/${WA}?text=`+encodeURIComponent(`${t('hi')} ${$('#fn').value}${$('#fp').value?' ('+$('#fp').value+')':''}.\n${$('#fm').value}`),'_blank')};
function setTheme(x){theme=x;document.documentElement.dataset.theme=x;$('#th').textContent=x==='dark'?'☀':'☾';try{localStorage.setItem('lm_theme',x)}catch(e){}}
function setLang(x){lang=x;const h=document.documentElement;h.lang=x;h.dir=x==='ar'?'rtl':'ltr';
document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
$('#lg').textContent=x==='ar'?'EN':'عربي';renderGrid();draw();viewerText();try{localStorage.setItem('lm_lang',x)}catch(e){}}
$('#th').onclick=()=>setTheme(theme==='dark'?'light':'dark');$('#lg').onclick=()=>setLang(lang==='ar'?'en':'ar');
const lg=$('#logo');addEventListener('pointermove',e=>{if(innerWidth<820)return;lg.style.transform=`perspective(1000px) rotateY(${(e.clientX/innerWidth-.5)*8}deg) rotateX(${-(e.clientY/innerHeight-.5)*6}deg)`});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
setTheme(theme);setLang(lang);
