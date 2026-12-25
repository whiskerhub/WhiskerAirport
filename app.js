(function(){
"use strict";

/* ============================== DATA ============================== */

const DESTINATIONS = {
  paris:  { name:"Paris", flag:"", landmark:"",
    obstacles:[{e:"",l:"Eyfel Kulesi"},{e:"",l:"kaçak kruvasan"},{e:"",l:"uçan peynir tekeri"}],
    jokes:["Paris'e indi inmesine ama valizinde artık bir kruvasan var.","Eyfel Kulesi'ne çok yaklaştı, tüyleri hâlâ diken diken."],
    confetti:["#5b8def","#ffffff","#ff6f91"] },
  italy:  { name:"İtalya", flag:"", landmark:"",
    obstacles:[{e:"",l:"ananaslı pizza"},{e:"",l:"uçan spagetti"},{e:"",l:"başıboş gondol"}],
    jokes:["İtalya'ya vardı ve ilk sözü 'ananas pizzaya konur mu' oldu.","Gondolun içine düşmemek için son anda kanat çırptı."],
    confetti:["#4caf50","#ffffff","#e53935"] },
  japan:  { name:"Japonya", flag:"", landmark:"",
    obstacles:[{e:"",l:"fırlayan suşi"},{e:"",l:"koi bayrağı"},{e:"",l:"Fuji Dağı"}],
    jokes:["Fuji Dağı'nı sıyırarak geçti, suşi tabağını devirmeden indi.","İniş anonsunu miyavlayarak dinledi."],
    confetti:["#ffffff","#e53935","#ffc93c"] },
  egypt:  { name:"Mısır", flag:"", landmark:"",
    obstacles:[{e:"",l:"piramit"},{e:"",l:"aceleci deve"},{e:"",l:"mumya sargısı"}],
    jokes:["Piramidin gölgesine kondu, deveyle göz göze geldi.","Mumya sargısına dolaşmadan indi, gurur duyulası bir iniş."],
    confetti:["#ffc93c","#e0a015","#8a6d3b"] },
  mexico: { name:"Meksika", flag:"", landmark:"",
    obstacles:[{e:"",l:"uçan taco"},{e:"",l:"kaktüs"},{e:"",l:"konfeti patlaması"}],
    jokes:["Taco'ya çarpmadan sıyırdı, kaktüse selam çaktı.","Konfetilerin arasından süzülerek indi."],
    confetti:["#4caf50","#e53935","#ffc93c"] },
  usa:    { name:"Amerika", flag:"", landmark:"",
    obstacles:[{e:"",l:"dev hamburger"},{e:"",l:"Özgürlük Heykeli"},{e:"",l:"beyzbol topu"}],
    jokes:["Özgürlük Heykeli'ni turlayıp hamburgeri ıskaladı.","Beyzbol topundan son anda kaçtı, alkışları hak etti."],
    confetti:["#3c5bdb","#e53935","#ffffff"] }
};

const CATS = [
  { name:"Pamuk", dest:"paris",  fur:["#fff8ec","#f3e6cf"], stripes:false, seat:"3B",
    greet:"Miyav! Ben hazırım, sadece biraz mama fazlam var galiba…",
    excuse:"Valizime şeyyy... 17 kilo mama koymuştum da, gerekli olur diye düşündüm." },
  { name:"Zeytin", dest:"italy", fur:["#4a4a4a","#232323"], stripes:false,
    greet:"Ciao! Valizimde sadece lazanya var, inan bana hiç fazlası yok.",
    excuse:"Aslında iki tane lazanya tepsisi ve bir de yedek çatal koydum, ihtiyaç olabilir diye." },
  { name:"Boncuk", dest:"japan", fur:["#eab06e","#c98846"], stripes:true, seat:"7A",
    greet:"Merhaba, uçuş yorar mı bilmiyorum ama origami kağıtlarımı yanımdan ayırmam.",
    excuse:"14 paket origami kağıdı, 3 tane de yastık koydum, uçakta sıkılırım diye." },
  { name:"Sarman", dest:"egypt", fur:["#e5983e","#c47624"], stripes:true, seat:"12C",
    greet:"Piramitleri görmeye can atıyorum, valizimi de ona göre hazırladım.",
    excuse:"Güneş kremi, şapka, bir de tam 9 kilo kum... kum torbası gibi bir şey, sorma." },
  { name:"Minnoş", dest:"mexico", fur:["#f7dcb0","#e8bd82"], stripes:false,
    greet:"¡Hola! Taco denemeden dönmem, o yüzden acil durum atıştırmalığı getirdim.",
    excuse:"Yanımda 6 paket taco cipsi var, uçakta acıkırsam diye tabii ki." },
  { name:"Duman", dest:"usa", fur:["#9aa4b0","#707c88"], stripes:false, seat:"1A",
    greet:"Uçmaya bayılırım! Valizim de benim kadar heyecanlı, biraz ağır oldu belki.",
    excuse:"Beyzbol kartlarım, bir kedi maması yığını, bir de neden bilmiyorum ama bir tuğla koymuşum." }
];

const PLANES = [
  { id:"classic",  name:"Klasik Kanat", price:0,   desc:"Filomuzun güvenilir başlangıç uçağı.",
    body:["#7fc4ec","#3f8fc4"], accent:"#ffffff" },
  { id:"catEars",  name:"Kedi Kulaklı Yıldız", price:250, desc:"Burnunda kedi suratı olan şirin bir jet.",
    body:["#ffc2d3","#ff8fab"], accent:"#fff3f6" },
  { id:"eagle",    name:"Kartal Kanat", price:400, desc:"Sivri kanatlı, gaga burunlu yırtıcı model.",
    body:["#e0a556","#a86a24"], accent:"#f6dfa4" },
  { id:"rocketCat",name:"Roket Mırnav", price:600, desc:"Kedi suratlı, alev kuyruklu roket-uçak.",
    body:["#f2705f","#c33322"], accent:"#ffdca0" }
];

const OVERWEIGHT_LIMIT = 10;
const SAVE_KEY = "whiskerairport_save_v2";

/* ============================== STATE ============================== */

let state = {
  wallet:0, owned:["classic"], selected:"classic",
  queueIndex:0, currentCat:null, overweightFeeBanked:0, soundOn:true, loadKg:8, fuel:"orta"
};

async function loadSave(){
  try{
    const raw = localStorage.getItem(SAVE_KEY);
    if(raw){
      const p = JSON.parse(raw);
      state.wallet = p.wallet || 0;
      state.owned = (p.owned && p.owned.length) ? p.owned : ["classic"];
      state.selected = p.selected || "classic";
      state.soundOn = p.soundOn !== undefined ? p.soundOn : true;
    }
  }catch(e){}
  updateWalletDisplay();
  updateSoundBtn();
}
async function saveGame(){
  try{
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      wallet:state.wallet, owned:state.owned, selected:state.selected, soundOn:state.soundOn
    }));
  }catch(e){ console.warn("Kaydedilemedi:", e); }
}

/* ============================== HELPERS ============================== */

function $(id){ return document.getElementById(id); }
function show(id){ document.body.classList.toggle("flying", id==="screen-flight"); document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active")); $(id).classList.add("active"); }
function rand(a,b){ return Math.random()*(b-a)+a; }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }

function toast(msg){
  const wrap = $("toastWrap");
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = msg;
  wrap.appendChild(t);
  setTimeout(()=>t.remove(), 1750);
}

function updateWalletDisplay(){ $("walletNum").textContent = state.wallet; }
function addCoins(n){
  state.wallet += n; updateWalletDisplay();
  const w = $("walletDisplay");
  w.classList.remove("bump"); void w.offsetWidth; w.classList.add("bump");
  saveGame();
}

/* ============================== SOUND (WebAudio, no assets) ============================== */

let actx = null;
function ac(){ if(!actx){ try{ actx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } return actx; }

function tone(freq, dur, type, gainVal, delay){
  if(!state.soundOn) return;
  const ctx = ac(); if(!ctx) return;
  delay = delay||0;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(gainVal||0.14, t0+0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0+dur);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(t0); osc.stop(t0+dur+0.02);
}
function sfxCoin(){ tone(880,.12,"triangle",.13); tone(1320,.14,"triangle",.1,.05); }
function sfxHit(){ tone(160,.18,"sawtooth",.16); tone(90,.22,"sawtooth",.1,.03); }
function sfxStamp(){ tone(220,.09,"square",.1); tone(440,.09,"square",.08,.06); }
function sfxWhoosh(){ tone(300,.35,"sine",.08); tone(180,.4,"sine",.06,.08); }
function sfxClick(){ tone(600,.06,"triangle",.08); }
function sfxCoinBuy(){ tone(660,.1,"triangle",.12); tone(990,.12,"triangle",.1,.06); tone(1320,.16,"triangle",.09,.12); }

function updateSoundBtn(){ $("soundBtn").textContent = state.soundOn ? "SES" : "SESSİZ"; }
$("soundBtn").addEventListener("click", ()=>{
  state.soundOn = !state.soundOn;
  updateSoundBtn(); saveGame();
  if(state.soundOn) sfxClick();
});

document.querySelectorAll(".btn, .icon-btn").forEach(b=>{
  b.addEventListener("click", ()=>{ if(b.id!=="soundBtn") sfxClick(); });
});

/* ============================== CAT SVG ============================== */

let catSvgUid = 0;
function catSVG(cat, opts){
  opts = opts || {};
  const size = opts.size || 104;
  const [furA, furB] = cat.fur;
  const uid = "cat"+(catSvgUid++);
  const stripes = cat.stripes ? `
    <g clip-path="url(#clip-${uid})" opacity="0.28">
      <path d="M14 34 L34 24 M20 46 L44 32 M18 58 L46 46 M26 70 L54 58" stroke="#000" stroke-width="4" stroke-linecap="round"/>
    </g>` : "";
  return `
  <svg viewBox="0 0 104 104" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="furGrad-${uid}" cx="38%" cy="30%" r="75%">
        <stop offset="0%" stop-color="${furA}"/>
        <stop offset="100%" stop-color="${furB}"/>
      </radialGradient>
      <clipPath id="clip-${uid}"><circle cx="52" cy="58" r="34"/></clipPath>
    </defs>
    <ellipse cx="52" cy="96" rx="30" ry="6" fill="#1c3144" opacity="0.12"/>
    <path class="tail-sway" d="M78 78 C 96 76, 100 58, 88 48" fill="none" stroke="url(#furGrad-${uid})" stroke-width="9" stroke-linecap="round"/>
    <path d="M24 40 L14 12 L38 30 Z" fill="url(#furGrad-${uid})"/>
    <path d="M80 40 L90 12 L66 30 Z" fill="url(#furGrad-${uid})"/>
    <path d="M24 38 L19 20 L34 30 Z" fill="#ffd3de" opacity="0.85"/>
    <path d="M80 38 L85 20 L70 30 Z" fill="#ffd3de" opacity="0.85"/>
    <circle cx="52" cy="58" r="34" fill="url(#furGrad-${uid})"/>
    ${stripes}
    <ellipse cx="38" cy="70" rx="7" ry="4.5" fill="#fff" opacity="0.55"/>
    <ellipse cx="66" cy="70" rx="7" ry="4.5" fill="#fff" opacity="0.55"/>
    <g class="blink">
      <ellipse cx="42" cy="56" rx="4.2" ry="5.6" fill="#1c3144"/>
      <ellipse cx="62" cy="56" rx="4.2" ry="5.6" fill="#1c3144"/>
      <circle cx="43.3" cy="53.5" r="1.3" fill="#fff"/>
      <circle cx="63.3" cy="53.5" r="1.3" fill="#fff"/>
    </g>
    <path d="M48 65 Q52 68 56 65" stroke="#1c3144" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M52 62 L48 65 M52 62 L56 65" stroke="#1c3144" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M50 60 L52 63 L54 60 Z" fill="#ff6f91"/>
    <g stroke="#1c3144" stroke-width="1.6" opacity="0.55" stroke-linecap="round">
      <path d="M20 60 L34 58 M18 66 L34 64 M70 58 L84 60 M70 64 L86 66"/>
    </g>
  </svg>`;
}

function mountCat(container, cat){
  const cv = document.createElement("canvas"); cv.width = cv.height = 40;
  const img = new Image();
  img.onload = ()=>{
    // keskin piksel: yarı saydamları temizle, renkleri sadeleştir, koyu kontur ekle
    const x = cv.getContext("2d"); x.drawImage(img, 0, 0, 40, 40);
    const d = x.getImageData(0,0,40,40), p = d.data;
    const solid = i => p[i+3] > 120;
    const mask = []; for(let i=0;i<p.length;i+=4) mask.push(solid(i));
    for(let n=0;n<1600;n++){
      const i = n*4, cx = n%40, cy = (n/40)|0;
      if(mask[n]){ for(let k=0;k<3;k++) p[i+k] = Math.min(255, Math.round(p[i+k]/32)*32); p[i+3]=255; }
      else if((cx>0&&mask[n-1])||(cx<39&&mask[n+1])||(cy>0&&mask[n-40])||(cy<39&&mask[n+40])){ p[i]=38; p[i+1]=34; p[i+2]=58; p[i+3]=255; }
      else p[i+3]=0;
    }
    x.putImageData(d,0,0);
  };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(catSVG(cat, {}).trim().replace("<svg ", '<svg width="104" height="104" '));
  container.innerHTML = ""; container.appendChild(cv);
}

/* ============================== PARALLAX CLOUDS ============================== */
function spawnClouds(){
  const layer = $("cloudLayer");
  for(let i=0;i<6;i++){
    const c = document.createElement("div");
    c.className = "cloud";
    c.style.top = rand(12,70)+"vh";
    c.style.animationDuration = rand(34,68)+"s";
    c.style.animationDelay = "-"+rand(0,60)+"s";
    layer.appendChild(c);
  }
}

/* ============================== PLANE SPRITES (piksel) ============================== */

const PLANE_SRC = {
 "classic": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAoCAYAAABOzvzpAAACPElEQVR4Xu2ZPUvDUBSG48cmOFkERwfB0eCiiPgTSldHO4hTZ1EHK86dxKGOrtKfICK6SBwFBwcHQXQSXK2c2NPeJvfjnCQ3beJ9xvY2N+/b955zmnqew/GvmZCpX1pc7+pceX65k36uiExHbxrELx+29Vqa9W5ZTIgZINLxWzEjqkHDCw0qiQmxKJMS0OOpWS/8cZjUZ738pDIAjoKpYI47qQwAim5CagOKbkLMAGhvUNy4FDUJmSQAKaIJ2jkgKeNQGKmDGsuAy9qc2ZNax7wmB/yVajjOm4yQjsLR+yMJ7zEzW8lB3jDfXx+xPYPHvy8CjNCZMDQJQnTxg2XCX6kqkyAdhdOY8DpV8U5v3/v+na8N6qyN93bvf6TflbhvLwlSE6RtEBxLiig+io33gP2N+dheKmOiZNoGR4XOWARSLetOpTBABSUFyidCaepAnlBEYj2QFUPWHABsX30m0pdkvAaMT6dIqOcXqQHQN6F/Zp0CjhgwjLPehKoVshPAGYoQ2JwjBsRnbb4KpQHUFATBm/LiFFRHQ2zF7YszyqUGhvsLQ+t1g5A2ARQTxM24ZoD4xsGRt7W5KhV4ffMQvl7f2TOaEBUtpo88CqvA/pk0lrIjgOJNtE6O+0s4+2OC2D+GZOBF8BcWF87518GZUE3CEVYRpF4UsfFcgHsPJkY2CUIqxHirgBqBZC0eYCUga0ITiM8fbYgHrP3JifEHkaq/2KjToS3xuRhgwqY4CtZqAEUYZY3D4XA4LPILbw0FEqD9lQoAAAAASUVORK5CYII=",
 "catEars": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAoCAYAAABOzvzpAAACaElEQVR4Xu2ZsUoDQRCGV/EdRBAEhaSyMpUEsTFdHsEmYpMi2AmiFiEIdmJhI9r4COm0ERGrdBaSgIIgiE8RmcM9Nnu7M7O3t3ck3lclucnNzn8zO3N3QpSU/GvmTNFXVjfHmCqjjxfj/6aRBX3REHy/toPG0hRiPCsiJARQqdwcJoQY7Z0LEGhWREikMicDJM3BQyHlAGukMpBjA8xPY90C1D7FtfESAEqBs5AsAX/Dq0v0lBwbiZcAQBEiACACJT7HxluAIkXIgoQAsLnA5uZKEZnAucKUTSYZIAktAqe2OTYq1kmQGoZspMmevDC1TnQQ0qm0muRahwybPKi2O5Ebal4wDkJyY5NwAo9ZW8ojvknev60+QQhMhAkBXOtnWsBEMGYANWhgvNU3xNnzT2xyJ77izyGO7Ypl43JUv4BNBGMblPWTBjV4nRDHgKP6YsKXTRidTNtgUWDCSmzzwEwIYIOTBU5tkINeeyohjlGACJhfZwFGt33Kp5G0AxI1kJ1wVoPMJkYBoG9W2x2vbmCCCkYFBHOxp7B1AecMcBqK/gDnLsFA8D6t2AX06S5nMPocvJL+GrfXVgE4pXHf2id9qKzU1ie+Y4MQmgGcUlCdccTQ0/zg+FRsb9WMAT4+DaLfG70uKYIetJp97FHYhnzykjYtTSUAVx6Cp7jodWMTF//cmyHWHiAVhI2RWrDv5ofhMqFSd4ESlgAS7kkl1DO7NLiugaKwSRC6gpreNtQyyTp4wCkDsiZ6w6TUOEaI4AG0Dfog0z96Tmh5xcZpgUCo4HMRgCJkcByC7QGcwDg2JSUlJSUB+QXJ7ihu5BaqYAAAAABJRU5ErkJggg==",
 "eagle": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAoCAYAAABOzvzpAAACeklEQVR4Xu2ZMUsDQRCFT7ETsVCwDKTQKoXYSLQVf4B10lmkEGxsRBRFbGwEixR2phbELrERkWChWKTSIpBS0NI6MjlGN3u7O7O3dzEb76tC7pK79+bt7OQSBBkZ/5oxlfr5fLFrcuWt3VR+zkcm5JsG8Wv5d0JLsTsqJkQMEDm9OIwYsbN5EIQGjYYJkSjzEhBy257zfjmME1kfeZwMgKVANcxhx8kAwHcTnA3w3YSIAbC9QXOzxdckJJIAxEcTjHNAXIahMXIHNSsDyut50pMyecZgKFXDcZ4yQjkIYWNDOMKRXGFpMAoFOq1n7TVL1S+jCX0GQHRrlUntl/mKyQRlAlxMmKo0gpOH3x9TW63Sj29pHDsv1JR1Ea8L6ExQboNwclxE8TJpHAN2V6Pbts4YmUS3wb/CZKyIancaCQN0yCl4vZrpmSAaoX0i5NIHBgkn6tAPYFmDAcjCxmfvpdUcAFzW27H0xRmvAerp1HR9hb4fzfwCM4JyCcABl0aYFJT4uED1cUCyToDNUITbD6eSCCYlXIL05GmLKB4wPt3lDEbNl472HqqPs+wqmpZIZfnDSmdxMdd3vphmeTQ2GgBwTEBEM2zFXzduIiLv7p96750dH5EmyKIRHIBAhyyeTACC2wZnZ0C3OesXq769t6+tMIhHONcXhQMq0SJkAkQ4P3OTEo6IBthACUesmqDpSzmP07HiYJJpzZvgCuNilQAVmAqq8iBYPgfeM8VfTkHS4tk9QIdt1VVwk5CGeCcDKPFi3HV/sf21+FgGcCLPFcbp0mlj1QO4Vce4UrtGWrG2gW2AqfJY8WEQZAvbAEQ0wmfhzlDxzsjwg2+yRz0f/0UyqAAAAABJRU5ErkJggg==",
 "rocketCat": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAoCAYAAABOzvzpAAACmUlEQVR4Xu2ZMUvDUBDHX7WLgyA4dJUKirgWQdHi5ig4+AEcxMFBUBxEHbQ4iIODk0M/gJuDg5tUUZCuIgq6d1AEB8fIRa6myXt399K8hmp+WBRzzXv/f+7duyRKZWT8a3I69SPFKY9y5fn1Vvu9biQiBMQv9tFSzr7UnzEhT0ndP1+OHN6ZP1Vg0FlxyvsLmRArA5C0MgGylDNfEgP0dOO6Bbg6JY1pywBYCpKJJAmMVysNkKeUxCBtGQCkYQIAJnDmS2LaNiBNE5IgYgAUFyhutqSRCZIrzMUkkgGIaxMka1sSE8TYCXLNkIk42dMpdFsn2QiFWR2nqy+w2ik1DOX6hx/B9QvaRggLGyIRjhQmJ7i5JU7j7t54TjCCMqHFANv10y1QJmgzgGs0KN6rF+rgptEMOaouNf92cWxjqaqdTnBcwGSCdhuE4ELp0//YEhQfxsUxYGu6EBnLZEyYiAHe4Yz3tNKr1NyYrfbUoIxFTP1A0wAQDh9feBeJp5BkQc4XDehEXz6qRr2fHCRtJCKxHujqQD63ef1jwuWj6MqfPPzsr7bEbZC4hmxofYGfCtG/+I0QmAC/Pf/HkA0JwIkJAobZxHOYdoGWTjBihAabpgiBwW3EgPh2tmIbtK1w0wisDwS1pxfBeIPGGNPSwFYWqPS/Ccb4pTw63BJv1QiFsekOTWZsfw5qMwDEr23vqtlySSvwqlb3/39c2WNNCIsOZp+4FTaBT17ipqVuCaB4DhCP2IwvvRkS3Q2ig2VFvzAxYbP+KYLLgoO7C0REBiDSkyLcM7s42M6BI9EnQjZAVgTT2wTUiLgXQILTd3yYAdQSkDZISV95xJkBQfGmV2xpiwecG8Dh6spKcVYDJMIkMRkZGRkZDvkG8YM1N49hy9IAAAAASUVORK5CYII="
};
const PLANE_IMG = {};
Object.keys(PLANE_SRC).forEach(id=>{ const i = new Image(); i.src = PLANE_SRC[id]; PLANE_IMG[id] = i; });

function drawPlane(ctx, cx, cy, scale, skinId, opts){
  const img = PLANE_IMG[skinId] || PLANE_IMG.classic;
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.translate(cx, cy);
  if(opts && opts.tilt) ctx.rotate(opts.tilt);
  ctx.drawImage(img, -32*scale, -20*scale, 64*scale, 40*scale);
  ctx.restore();
}

function renderPlanePreview(canvas, skinId){
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);
  drawPlane(ctx, canvas.width/2, canvas.height/2, Math.max(1, Math.floor(canvas.width/64)), skinId);
}

let previewRAF = null;
function animatePreview(){
  const canvas = $("previewCanvas");
  function tick(){
    renderPlanePreview(canvas, state.selected);
    previewRAF = requestAnimationFrame(tick);
  }
  cancelAnimationFrame(previewRAF);
  tick();
}

/* ============================== CHECK-IN FLOW ============================== */

function startShift(){
  state.queueIndex = 0;
  const slot = $("heroCatSlot");
  nextCatCheckin();
  show("screen-checkin");
}

function nextCatCheckin(){
  if(state.queueIndex >= CATS.length){
    state.queueIndex = 0;
    toast("Vardiya tamamlandı! Yeni kediler geldi");
  }
  state.currentCat = Object.assign({}, CATS[state.queueIndex]);
  state.currentCat.flight = "WA" + Math.floor(100+Math.random()*899);
  state.currentCat.seat = state.currentCat.seat || (Math.ceil(Math.random()*20)+String.fromCharCode(65+Math.floor(Math.random()*5)));
  state.currentCat.gate = "G" + Math.ceil(Math.random()*9);
  state.currentCat.weight = +(rand(4,15)).toFixed(1);
  state.overweightFeeBanked = 0;
  state.loadKg = state.currentCat.weight;
  state.fuel = "orta"; markFuel();

  $("queueNote").textContent = "Sıradaki yolcu — " + (state.queueIndex+1) + " / " + CATS.length;
  $("ciName").textContent = state.currentCat.name;
  const dest = DESTINATIONS[state.currentCat.dest];
  $("ciDest").textContent = dest.name + " uçuşu";
  $("ciGreeting").textContent = "\u201C" + state.currentCat.greet + "\u201D";
  mountCat($("ciAvatar"), state.currentCat);

  $("stampEl").classList.remove("show");
  $("ticketDetails").style.display = "none";
  $("stepLuggage").style.display = "none";
  $("stepBoard").style.display = "none";
  $("luggageResult").innerHTML = "";
  $("scaleNum").textContent = "0.0 kg";
  $("limitVal").textContent = OVERWEIGHT_LIMIT;
  $("scaleNeedle").style.transform = "translate(-50%,-100%) rotate(-60deg)";
  $("btnCheckTicket").disabled = false;
  $("btnWeigh").disabled = false;

  show("screen-checkin");
}

$("btnCheckTicket").addEventListener("click", ()=>{
  const cat = state.currentCat, dest = DESTINATIONS[cat.dest];
  $("fFlight").textContent = cat.flight;
  $("fSeat").textContent = cat.seat;
  $("fGate").textContent = cat.gate;
  $("fDest").textContent = dest.name;
  $("ticketDetails").style.display = "block";
  $("stampEl").classList.add("show");
  sfxStamp();
  $("btnCheckTicket").disabled = true;
  $("stepLuggage").style.display = "block";
  toast("Bilet onaylandı");
});

$("btnWeigh").addEventListener("click", ()=>{
  $("btnWeigh").disabled = true;
  const target = state.currentCat.weight;
  const dur = 900, start = performance.now();
  function tick(t){
    const p = clamp((t-start)/dur, 0, 1);
    const eased = 1 - Math.pow(1-p, 3);
    const cur = target*eased;
    $("scaleNum").textContent = cur.toFixed(1) + " kg";
    const deg = -60 + (cur/20)*120;
    $("scaleNeedle").style.transform = `translate(-50%,-100%) rotate(${deg}deg)`;
    if(p<1){ requestAnimationFrame(tick); } else finishWeigh();
  }
  requestAnimationFrame(tick);

  function finishWeigh(){
    const over = target - OVERWEIGHT_LIMIT;
    const box = $("luggageResult");
    if(over > 0){
      const fee = Math.ceil(over*8);
      box.innerHTML = `
        <div class="over-box">
          <b> ${over.toFixed(1)} kg fazla!</b>
          <div class="speech" style="margin-top:8px;">"${state.currentCat.excuse}"</div>
          <div class="actions"><button class="btn pink" id="btnFee">Ücret Al (+${fee}), uçak ağır</button><button class="btn ghost" id="btnDrop">Fazlayı Bırak, uçak hafif</button></div>
        </div>`;
      $("btnFee").addEventListener("click", ()=>{
        addCoins(fee); sfxCoinBuy();
        state.overweightFeeBanked = fee;
        box.innerHTML = `<div class="ok-box"> Ücret alındı, valiz kabul edildi.</div>`;
        revealBoardStep();
      }, {once:true});
      $("btnDrop").addEventListener("click", ()=>{
        state.loadKg = OVERWEIGHT_LIMIT;
        box.innerHTML = `<div class="ok-box">Fazlalık bırakıldı, valiz ${OVERWEIGHT_LIMIT} kg.</div>`;
        revealBoardStep();
      }, {once:true});
    } else {
      box.innerHTML = `<div class="ok-box"> Valiz uygun ağırlıkta, sorun yok.</div>`;
      revealBoardStep();
    }
  }
});

function revealBoardStep(){ $("stepBoard").style.display = "block"; }

function markFuel(){
  document.querySelectorAll("[data-fuel]").forEach(b=> b.classList.toggle("ghost", b.dataset.fuel !== state.fuel));
}
document.querySelectorAll("[data-fuel]").forEach(b=> b.addEventListener("click", ()=>{ state.fuel = b.dataset.fuel; markFuel(); }));

$("btnBoard").addEventListener("click", ()=>{
  show("screen-boarding");
  sfxWhoosh();
  const dest = DESTINATIONS[state.currentCat.dest];
  $("boardDestText").textContent = state.currentCat.name + " " + dest.name + " uçuşuna bindiriliyor…";
  animatePreview();
  let n = 3;
  $("countdownEl").textContent = n;
  $("countdownEl").style.animation = "none"; void $("countdownEl").offsetWidth; $("countdownEl").style.animation = "";
  const iv = setInterval(()=>{
    n--;
    if(n<=0){
      clearInterval(iv);
      cancelAnimationFrame(previewRAF);
      startFlight();
    } else {
      $("countdownEl").textContent = n;
      $("countdownEl").style.animation = "none"; void $("countdownEl").offsetWidth; $("countdownEl").style.animation = "countPulse .7s ease";
    }
  },700);
});

/* ============================== FLIGHT GAME (dokun, yüksel) ============================== */

const VW = 360; let VH = 600;          // oyun alanı (her ekranda aynı fizik)
const PX = 95; let GROUND = VH - 26;
const GATES = 16, SPACING = 215;
const FUEL = { az:{taps:40, extra:0}, orta:{taps:55, extra:40}, tam:{taps:75, extra:90} };

let game = null, rafId = null;

function startFlight(){
  show("screen-flight");
  const canvas = $("gameCanvas");
  const wr = $("canvasWrap");
  VH = clamp(Math.round(VW * wr.clientHeight / wr.clientWidth), 420, 800); GROUND = VH - 26;
  canvas.width = VW*2; canvas.height = VH*2;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(2,0,0,2,0,0);

  const load = clamp((state.loadKg - 4)/11, 0, 1);   // 0 hafif, 1 ağır
  const fuel = FUEL[state.fuel];
  game = {
    canvas, ctx,
    y:VH*0.45, vy:0,
    gravity: 820 + 300*load + fuel.extra,
    flap: 300 - 35*load,
    fuel: fuel.taps, fuelMax: fuel.taps,
    gates:[], particles:[],
    spawned:0, passed:0, dist:0, lastTime:null, safe:0,
    lives:3, hits:0, coinsCollected:0,
    started:false, paused:false, ended:false,
    dest: DESTINATIONS[state.currentCat.dest]
  };
  renderLives();
  updateProgress();
  sfxWhoosh();
  cancelAnimationFrame(rafId);
  rafId = requestAnimationFrame(loop);
}

function renderLives(){
  $("livesEl").innerHTML = Array.from({length:3}).map((_,i)=>
    `<span class="${i < game.lives ? 'alive':''}"></span>`).join("");
}

function updateProgress(){
  const pct = (game.passed/GATES*100).toFixed(1);
  $("progressFill").style.width = pct+"%";
  $("progressPlane").style.left = pct+"%";
}

function flap(){
  if(!game || game.ended || game.paused) return;
  game.started = true;
  if(game.fuel <= 0) return;
  game.fuel--;
  game.vy = -game.flap;
  tone(420,.07,"square",.05);
  if(game.fuel === 0) toast("Yakıt bitti!");
}

function loop(now){
  if(!game || game.ended) return;
  if(game.lastTime === null) game.lastTime = now;
  const dt = Math.min(0.033, (now - game.lastTime)/1000);
  game.lastTime = now;
  if(!game.paused && game.started) update(dt);
  render(now);
  if(!game.ended) rafId = requestAnimationFrame(loop);
}

function damage(msg){
  if(game.safe > 0) return;
  game.safe = 1.3; game.hits++; game.lives--;
  renderLives();
  const lost = Math.min(3, game.coinsCollected);
  game.coinsCollected -= lost;
  spawnPop(PX, game.y, "-"+lost, "#d9466a");
  toast(msg);
  sfxHit(); screenShake();
  if(game.lives <= 0) endFlight(true);
}

function update(dt){
  const speed = 128 + game.passed*3;
  game.vy = Math.min(420, game.vy + game.gravity*dt);
  game.y += game.vy*dt;
  game.safe -= dt;
  if(game.y < 22){ game.y = 22; game.vy = 0; }
  if(game.y > GROUND - 16){
    game.y = GROUND - 16; game.vy = -game.flap;
    if(game.fuel <= 0){ endFlight(true); return; }
    damage("Yere sürttü!");
    if(game.ended) return;
  }

  game.dist -= speed*dt;
  if(game.dist <= 0 && game.spawned < GATES){
    const gap = 190 - game.spawned*1.5;
    const top = rand(55, GROUND - gap - 70);
    game.gates.push({x:VW+40, top, gap, passed:false, coin:Math.random()<0.75});
    game.spawned++; game.dist = SPACING;
  }

  for(const g of game.gates){
    g.x -= speed*dt;
    const inX = PX+34 > g.x-28 && PX-34 < g.x+28;
    if(inX && (game.y-14 < g.top || game.y+14 > g.top+g.gap)){
      damage("Çarptı!");
      if(game.ended) return;
    }
    if(g.coin && Math.abs(g.x-PX) < 30 && Math.abs(game.y-(g.top+g.gap/2)) < 28){
      g.coin = false; game.coinsCollected++;
      spawnPop(PX, game.y-20, "+1", "#b97f06"); sfxCoin();
    }
    if(!g.passed && g.x+28 < PX-34){ g.passed = true; game.passed++; updateProgress(); }
  }
  game.gates = game.gates.filter(g=>g.x > -50);

  game.particles.forEach(p=>{ p.y -= 40*dt; p.life -= dt; });
  game.particles = game.particles.filter(p=>p.life>0);

  if(game.passed >= GATES) endFlight(false);
}

function spawnPop(x,y,text,color){ game.particles.push({x,y,text,color,life:0.9}); }
function screenShake(){
  const wrap = $("canvasWrap");
  wrap.classList.remove("shake"); void wrap.offsetWidth; wrap.classList.add("shake");
  $("flashOverlay").classList.add("hit");
  setTimeout(()=> $("flashOverlay").classList.remove("hit"), 110);
}

function box(ctx,x,y,w,h,c){ ctx.fillStyle=c; ctx.fillRect(Math.round(x),Math.round(y),w,h); }

// alttaki engel: kontrol kulesi
function drawTower(ctx,x,y){
  box(ctx,x-18,y+30,36,GROUND-y-30,"#26223a");
  box(ctx,x-15,y+30,30,GROUND-y-30,"#c9ccd9");
  box(ctx,x+6,y+30,9,GROUND-y-30,"#a2a6bd");
  for(let k=y+48;k<GROUND-12;k+=30) box(ctx,x-6,k,12,12,"#5b7fa6");
  box(ctx,x-30,y,60,33,"#26223a");
  box(ctx,x-27,y+3,54,6,"#e8645a");
  box(ctx,x-27,y+9,54,15,"#5cb8e8");
  for(let k=-12;k<=12;k+=12) box(ctx,x+k-1,y+9,3,15,"#26223a");
  box(ctx,x-27,y+24,54,6,"#c9ccd9");
}
// üstteki engel: fırtına bulutu
function drawStorm(ctx,x,bottom,now){
  box(ctx,x-18,0,36,bottom-24,"#77819c");
  for(let k=10;k<bottom-44;k+=36){ box(ctx,x-27,k,54,24,"#77819c"); box(ctx,x-21,k+18,42,6,"#66708c"); }
  box(ctx,x-24,bottom-45,48,45,"#5a6380");
  box(ctx,x-30,bottom-36,60,27,"#5a6380");
  box(ctx,x-18,bottom-42,30,6,"#8b95b0");
  if(Math.floor(now/260)%3===0){
    box(ctx,x-3,bottom-30,6,12,"#ffd94a"); box(ctx,x-9,bottom-21,9,6,"#ffd94a"); box(ctx,x-9,bottom-18,6,15,"#ffd94a");
  }
}

function render(now){
  const ctx = game.ctx;
  box(ctx,0,0,VW,VH,"#9fd8f5");
  const shift = game.started ? (now/60) % 180 : 0;
  for(let i=0;i<4;i++){
    const x = i*180 - shift;
    box(ctx,x+20,120,60,15,"#d8f1fc"); box(ctx,x+35,108,30,12,"#d8f1fc");
    box(ctx,x+100,330,48,12,"#c6eafb"); box(ctx,x+112,321,24,9,"#c6eafb");
  }
  for(const g of game.gates){
    drawStorm(ctx, g.x, g.top, now);
    drawTower(ctx, g.x, g.top+g.gap);
    if(g.coin){
      const cy = g.top+g.gap/2;
      box(ctx,g.x-6,cy-9,12,18,"#b97f06"); box(ctx,g.x-9,cy-6,18,12,"#b97f06");
      box(ctx,g.x-6,cy-6,12,12,"#ffc93c"); box(ctx,g.x-3,cy-3,3,6,"#fff1b8");
    }
  }
  box(ctx,0,GROUND,VW,VH-GROUND,"#4c5560");
  box(ctx,0,GROUND,VW,4,"#7fc98a");
  const dash = game.started ? (now/8) % 48 : 0;
  for(let x=-dash;x<VW;x+=48) box(ctx,x,GROUND+13,24,4,"#ffffff");

  if(!(game.safe > 0 && Math.floor(now/90)%2)){
    drawPlane(ctx, PX, game.y, 1.5, state.selected, {tilt:clamp(game.vy/900,-0.3,0.45)});
  }

  // yakıt
  box(ctx,10,10,104,14,"#26223a");
  box(ctx,12,12,Math.round(100*game.fuel/game.fuelMax),10, game.fuel/game.fuelMax < 0.25 ? "#e8564a" : "#ffc93c");
  ctx.textAlign="left"; ctx.font="bold 11px Piksel, monospace"; ctx.fillStyle="#26223a";
  ctx.fillText("YAKIT "+game.fuel, 10, 38);
  ctx.textAlign="right"; ctx.font="bold 14px Piksel, monospace";
  ctx.fillText(game.passed+" / "+GATES, VW-10, 22);

  ctx.textAlign="center"; ctx.font="bold 15px Piksel, monospace";
  game.particles.forEach(p=>{ ctx.fillStyle=p.color; ctx.fillText(p.text,p.x,p.y); });
  if(!game.started){
    ctx.fillStyle="#26223a";
    ctx.fillText("Başlamak için dokun", VW/2, VH*0.68);
  }
}

function attachControls(){
  $("gameCanvas").addEventListener("pointerdown", e=>{ e.preventDefault(); flap(); });
  window.addEventListener("keydown", e=>{
    if(!$("screen-flight").classList.contains("active")) return;
    if(e.code === "Space" || e.code === "ArrowUp"){ e.preventDefault(); if(!e.repeat) flap(); }
  });
}
attachControls();

$("pauseBtn").addEventListener("click", ()=>{
  if(!game || game.ended) return;
  game.paused = true;
  $("pauseModal").classList.add("show");
});
$("resumeBtn").addEventListener("click", ()=>{
  if(!game) return;
  game.paused = false; game.lastTime = null;
  $("pauseModal").classList.remove("show");
});
$("endFlightBtn").addEventListener("click", ()=>{
  $("pauseModal").classList.remove("show");
  if(game){ game.paused = false; endFlight(true); }
});

function endFlight(failed){
  if(!game || game.ended) return;
  game.ended = true;
  const coinsEarned = failed ? Math.floor(game.coinsCollected*5/2) : game.coinsCollected*5 + 20;
  addCoins(coinsEarned);
  sfxWhoosh();

  const dest = game.dest;
  $("landLandmark").style.backgroundImage = `url(${PLANE_SRC[state.selected]})`;
  $("landTitle").textContent = failed ? "Acil iniş!" : state.currentCat.name + " " + dest.name + "'a indi!";
  $("landJoke").textContent = failed ? state.currentCat.name + " bu sefer varamadı. Yükü ve yakıtı bir daha düşün." : pick(dest.jokes);
  $("earnCoins").textContent = "+" + coinsEarned;
  $("earnHits").textContent = game.hits;

  show("screen-landing");
  if(!failed) launchConfetti(dest.confetti);
}

$("nextCatBtn").addEventListener("click", ()=>{ state.queueIndex++; nextCatCheckin(); });
$("shopFromLandBtn").addEventListener("click", openShop);

/* ============================== CONFETTI ============================== */
function launchConfetti(colors){
  const layer = $("confettiLayer");
  layer.innerHTML = "";
  const n = 42;
  for(let i=0;i<n;i++){
    const p = document.createElement("div");
    p.className = "confetti-piece";
    const w = rand(5,9), h = w*rand(1.4,2.4);
    p.style.width = w+"px"; p.style.height = h+"px";
    p.style.left = rand(0,100)+"%";
    p.style.background = pick(colors);
    p.style.animationDuration = rand(1.1,2.1)+"s";
    p.style.animationDelay = rand(0,0.4)+"s";
    layer.appendChild(p);
  }
  setTimeout(()=>{ layer.innerHTML=""; }, 2600);
}

/* ============================== SHOP ============================== */

function openShop(){ renderShop(); $("shopModal").classList.add("show"); }
$("shopBtn").addEventListener("click", openShop);
$("closeShop").addEventListener("click", ()=> $("shopModal").classList.remove("show"));
$("shopModal").addEventListener("click", e=>{ if(e.target.id==="shopModal") $("shopModal").classList.remove("show"); });

function renderShop(){
  const wrap = $("planeList");
  wrap.innerHTML = "";
  PLANES.forEach(p=>{
    const owned = state.owned.includes(p.id);
    const equipped = state.selected === p.id;
    const card = document.createElement("div");
    card.className = "plane-card" + (equipped ? " equipped" : "");
    card.innerHTML = `
      <canvas width="76" height="76"></canvas>
      <div class="pinfo"><h3>${p.name}</h3><p>${p.desc}</p></div>
      <div class="pact">
        ${owned
          ? `<button class="btn ${equipped ? 'ghost':'secondary'}" data-act="equip" data-id="${p.id}" ${equipped?'disabled':''}>${equipped ? 'Takılı' : 'Seç'}</button>`
          : `<span class="price-tag">${p.price} <i class="coin"></i></span><button class="btn" data-act="buy" data-id="${p.id}">Satın Al</button>`
        }
      </div>`;
    wrap.appendChild(card);
    renderPlanePreview(card.querySelector("canvas"), p.id);
  });

  wrap.querySelectorAll("button[data-act]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.dataset.id;
      if(btn.dataset.act === "buy"){
        const plane = PLANES.find(pl=>pl.id===id);
        if(state.wallet >= plane.price){
          state.wallet -= plane.price;
          state.owned.push(id);
          state.selected = id;
          updateWalletDisplay(); saveGame(); sfxCoinBuy();
          toast(plane.name + " hangara eklendi!");
          renderShop();
        } else { toast("Yeterli madeni paran yok"); }
      } else if(btn.dataset.act === "equip"){
        state.selected = id; saveGame(); renderShop();
        toast("Uçak değiştirildi");
      }
    });
  });
}

/* ============================== HERO CAT ============================== */
function mountHeroCat(){
  const slot = $("heroCatSlot");
  const demoCat = { name:"Pati", fur:["#f3e6cf","#e8d3ab"], stripes:true };
  const wrap = document.createElement("div");
  wrap.className = "avatar-frame";
  mountCat(wrap, demoCat);
  slot.appendChild(wrap);
}

/* ============================== BOOT ============================== */

$("startBtn").addEventListener("click", startShift);

spawnClouds();
mountHeroCat();
loadSave();

})();

/* telefonda çift dokunma / iki parmakla yakınlaştırmayı engelle */
["dblclick","gesturestart","gesturechange"].forEach(t=> document.addEventListener(t, e=>e.preventDefault(), {passive:false}));
document.getElementById("canvasWrap").addEventListener("touchstart", e=>e.preventDefault(), {passive:false});
document.getElementById("progressPlane").style.backgroundImage = "url(" + ("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAoCAYAAABOzvzpAAACPElEQVR4Xu2ZPUvDUBSG48cmOFkERwfB0eCiiPgTSldHO4hTZ1EHK86dxKGOrtKfICK6SBwFBwcHQXQSXK2c2NPeJvfjnCQ3beJ9xvY2N+/b955zmnqew/GvmZCpX1pc7+pceX65k36uiExHbxrELx+29Vqa9W5ZTIgZINLxWzEjqkHDCw0qiQmxKJMS0OOpWS/8cZjUZ738pDIAjoKpYI47qQwAim5CagOKbkLMAGhvUNy4FDUJmSQAKaIJ2jkgKeNQGKmDGsuAy9qc2ZNax7wmB/yVajjOm4yQjsLR+yMJ7zEzW8lB3jDfXx+xPYPHvy8CjNCZMDQJQnTxg2XCX6kqkyAdhdOY8DpV8U5v3/v+na8N6qyN93bvf6TflbhvLwlSE6RtEBxLiig+io33gP2N+dheKmOiZNoGR4XOWARSLetOpTBABSUFyidCaepAnlBEYj2QFUPWHABsX30m0pdkvAaMT6dIqOcXqQHQN6F/Zp0CjhgwjLPehKoVshPAGYoQ2JwjBsRnbb4KpQHUFATBm/LiFFRHQ2zF7YszyqUGhvsLQ+t1g5A2ARQTxM24ZoD4xsGRt7W5KhV4ffMQvl7f2TOaEBUtpo88CqvA/pk0lrIjgOJNtE6O+0s4+2OC2D+GZOBF8BcWF87518GZUE3CEVYRpF4UsfFcgHsPJkY2CUIqxHirgBqBZC0eYCUga0ITiM8fbYgHrP3JifEHkaq/2KjToS3xuRhgwqY4CtZqAEUYZY3D4XA4LPILbw0FEqD9lQoAAAAASUVORK5CYII=") + ")";
