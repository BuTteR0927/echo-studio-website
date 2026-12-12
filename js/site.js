/* =====================================================================
   依可陪玩工作室 — 網站主題設定（改這裡就能換風格）
   ---------------------------------------------------------------------
   theme：平常使用的「整套主題」（版面、動畫、特效、音樂全部不同）
     'main'     明亮奇幻：粉紅二遊風（index.html）
     'fantasy'  幻境：原神、鳴潮風（fantasy.html）

   palette：只換 MAIN 的配色、版面不變（節日用，之後再做）
     ''         不換

   schedule：指定日期自動切換（月-日，頭尾都算），過了自動換回上面的設定
     可以只寫 theme、只寫 palette，或兩個都寫

   預覽：網址後面加 #theme-fantasy 或 #theme-main，只影響你自己這一頁
   ===================================================================== */
window.SITE={
  theme:'main',
  palette:'',
  schedule:[
    // {from:'12-20', to:'12-26', palette:'xmas'},     // 例：聖誕節 MAIN 換聖誕配色
    // {from:'01-25', to:'02-05', theme:'fantasy'},    // 例：過年期間換成幻境
  ]
};

/* ---- 以下不用改 ---- */
(function(){
var S=window.SITE,d=new Date(),md=('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),t=S.theme,p=S.palette;
(S.schedule||[]).forEach(function(r){var a=r.from,b=r.to;if(a<=b?(md>=a&&md<=b):(md>=a||md<=b)){if(r.theme)t=r.theme;if(r.palette!=null)p=r.palette}});
var m=location.hash.match(/^#(?:theme|skin)-([a-z0-9]+)/);if(m)t=m[1];
var PAGES={main:'index.html',fantasy:'fantasy.html'};if(!PAGES[t])t='main';
var here=document.documentElement.getAttribute('data-page')||'main';
S.active=t;
if(here!==t){var u=location.pathname.replace(/[^\/]*$/,'')+PAGES[t]+location.search+location.hash;location.replace(u);return}
if(p)document.documentElement.setAttribute('data-palette',p);
})();
