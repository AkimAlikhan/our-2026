/* You should not need to edit this file. Text and photos live in content.js */
(() => {
const $ = s => document.querySelector(s);
const C = CONTENT, calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter(k => k != null)); return n; };
const wait = ms => new Promise(r => setTimeout(r, calm ? 30 : ms));
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ── knitting ─────────────────────────────────────────────── */
const DIGITS = {
  0:".####. ###### ##..## ##..## ##..## ##..## ##..## ###### .####.",
  1:"..##.. .###.. ####.. ..##.. ..##.. ..##.. ..##.. ###### ######",
  2:".####. ###### ##..## ....## ...### ..###. .###.. ###### ######",
  3:".####. ###### ##..## ....## ..###. ....## ##..## ###### .####.",
  4:"...### ..#### .##.## ##..## ##..## ###### ###### ....## ....##",
  5:"###### ###### ##.... #####. ###### ....## ##..## ###### .####.",
  6:".####. ###### ##.... #####. ###### ##..## ##..## ###### .####.",
  7:"###### ###### ....## ...### ...##. ..###. ..##.. ..##.. ..##..",
  8:".####. ###### ##..## ##..## .####. ##..## ##..## ###### .####.",
  9:".####. ###### ##..## ##..## ###### .##### ....## ###### .####.",
};
const MOTIF = {
  heart:".##.##. ####### ####### .#####. ..###.. ...#...",
  tree:"...#... ..###.. .#####. ..###.. .#####. ####### ...#...",
  star:"..#.#.. .##.##. ###.### ...#... ###.### .##.##. ..#.#..",
};
const YARN = { // base, main pattern, second pattern
  raspberry:["#b4234f","#fadce1","#f191a9"], powder:["#fadce1","#b4234f","#f191a9"],
  wine:["#4e0f2a","#f191a9","#b4234f"], peony:["#f191a9","#fff6f6","#b4234f"], snow:["#fff6f6","#b4234f","#f191a9"],
};
const mix = (hex, to, k) => "#" + [1,3,5].map(i => { const a = parseInt(hex.substr(i,2),16), b = parseInt(to.substr(i,2),16); return Math.round(a+(b-a)*k).toString(16).padStart(2,"0"); }).join("");
const ROW = .84; // stitch height relative to its width

function makeKnit(canvas, cols, rows, w, colors, at) {
  const dpr = Math.min(devicePixelRatio || 1, 2.5), h = w * ROW, W = cols * w, H = rows * h;
  canvas.width = Math.ceil(W * dpr); canvas.height = Math.ceil(H * dpr);
  canvas.style.width = W + "px"; canvas.style.height = H + "px";
  const g = canvas.getContext("2d"); g.scale(dpr, dpr);
  const sprites = colors.map(color => {
    const s = document.createElement("canvas"); s.width = Math.ceil(w*dpr); s.height = Math.ceil(h*1.5*dpr);
    const c = s.getContext("2d"); c.scale(dpr, dpr); c.lineCap = "round";
    const arm = (lw, col, dy) => { c.lineWidth = lw*w; c.strokeStyle = col;
      for (const x of [.23,.77]) { c.beginPath(); c.moveTo(x*w, .24*h+dy); c.quadraticCurveTo(x*w, .7*h+dy, (x<.5?.37:.63)*w, 1.08*h+dy); c.stroke(); } };
    arm(.42, mix(color,"#3a0519",.17), h*.05); arm(.33, color, 0); arm(.08, mix(color,"#ffffff",.28), -h*.05);
    return s;
  });
  const shade = mix(colors[0], "#3a0519", .24);
  let drawn = 0; const total = cols * rows;
  return p => {
    const goal = Math.floor(total * Math.min(1, p));
    for (; drawn < goal; drawn++) {
      const r = Math.floor(drawn/cols), k = drawn % cols, c = r % 2 ? cols-1-k : k;
      if (k === 0) { // lay the shadow of the row, then redraw the tails above it
        g.fillStyle = shade; const has = (i, y) => y >= 0 && at(i, y) != null;
        for (let a = 0, b; a < cols; a = b + 1) { for (b = a; b < cols && has(b, r); b++); if (b > a) g.fillRect(a*w, r ? r*h + h*.35 : 0, (b-a)*w, r ? h : h*1.35); }
        for (let i = 0; i < cols; i++) if (has(i, r-1)) g.drawImage(sprites[at(i, r-1)], i*w, (r-1)*h, w, h*1.5);
      }
      if (at(c, r) != null) g.drawImage(sprites[at(c, r)], c*w, r*h, w, h*1.5);
    }
    return Math.min(1, drawn/cols/rows) * H;
  };
}

function pattern(cols, rows, { text, motif = "heart", big, line, center, top = 0 }) {
  const m = Array.from({ length: rows }, () => new Uint8Array(cols));
  const put = (art, x, y, v, z = 1) => art.split(" ").forEach((line, r) => [...line].forEach((ch, c) => {
    if (ch === "#") for (let a=0;a<z;a++) for (let b=0;b<z;b++) { const R=y+r*z+a, K=x+c*z+b; if (m[R] && K>=0 && K<cols) m[R][K]=v; } }));
  const band = (y, dir) => { // small zigzag, then a line of motifs
    for (let c=0;c<cols;c++) { const k=(c+Math.floor(cols/2)) % 4, up=[0,1,2,1][k]; const R=y+(dir>0?up:-up); if (m[R]) m[R][c]=2; }
    const art = MOTIF[motif], ah = art.split(" ").length, step = 9, n = Math.ceil(cols/step/2), x0 = Math.floor((cols-7)/2);
    const yy = dir>0 ? y+5 : y-4-ah;
    if (yy < top || yy+ah > rows-1) return; // no room for whole motifs on short screens
    for (let i=-n;i<=n;i++) put(art, x0+i*step, yy, i%2 ? 2 : 1);
    const z = dir>0 ? yy+ah+2 : yy-3;
    for (let c=0;c<cols;c++) if (m[z] && (c+Math.floor(cols/2))%2===0) m[z][c]=2;
  };
  if (line) { // a filled chart: the last point may run off the top
    const lo = rows-3, hi = top+1, y = v => lo-(lo-hi)*v/100, last = line.length-1; let prev = null;
    for (let c=0;c<cols;c++) { const f = c/(cols-1)*last, i = Math.min(last-1,Math.floor(f)), at = Math.round(y(line[i]+(line[i+1]-line[i])*(f-i)));
      for (let q=Math.max(0,at);q<rows;q++) m[q][c] = 2;
      const from = Math.min(at, prev ?? at), to = Math.max(at, prev ?? at)+1; for (let q=Math.max(0,from);q<=to&&q<rows;q++) m[q][c] = 1; prev = at; }
    return m;
  }
  let half;
  if (big) { const z = Math.max(2, Math.floor(cols*.72/7)); half = 3*z; put(MOTIF.heart, Math.floor((cols-7*z)/2), center-half, 1, z); }
  else if (text) { const z = text.length < 3 ? 2 : 1, tw = (text.length*8-2)*z; half = 5*z; [...text].forEach((d,i) => put(DIGITS[d], Math.floor((cols-tw)/2)+i*8*z, center-Math.floor(4.5*z), 1, z)); }
  if (half) { band(center+half+3, 1); if (!big) band(center-half-3, -1); }
  return m;
}

/* A length of knitting across the stage: grows downward behind a needle. */
function fabric(slide, color, opts, share = .6) {
  const W = stage.clientWidth, H = stage.clientHeight;
  const cols = Math.max(35, (opts.text||"").length*8 + 5), w = W/cols, rows = Math.round(H*share/(w*ROW));
  const headRows = Math.ceil(Math.max(66, H > W ? Math.min(W*.17, H*.09) : 0)/(w*ROW)); // keep the player controls clear
  const m = pattern(cols, rows, { ...opts, top: headRows, center: Math.round((rows+headRows)/2 - 1) });
  if (!opts.line) for (let r=0;r<Math.min(headRows,rows);r++) m[r].fill(0);
  const canvas = el("canvas"), needle = el("div","needle"), wrap = el("div","knit-wrap",canvas,needle);
  const draw = makeKnit(canvas, cols, rows, w, YARN[color], (c,r) => m[r][c]);
  slide.append(wrap);
  return t => { const p = calm ? 1 : Math.min(1, t/2.6); needle.style.top = draw(p) - 2 + "px"; needle.classList.toggle("done", p>=1); };
}
function trim(slide, color, motif = "heart") {
  const cols = 45, w = stage.clientWidth/cols, art = MOTIF[motif].split(" "), rows = art.length+4;
  const canvas = el("canvas");
  makeKnit(canvas, cols, rows, w, YARN[color], (c,r) => { const k=(c+8)%9, y=r-2; if ((r===0||r===rows-1)) return c%2?2:0; return art[y]?.[k]==="#" ? 1 : 0; })(1);
  slide.append(el("div","knit-wrap",canvas));
}

/* ── photos: finds 1.jpg, 1.jpeg, 1.png ... from just "1" ── */
const EXT = ["jpg","jpeg","png","webp","JPG","JPEG","PNG"], found = {};
function photo(pic, cls = "", word) {
  const { src: name, focus } = pic && typeof pic === "object" ? pic : { src: pic };
  const box = el("div", "ph " + cls), img = el("img"); img.alt = ""; if (focus) img.style.objectPosition = focus;
  const tries = !name ? [] : /\.\w+$/.test(name) ? ["photos/"+name] : EXT.map(e => `photos/${name}.${e}`);
  let i = 0;
  const next = () => { if (name in found && !found[name] || i >= tries.length) { if (name) found[name] = ""; img.remove(); box.classList.add("missing"); box.textContent = word || `Add photos/${name}`; } else img.src = tries[i++]; };
  img.onerror = next; img.onload = () => found[name] = img.getAttribute("src");
  box.append(img);
  if (found[name]) img.src = found[name]; else next();
  return box;
}
function preload() { for (const s of C.slides) for (const n of [s.photo, ...(s.photos||[]), ...(s.months||[]).map(m=>m.photo)]) if (n) photo(n); }

/* ── slides ───────────────────────────────────────────────── */
const nf = new Intl.NumberFormat("en-US");
function daysTogether() {
  const jan = Date.UTC(C.year,0,1), end = Date.UTC(C.year+1,0,1), s = C.togetherSince ? Date.parse(C.togetherSince) : jan;
  return Math.max(1, Math.round((end - Math.max(jan, s||jan))/864e5));
}
const fill = s => (s||"").replaceAll("{her}", C.her).replaceAll("{hours}", nf.format(daysTogether()*24));
function copy(slide, s, delay = 0, punch = delay + 1) { // the punchline lands after the title
  const c = el("div","copy", el("h2","",fill(s.title)), s.text ? el("p","",fill(s.text)) : null);
  c.style.setProperty("--d", delay+"s"); if (s.text) c.children[1].style.animationDelay = punch+"s"; slide.append(c); return c;
}
const midnight = () => new Date(C.year+1,0,1).getTime();

const BUILD = {
  cover(n,s){ const f = fabric(n,s.color,{text:String(C.year),motif:s.motif},.66); copy(n,s,1.9); return f; },
  days(n,s){ const f = fabric(n,s.color,{text:String(daysTogether()),motif:s.motif}); copy(n,s,1.9); return f; },
  number(n,s){ const f = fabric(n,s.color,{text:String(s.value).replace(/\D/g,""),motif:s.motif}); copy(n,s,1.9); return f; },
  award(n,s){ const f = fabric(n,s.color,{big:true}); copy(n,s,1.9); return f; },
  baubles(n,s){
    const box = el("div","hang"), spots = [[6,17,40],[52,9,43],[32,39,42]];
    s.photos.slice(0,3).forEach((p,i) => { const [x,len,size] = spots[i], b = el("div","bauble",el("div","cap"),photo(p));
      b.style.cssText = `left:${x}cqw;--len:${len}cqh;--s:min(${size}cqw,${size*.56}cqh);--d:${i*.35}s,${1.1-i*1.3}s`; box.append(b); });
    n.append(box); copy(n,s,1.3);
  },
  photo(n,s){ n.classList.add("photo-slide"); if (s.wide) { n.classList.add("wide"); n.append(el("div","top-pad")); trim(n,s.color); }
    n.append(photo(s.photo,"full")); trim(n,s.color); copy(n,s,.5,2); },
  versus(n,s){
    const pad = el("div","scarves top-pad"), W = stage.clientWidth, w = W*.29/13, max = Math.max(s.left.value,s.right.value)||1;
    const fits = Math.floor(stage.clientHeight*.43/(w*ROW)), room = fits > 16 ? Math.floor((fits-3)/14)*14+3 : fits, draws = [];
    [["left",["#b4234f","#fadce1","#f191a9"]],["right",["#f191a9","#fff6f6","#b4234f"]]].forEach(([side,yarn]) => {
      const rows = Math.max(3,Math.round(room*s[side].value/max)), cv = el("canvas"), art = MOTIF.heart.split(" ");
      const d = makeKnit(cv,13,rows,w,yarn,(c,r) => { const y=r%14; if (y===0||y===2) return 2; return art[y-5]?.[c-3]==="#" ? 1 : 0; });
      const fringe = el("div","fringe"), num = el("strong","","0");
      fringe.style.background = `repeating-linear-gradient(90deg,${yarn[0]} 0 4px,transparent 4px ${W*.29/9}px)`;
      const holder = el("div",""); holder.style.height = rows*w*ROW+"px"; holder.append(cv);
      pad.append(el("div","scarf",holder,fringe,num,el("small","",s[side].name)));
      draws.push(t => { const p = calm?1:Math.min(1,t/2.8*room/rows); d(p); num.textContent = nf.format(Math.round(s[side].value*p)); fringe.classList.toggle("on",p>=1); });
    });
    pad.style.flexBasis = "auto"; n.append(pad); copy(n,s,.2,3.3);
    return t => draws.forEach(d => d(t));
  },
  top(n,s){
    n.classList.add("top-slide"); const ol = el("ol"), k = s.items.length;
    s.items.forEach((x,i) => { const li = el("li","",el("span","",String(i+1)),Array.isArray(x) ? el("span","",x[0],el("small","",x[1])) : el("span","",x)); li.style.cssText = `--fs:${Array.isArray(x) ? 8.2-i*.55 : 10.6-i*(4.8/Math.max(1,k-1))}cqw;--d:${.4+(k-1-i)*.6}s`; ol.append(li); });
    n.append(el("div","body top-pad",el("h2","",s.title),ol)); trim(n,s.color,"star");
  },
  pie(n,s){
    const N = 33, w = Math.min(stage.clientWidth*.74, stage.clientHeight*.4)/N, rows = Math.round(N/ROW), cv = el("canvas");
    const yarn = ["#b4234f","#f191a9","#4e0f2a","#f4893b"], sum = s.slices.reduce((a,x) => a+x[1], 0);
    const slice = (c,r) => { const x = c+.5-N/2, y = (r+.5)*ROW-N/2; if (Math.hypot(x,y) > N/2) return null;
      let a = (Math.atan2(x,-y)/(2*Math.PI)+1)%1*sum, i = 0; while (i < s.slices.length-1 && a >= s.slices[i][1]) a -= s.slices[i++][1]; return i%4; };
    const d = makeKnit(cv,N,rows,w,yarn,slice), key = el("ul","key");
    s.slices.forEach(([name,v],i) => { const dot = el("i"), li = el("li","",dot,el("span","",name),el("b","",v+"%")); dot.style.background = yarn[i%4]; li.style.animationDelay = 1.8+i*.9+"s"; key.append(li); });
    n.classList.add("pie-slide"); n.append(el("div","top-pad pie",cv));
    const c = copy(n,s,.2,2.2+s.slices.length*.9); c.children[0].after(key);
    return t => d(calm?1:t/2.2);
  },
  bars(n,s){
    const W = stage.clientWidth, w = W*.19/8, max = Math.max(...s.bars.map(b => b[1])), box = el("div","bars top-pad"), room = Math.floor(stage.clientHeight*.4/(w*ROW)), draws = [];
    const dark = s.color === "wine", calmYarn = dark ? ["#f191a9","#fadce1"] : ["#f191a9","#b4234f"];
    s.bars.forEach(([name,v,say],i) => {
      const end = i === s.bars.length-1, rows = Math.max(2,Math.round(room*v/max)), cv = el("canvas"), col = el("div","bar"), top = el("strong","",say||"0"), start = .3+i*.75, dur = end ? 1.3 : .6;
      makeKnit(cv,8,rows,w,end ? ["#f4893b","#fff6f6"] : calmYarn,(c,r) => r%7===2 ? 1 : 0)(1);
      top.classList.toggle("words",!!say); col.append(top,cv,el("small","",name)); box.append(col);
      draws.push(t => { const p = calm ? 1 : Math.max(0,Math.min(1,(t-start)/dur)), e = 1-(1-p)**3; cv.style.clipPath = `inset(${(1-e)*100}% 0 0 0)`; top.style.transform = `translateY(${(1-e)*rows*w*ROW}px)`; top.style.opacity = p ? 1 : 0; if (!say) top.textContent = Math.round(v*e); });
    });
    n.append(box); copy(n,s,.2,4.6); return t => draws.forEach(d => d(t));
  },
  line(n,s){
    const f = fabric(n,s.color,{line:s.points},.58), axis = el("div","axis"); ["Jan","Apr","Aug","Dec"].forEach(x => axis.append(el("span","",x)));
    n.append(axis); copy(n,s,1.4,3.4); return f;
  },
  forecast(n,s){
    const cloud = '<path d="M7 15a4 4 0 0 1 .5-8 5 5 0 0 1 9.5 1A3.5 3.5 0 0 1 17 15z"/>';
    const I = { fog:'<path d="M4 7h13M7 11h13M4 15h11M9 19h10"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
      storm:cloud+'<path d="M12.5 13l-3 4.5h4l-2 4"/>', wind:'<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/>' };
    I.clear = '<path d="M12 20C6 15 3.5 12 3.5 8.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8.5 1.5C20.5 12 18 15 12 20z"/>';
    const list = el("ul","forecast");
    s.rows.forEach(([time,ic,words],i) => { const mark = el("i","ic-"+ic), li = el("li","",el("time","",time),mark,el("span","",words)); mark.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${I[ic]||I.sun}</svg>`; li.style.animationDelay = .6+i*1.2+"s"; list.append(li); });
    const c = copy(n,s,.1,1+s.rows.length*1.2); c.classList.add("top-pad"); c.children[0].after(list);
  },
  quiz(n,s){
    const c = copy(n,{title:s.title},.2), box = el("div","answers"), reply = el("p","reply"); c.classList.add("top-pad"); reply.setAttribute("aria-live","polite"); waiting = true;
    s.answers.forEach(a => { const b = el("button","",a); b.onclick = () => { if (!waiting) return; b.classList.add("picked"); reply.textContent = s.text; answered(); }; box.append(b); });
    c.append(box,reply);
  },
  terms(n,s){
    const c = copy(n,{title:s.title},.1), ol = el("ol","clauses"), b = el("button","agree",s.button), sign = el("p","reply"); c.classList.add("top-pad"); sign.setAttribute("aria-live","polite"); waiting = true;
    s.clauses.forEach((x,i) => { const li = el("li","",x); li.style.animationDelay = .5+i*.7+"s"; ol.append(li); });
    b.onclick = () => { if (!waiting) return; b.classList.add("picked"); b.textContent = "Agreed"; sign.textContent = s.text; burst(); answered(); };
    c.append(ol,b,sign);
  },
  song(n,s){ const a = el("div","disc-area top-pad",el("div","disc",photo(s.photo))); n.append(a); copy(n,s,.6); },
  months(n,s){
    n.classList.add("months-slide"); const doors = el("div","doors");
    s.months.forEach((m,i) => { const d = el("div","door",m.name); d.style.setProperty("--d",.7+i*.42+"s"); doors.append(el("div","cell",photo(m.photo,"",m.word||m.name),d)); });
    n.append(el("div","body top-pad",el("h2","",s.title),doors));
  },
  finale(n,s){
    const left0 = midnight()-Date.now(), before = left0 > 0;
    const f = fabric(n,s.color,{text:String(C.year+(before?0:1)),motif:s.motif},.56);
    const c = copy(n,{title:before?s.before:s.after,text:before?"":s.text},1.6), clock = el("div","count");
    if (before) c.append(clock);
    const again = el("button","","Watch again"), read = el("button","","Read the letter");
    again.onclick = () => go(0); read.onclick = backToLetter;
    c.append(el("div","actions",again,read));
    let last = "";
    const tick = () => {
      const s = Math.max(0,Math.ceil((midnight()-Date.now())/1000)), d = Math.floor(s/86400);
      const str = d ? `${d} ${d===1?"day":"days"}` : [s/3600,s/60%60,s%60].map(x => String(Math.floor(x)).padStart(2,"0")).join(":");
      if (str !== last) { last = str; clock.replaceChildren(...(d ? [document.createTextNode(str)] : [...str].map(ch => el(ch===":"?"i":"span","",ch)))); }
      if (s === 0) { burst(); go(index); }
    };
    if (before) { tick(); live = tick; }
    return f;
  },
};
const SECONDS = { bars:11, line:11, forecast:13, quiz:10, terms:13, cover:8, days:8, number:8, award:8, baubles:9, photo:8, versus:10, top:12, pie:12, song:8, months:13, finale:6 };

/* ── player ───────────────────────────────────────────────── */
const stage = $("#stage"), holder = $("#slide"), bars = $("#bars");
const ICON = { pause:'<path d="M8 5v14M16 5v14"/>', play:'<path fill="currentColor" d="M8 5l11 7-11 7z"/>',
  on:'<path d="M4 10v4h4l5 4V6L8 10zM17 9a4 4 0 0 1 0 6"/>', off:'<path d="M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4"/>' };
const icon = (b,n,label) => { b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`; b.setAttribute("aria-label",label); };
let index = 0, t = 0, length = 8, draw = null, live = null, stuck = false, held = false, playing = false, last = 0, waiting = false;
const REPLY = 4.5; // seconds to read the reply once she has tapped
function answered() { waiting = false; t = Math.max(t, length-REPLY); }
const fillers = C.slides.map(() => { const b = el("b"); bars.append(el("i","",b)); return b; });
const stopped = () => stuck || held || document.hidden;

function sync() {
  stage.classList.toggle("paused", stopped());
  icon($("#pause"), stuck ? "play" : "pause", stuck ? "Play" : "Pause");
  Music.run(!(playing && stopped()));
}
function go(i) {
  index = Math.max(0, Math.min(C.slides.length-1, i));
  const s = C.slides[index], n = el("div", "slide c-"+s.color);
  t = 0; waiting = false; draw = live = null; length = s.seconds || SECONDS[s.type];
  holder.replaceChildren(n); tint();
  stage.style.setProperty("--chrome", s.type==="photo" && !s.wide ? "#fff" : getComputedStyle(n).getPropertyValue("--ink"));
  draw = BUILD[s.type](n, s) || null;
  if (draw) draw(0);
  fillers.forEach((b,k) => b.style.transform = `scaleX(${k<index?1:0})`);
}
/* When the story fills the screen, colour the browser's own edges to match the slide. */
const themeTag = $('meta[name="theme-color"]');
function tint() {
  const full = playing && stage.clientWidth >= innerWidth - 1, slide = holder.firstElementChild;
  const c = full && slide ? getComputedStyle(slide).backgroundColor : "";
  document.body.style.background = c; themeTag.content = c || (playing ? "#3b0a20" : "#f5b5c3");
}
function step(dir) { // moving on by hand also un-pauses, as in stories
  stuck = false; sync();
  if (dir>0 && index===C.slides.length-1) return;
  go(index+dir);
}
function frame(now) {
  if (!playing) return;
  const dt = Math.min(.6,(now-last)/1000); last = now;
  if (live) live();
  if (!stopped()) {
    t += dt; if (waiting) t = Math.min(t, length-REPLY); if (draw) draw(t);
    fillers[index].style.transform = `scaleX(${Math.min(1,t/length)})`;
    if (t >= length && index < C.slides.length-1) go(index+1);
  }
  requestAnimationFrame(frame);
}
function startStory() {
  $("#letter-view").hidden = true; $("#story-view").hidden = false; document.body.classList.add("story");
  stuck = held = false; playing = true; last = performance.now(); go(0); sync(); requestAnimationFrame(frame);
}
function backToLetter() {
  playing = false; held = false; stage.classList.remove("holding"); $("#story-view").hidden = true; document.body.classList.remove("story"); $("#letter-view").hidden = false; sync(); tint();
}

let down = null, holdTimer;
stage.addEventListener("pointerdown", e => {
  if (e.target.closest("button") || e.button) return;
  down = { x:e.clientX, y:e.clientY, at:performance.now() }; held = true; sync();
  try { stage.setPointerCapture(e.pointerId); } catch {}
  holdTimer = setTimeout(() => stage.classList.add("holding"), 260);
});
const release = (e, cancelled) => {
  if (!down) return;
  const d = down, dx = e.clientX-d.x, dy = e.clientY-d.y, quick = performance.now()-d.at < 260;
  down = null; clearTimeout(holdTimer); held = false; stage.classList.remove("holding"); sync();
  if (cancelled) return;
  if (dy > 90 && dy > Math.abs(dx)*1.5) return backToLetter();
  if (Math.abs(dx) > 50) return step(dx<0 ? 1 : -1);
  if (quick) { const r = stage.getBoundingClientRect(); step(e.clientX-r.left < r.width*.32 ? -1 : 1); }
};
stage.addEventListener("pointerup", e => release(e));
stage.addEventListener("pointercancel", e => release(e,true));
stage.addEventListener("contextmenu", e => e.preventDefault());
$("#pause").onclick = () => { stuck = !stuck; sync(); };
$("#close").onclick = backToLetter;
$(".prev").onclick = () => step(-1); $(".next").onclick = () => step(1);
addEventListener("keydown", e => {
  if (!playing) return;
  if (e.key==="ArrowRight") step(1); else if (e.key==="ArrowLeft") step(-1); else if (e.key==="Escape") backToLetter();
  else if (e.key===" " && !e.target.closest("button")) { e.preventDefault(); if (!e.repeat) { stuck = !stuck; sync(); } }
});
document.addEventListener("visibilitychange", () => { last = performance.now(); sync(); });
let size = [innerWidth,innerHeight];
addEventListener("resize", () => { if (innerWidth!==size[0] || Math.abs(innerHeight-size[1])>120) { size=[innerWidth,innerHeight]; if (playing) go(index); } });

/* ── music box: Auld Lang Syne (traditional) ──────────────── */
const Music = (() => {
  const A = "60 1 65 1.5 65 .5 65 1 69 1 67 1.5 65 .5 67 1 69 1 65 1.5 65 .5 69 1 72 1 74 3 74 1 72 1.5 69 .5 69 1 65 1 67 1.5 65 .5 67 1 69 1 65 1.5 62 .5 62 1 60 1 65 3";
  const B = "74 1 72 1.5 69 .5 69 1 65 1 67 1.5 65 .5 67 1 74 1 72 1.5 69 .5 69 1 72 1 74 3 74 1 72 1.5 69 .5 69 1 65 1 67 1.5 65 .5 67 1 69 1 65 1.5 62 .5 62 1 60 1 65 4";
  const seq = (A+" "+B).split(" ").map(Number), BEAT = .74;
  let ctx, out, audio, at = 0, i = 0, muted = false, on = true;
  const note = (midi, when, vol) => { const f = 440*2**((midi-69)/12);
    [[1,1,2.2],[3,.18,.7],[6.2,.05,.25]].forEach(([k,v,len]) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f*k;
      g.gain.setValueAtTime(0,when); g.gain.linearRampToValueAtTime(v*vol,when+.006); g.gain.exponentialRampToValueAtTime(.0001,when+len); o.connect(g).connect(out); o.start(when); o.stop(when+len); }); };
  const plan = () => { while (at < ctx.currentTime+1.2) { const [m,b] = [seq[i],seq[i+1]]; note(m+12,at,.16); if (b>=1.5) note(m-7+(m%12===5?0:-5),at,.05); at += b*BEAT; i = (i+2)%seq.length; } };
  return {
    start() {
      if (C.music) { if (!audio) { audio = new Audio(C.music); audio.loop = true; audio.muted = muted; } audio.play().catch(()=>{}); return; }
      if (ctx) return;
      try { ctx = new (window.AudioContext||window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = .8; out.connect(ctx.destination); at = ctx.currentTime+1; plan(); setInterval(plan,400); } catch {}
    },
    run(v) { if (v===on) return; on = v; if (audio) v ? audio.play().catch(()=>{}) : audio.pause(); if (ctx) v ? ctx.resume() : ctx.suspend(); },
    toggle() { muted = !muted; if (audio) audio.muted = muted; if (out) out.gain.value = muted?0:.8; return muted; },
  };
})();
icon($("#mute"),"on","Mute music");
$("#mute").onclick = () => { const m = Music.toggle(); icon($("#mute"), m?"off":"on", m?"Unmute music":"Mute music"); };

/* ── snow, and the midnight burst ─────────────────────────── */
const sky = $("#snow"), sg = sky.getContext("2d"); let flakes = [], sparks = [];
function fitSky() { sky.width = innerWidth; sky.height = innerHeight; }
fitSky(); addEventListener("resize", fitSky);
for (let i=0;i<46;i++) flakes.push({ x:Math.random(), y:Math.random(), r:1.5+Math.random()*3, v:.02+Math.random()*.035, s:Math.random()*6 });
function burst() {
  if (calm) return; sky.style.zIndex = 9;
  for (let i=0;i<150;i++) { const a = Math.random()*6.28, v = 120+Math.random()*420; sparks.push({ x:innerWidth/2, y:innerHeight*.38, vx:Math.cos(a)*v, vy:Math.sin(a)*v-160, life:2.6+Math.random(), c:["#fadce1","#f191a9","#f4893b","#fff6f6"][i%4], s:6+Math.random()*9 }); }
}
let skyLast = 0;
function drawSky(now) {
  const dt = Math.min(.05,(now-skyLast)/1000); skyLast = now;
  sg.clearRect(0,0,sky.width,sky.height); sg.fillStyle = "#fff6f6";
  if (!playing) for (const f of flakes) { f.y += f.v*dt; if (f.y>1.02) { f.y=-.02; f.x=Math.random(); }
    sg.globalAlpha = .85; sg.beginPath(); sg.arc(f.x*sky.width+Math.sin(now/1900+f.s)*14, f.y*sky.height, f.r, 0, 7); sg.fill(); }
  sg.lineCap = "round"; sg.lineWidth = 4;
  sparks = sparks.filter(p => (p.life-=dt)>0);
  for (const p of sparks) { p.vx*=.985; p.vy=p.vy*.985+170*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; sg.globalAlpha=Math.min(1,p.life); sg.strokeStyle=p.c;
    sg.beginPath(); sg.moveTo(p.x-p.s/2,p.y-p.s/2); sg.lineTo(p.x,p.y+p.s/2); sg.lineTo(p.x+p.s/2,p.y-p.s/2); sg.stroke(); }
  sg.globalAlpha = 1; if (!sparks.length) sky.style.zIndex = "";
  if (!calm) requestAnimationFrame(drawSky);
}
requestAnimationFrame(drawSky);

/* ── envelope and letter ──────────────────────────────────── */
$("#for-line").textContent = "For " + C.her;
$("#who").textContent = "Our " + C.year;
document.title = "For " + C.her;
{ const cv = $(".flap-in canvas"), art = MOTIF.heart.split(" ");
  makeKnit(cv,44,22,10,YARN.powder,(c,r) => { const row = Math.floor(r/8), y = r%8-1, k = (c+(row%2?5:0)+2)%10; return art[5-y]?.[k]==="#" ? (row%2?2:1) : 0; })(1);
  cv.style.width = cv.style.height = "100%"; cv.style.transform = "scaleY(-1)"; }
const paragraphs = [].concat(C.letter).join("\n\n").trim().split(/\n\s*\n/).map(p => p.trim());
// the main handwriting font has no Kazakh letters, so use the one that does
if (/[әғқңөұүһі]/i.test(paragraphs.join("")+C.her+C.me)) $("#letter").style.fontFamily = "Caveat, cursive";
const letter = $("#letter"), open = el("button","cta","Open our "+C.year);
letter.append(el("p","hello",cap(C.her)+","), ...paragraphs.map(p => el("p","",p)), el("p","sign",C.me), open);
open.onclick = () => { Music.start(); startStory(); };

let opening = false;
$("#envelope").onclick = async () => {
  if (opening) return; opening = true; Music.start(); preload();
  const v = $("#envelope-view").classList;
  v.add("s1"); await wait(300); v.add("s2"); await wait(720); v.add("s3"); await wait(850); v.add("s4"); await wait(420);
  $("#letter-view").hidden = false; await wait(700); $("#envelope-view").hidden = true;
};
})();
