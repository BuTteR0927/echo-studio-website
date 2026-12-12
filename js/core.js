/* =====================================================================
   依可陪玩工作室 — 共用功能（所有主題共用）
   存檔、抽卡規則、頭像、下單文字、合成音效。主題頁只負責畫面與演出。
   ===================================================================== */
(function(E){
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- 下單文字 ---- */
const unit=v=>v.u==='首'?'首':v.u==='半小時'?'個半小時':'小時';
const orderText=(c,g)=>`【依可陪玩 下單】陪陪：${c.n}｜項目：${g}｜時段：（請填寫）｜數量：1`;
const buyText=(k,q)=>`【依可陪玩 下單】項目：${k}｜數量：${q} ${unit(E.SVC[k])}｜陪陪：（可不指定）｜時段：（請填寫）`;

/* ---- 佔位貓咪頭像（o 可換配色：dot 點點、ink 線條、blush 腮紅） ---- */
const avatar=(c,id,bare,o={})=>{const ink=o.ink||'#3a1027',dot=o.dot||'#e4448c',bl=o.blush||'#ff7fb6',ear=o.ear||'#ffc2dc';
return `<svg viewBox="0 0 200 200" aria-hidden="true">${bare?'':`<defs><pattern id="pd${id}" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1.5" fill="${dot}" opacity=".22"/></pattern></defs><rect width="200" height="200" fill="${c.hue}"/><rect width="200" height="200" fill="url(#pd${id})"/>`}<g transform="translate(100 118)"><path d="M-50-24-43-74-12-48ZM50-24 43-74 12-48Z" fill="#fff" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M-44-32-40-62-22-46ZM44-32 40-62 22-46Z" fill="${ear}"/><ellipse rx="58" ry="52" fill="#fff" stroke="${ink}" stroke-width="4"/><ellipse cx="-21" cy="-2" rx="6.5" ry="9" fill="${ink}"/><ellipse cx="21" cy="-2" rx="6.5" ry="9" fill="${ink}"/><circle cx="-19" cy="-6" r="2.4" fill="#fff"/><circle cx="23" cy="-6" r="2.4" fill="#fff"/><ellipse cx="-36" cy="14" rx="10" ry="5.5" fill="${bl}" opacity=".5"/><ellipse cx="36" cy="14" rx="10" ry="5.5" fill="${bl}" opacity=".5"/><path d="M-8 13q4 5 8 0q4 5 8 0" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>${c.g==='女'?`<g transform="translate(30 -50) rotate(18)"><path d="M0 0-18-10-18 10ZM0 0 18-10 18 10Z" fill="#c9b8f0" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><circle r="4.5" fill="#c9b8f0" stroke="${ink}" stroke-width="3"/></g>`:`<path d="M34-66l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#f2c66d" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`}</g></svg>`};

/* ---- 抽卡規則（SSR 6%、SR 34%、R 60%；十連保底 SR；30 抽內必出 SSR） ---- */
const G=store.get('xkGacha',null)||{star:3200,pity:0,total:0,dex:[],log:[]};
const gacha={COST:160,PITY:30,BEG:1600,G,
  save(){store.set('xkGacha',G)},
  roll(g4){
    G.pity++;G.total++;let r;const x=Math.random();
    if(G.pity>=30||x<.06)r=5;else if(x<.40||g4)r=4;else r=3;
    if(r===5)G.pity=0;
    if(r===3){const it=E.ITEMS[Math.floor(Math.random()*E.ITEMS.length)];return{r,item:it,n:it.n}}
    const pool=E.P.map((c,i)=>({c,i})).filter(o=>o.c.r===r);const o=pool[Math.floor(Math.random()*pool.length)];
    const isNew=!G.dex.includes(o.c.n);if(isNew)G.dex.push(o.c.n);
    return{r,i:o.i,c:o.c,n:o.c.n,isNew};
  },
  pull(n){
    if(G.star<this.COST*n)return null;
    G.star-=this.COST*n;const res=[];
    for(let k=0;k<n;k++)res.push(this.roll(n===10&&k===9&&!res.some(o=>o.r>=4)));
    const d=new Date(),ts=`${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
    res.slice().reverse().forEach(o=>G.log.unshift({r:o.r,n:o.n,t:ts}));G.log=G.log.slice(0,60);this.save();
    return res;
  },
  beg(){G.star+=this.BEG;this.save()},
  complete(){return E.P.every(c=>G.dex.includes(c.n))}
};

/* ---- 合成音效（不用音檔） ---- */
const au={ac:null,on:false,bgmOn:false,
  ensure(){if(!this.ac){try{this.ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(this.ac&&this.ac.state==='suspended')this.ac.resume().catch(()=>{})},
  tone(f,d=.12,type='sine',v=.12,when=0){const ac=this.ac;if(!this.on||!ac)return;const t=ac.currentTime+when,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)},
  noise(dur,f0,f1,v=.12,type='bandpass'){const ac=this.ac;if(!this.on||!ac)return;const t=ac.currentTime,b=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();fl.type=type;fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(f1,t+dur*.9);g.gain.value=v;s.buffer=b;s.connect(fl).connect(g).connect(ac.destination);s.start(t)},
  setSound(v){this.on=v;try{localStorage.setItem('xkSound',v?'1':'0')}catch(e){}if(v)this.ensure()},
  /* BGM：song(step,t,spb,note) 由主題提供，每個八分音符呼叫一次 */
  song:null,bpm:96,_t:null,_g:null,_n:0,_i:0,
  note:n=>440*Math.pow(2,(n-69)/12),
  play(f,t,d,type,v,dest){const ac=this.ac,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.012,d/4));g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(dest||this._g);o.start(t);o.stop(t+d+.05)},
  pad(f,t,d,v){const ac=this.ac,o=ac.createOscillator(),g=ac.createGain();o.type='sawtooth';o.frequency.value=f;o.detune.value=(Math.random()-.5)*14;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.4);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(this._pf);o.start(t);o.stop(t+d+.05)},
  _tick(){const spb=60/this.bpm/2;while(this._n<this.ac.currentTime+.25){this.song(this._i,this._n,spb,this.note);this._n+=spb;this._i++}},
  startBgm(vol=.09){const ac=this.ac;if(!ac||this._t||!this.song)return;this._g=ac.createGain();this._g.gain.value=0;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3200;this._g.connect(lp).connect(ac.destination);
    this._pf=ac.createBiquadFilter();this._pf.type='lowpass';this._pf.frequency.value=900;this._pf.connect(this._g);
    this._g.gain.linearRampToValueAtTime(vol,ac.currentTime+1.5);this._n=ac.currentTime+.1;this._i=0;this._t=setInterval(()=>this._tick(),40);this._tick()},
  stopBgm(){if(!this._t)return;clearInterval(this._t);this._t=null;const g=this._g,ac=this.ac;try{g.gain.cancelScheduledValues(ac.currentTime);g.gain.setValueAtTime(g.gain.value,ac.currentTime);g.gain.linearRampToValueAtTime(0,ac.currentTime+.4)}catch(e){}setTimeout(()=>{try{g.disconnect()}catch(e){}},600)},
  setBgm(v){this.bgmOn=v;try{localStorage.setItem('xkBgm',v?'1':'0')}catch(e){}if(v){this.ensure();this.startBgm()}else this.stopBgm()}
};
try{au.on=localStorage.getItem('xkSound')==='1'}catch(e){}
document.addEventListener('visibilitychange',()=>{if(!au.ac)return;if(document.hidden)au.ac.suspend().catch(()=>{});else au.ac.resume().catch(()=>{})});

/* ---- 複製 ---- */
const copy=(txt,ok,fail)=>{if(navigator.clipboard)navigator.clipboard.writeText(txt).then(ok,fail);else fail()};

Object.assign(E,{store,esc,RM,unit,orderText,buyText,avatar,gacha,au,copy});
})(window.ECHO);
