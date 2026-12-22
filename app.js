const groups = [
 {name:"Kullanıcı",icon:"♟",items:[["Kullanıcı 1","♟"],["Yeni kullanıcı oluştur","＋"],["Kapat","⏻"]]},
 {name:"Ayarlar",icon:"⚙",items:[["Sistem Ayarları","⚙"],["Tema Ayarları","▧"],["Tarih ve Saat Ayarları","◷"],["Güç Tasarrufu Ayarları","◉"],["Aksesuar Ayarları","⌘"],["Yazıcı Ayarları","▤"],["Ekran Ayarları","▣"],["Ses Ayarları","♫"],["Güvenlik Ayarları","▣"],["Ağ Ayarları","⌁"]]},
 {name:"Fotoğraf",icon:"▧",items:[["Fotoğraf Galerisi","▧"],["USB Aygıtı","▣"],["Slayt Gösterisi","▤"]]},
 {name:"Müzik",icon:"♫",items:[["Müzik Çalar","♫"],["USB Aygıtı","▣"],["Çalma Listeleri","☷"]]},
 {name:"Video",icon:"▶",items:[["Video Oynatıcı","▶"],["USB Aygıtı","▣"],["Video Arama","⌕"]]},
 {name:"Oyun",icon:"♜",items:[["Oyun","♜"],["Kayıtlı Veriler Yardımcı Programı","▤"],["Oyun Verileri Yardımcı Programı","▣"],["Uzaktan Oynatma","⌁"]]},
 {name:"Ağ",icon:"◎",items:[["İnternet Tarayıcısı","◎"],["Arama","⌕"],["Uzaktan Oynatma","⌁"]]}
];
let categoryIndex=0, itemIndex=0;
const cats=document.getElementById("categories"), items=document.getElementById("items");
const sectionLabel=document.getElementById("sectionLabel"), toast=document.getElementById("toast");
function render(){
 cats.innerHTML="";
 groups.forEach((g,i)=>{const b=document.createElement("button");b.className="category"+(i===categoryIndex?" active":"");b.textContent=g.icon;b.title=g.name;b.setAttribute("aria-label",g.name);b.onclick=()=>{categoryIndex=i;itemIndex=0;render()};cats.appendChild(b)});
 const g=groups[categoryIndex];sectionLabel.textContent=g.name;items.innerHTML="";
 g.items.forEach(([name,icon],i)=>{const d=document.createElement("div");d.className="menu-item"+(i===itemIndex?" selected":"");d.setAttribute("role","option");d.setAttribute("aria-selected",i===itemIndex?"true":"false");d.innerHTML=`<span class="mini">${icon}</span><span>${name}</span>`;d.onclick=()=>{itemIndex=i;render();activate()};d.ondblclick=activate;items.appendChild(d)});
}
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove("show"),2100)}
function activate(){const name=groups[categoryIndex].items[itemIndex][0];notify(name+" — simülatör önizlemesi");}
function moveCategory(n){categoryIndex=(categoryIndex+n+groups.length)%groups.length;itemIndex=0;render()}
function moveItem(n){const len=groups[categoryIndex].items.length;itemIndex=(itemIndex+n+len)%len;render()}
document.addEventListener("keydown",e=>{
 if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," "].includes(e.key))e.preventDefault();
 if(e.key==="ArrowLeft")moveCategory(-1);if(e.key==="ArrowRight")moveCategory(1);
 if(e.key==="ArrowUp")moveItem(-1);if(e.key==="ArrowDown")moveItem(1);
 if(e.key==="Enter"||e.key===" ")activate();
 if(e.key==="Escape"||e.key==="Backspace")notify("Ana menü");
});
let touchX=0,touchY=0;
document.addEventListener("touchstart",e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY},{passive:true});
document.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))moveCategory(dx<0?1:-1);else if(Math.abs(dy)>35)moveItem(dy<0?1:-1)},{passive:true});
function clock(){document.getElementById("clock").textContent=new Intl.DateTimeFormat("tr-TR",{hour:"2-digit",minute:"2-digit"}).format(new Date())}
clock();setInterval(clock,15000);render();

// Soft original wave-like ambient lines drawn locally; no console/firmware assets.
const canvas=document.getElementById("wave"),ctx=canvas.getContext("2d");let w,h,t=0;
function resize(){w=canvas.width=innerWidth*devicePixelRatio;h=canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);w=innerWidth;h=innerHeight}
addEventListener("resize",resize);resize();
function draw(){ctx.clearRect(0,0,w,h);t+=.003;
 for(let j=0;j<9;j++){ctx.beginPath();let base=h*(.43+j*.026);for(let x=0;x<=w+8;x+=8){let y=base+Math.sin(x*.004+t+j*.34)*19+Math.sin(x*.0018-t*1.5+j)*26+(x/w)*-24;if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.strokeStyle=`rgba(160,225,255,${.045+j*.006})`;ctx.lineWidth=1.1;ctx.stroke()}
 requestAnimationFrame(draw)}
draw();
