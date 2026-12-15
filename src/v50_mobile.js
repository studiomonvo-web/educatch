// ===== v50: LAYOUT STANDAR GAME MOBILE ANAK =====
// Dimuat paling akhir. Stage game 800x450 (landscape), jadi di HP portrait:
// tampilkan layar "Putar HP-mu!" penuh (bukan bar kecil yang kepotong),
// blokir sentuhan ke game di belakangnya, hormati safe-area (notch).
// Juga mengukur env(safe-area-inset-*) -> window.SAFE (px CSS) untuk dipakai
// v46_menu (geo/rects) & HUD v46.
(()=>{
 // 1) Buang notice rotate lama dari v27 (bar 64px di atas, teksnya kepotong).
 document.querySelectorAll('style').forEach(st=>{if(st.textContent.includes('mobile-rotate-notice'))st.remove()});
 const old=document.getElementById('mobile-rotate-notice');if(old)old.remove();

 // 2) Kunci zoom/pinch (layout game anak jangan digeser cubit) + viewport-fit.
 const vp=document.querySelector('meta[name="viewport"]');
 if(vp)vp.setAttribute('content','width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover');

 // 3) Probe safe-area -> window.SAFE {t,r,b,l} dalam px CSS.
 const probe=document.createElement('div');
 probe.style.cssText='position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top,0px);padding-right:env(safe-area-inset-right,0px);padding-bottom:env(safe-area-inset-bottom,0px);padding-left:env(safe-area-inset-left,0px)';
 document.body.appendChild(probe);
 const updSafe=()=>{const cs=getComputedStyle(probe);window.SAFE={t:parseFloat(cs.paddingTop)||0,r:parseFloat(cs.paddingRight)||0,b:parseFloat(cs.paddingBottom)||0,l:parseFloat(cs.paddingLeft)||0}};
 updSafe();
 addEventListener('resize',updSafe);
 addEventListener('orientationchange',()=>setTimeout(updSafe,300));

 // 4) Overlay rotate layar-penuh khusus portrait.
 const css=document.createElement('style');css.id='kid-rotate-style';
 css.textContent=
 '#kid-rotate{display:none;position:fixed;inset:0;z-index:10000;box-sizing:border-box;align-items:center;justify-content:center;padding:calc(24px + env(safe-area-inset-top,0px)) calc(20px + env(safe-area-inset-right,0px)) calc(24px + env(safe-area-inset-bottom,0px)) calc(20px + env(safe-area-inset-left,0px));background:linear-gradient(160deg,#7dd8f0 0%,#2fb5e8 55%,#1d7fd1 100%);font-family:"Trebuchet MS",system-ui,sans-serif;text-align:center}'
+'#kid-rotate.on{display:flex}'
+'#kid-rotate .kr-card{box-sizing:border-box;background:#fffdf4;border-radius:28px;padding:34px 28px 28px;max-width:420px;width:100%;box-shadow:0 14px 0 rgba(13,60,110,.22),0 24px 48px rgba(13,60,110,.35)}'
+'#kid-rotate .kr-phone{width:104px;height:104px;margin:0 auto 16px;animation:krRot 2.4s ease-in-out infinite}'
+'#kid-rotate .kr-phone svg{width:100%;height:100%;display:block}'
+'@keyframes krRot{0%,22%{transform:rotate(0deg)}58%,100%{transform:rotate(90deg)}}'
+'#kid-rotate h1{margin:0 0 10px;font-size:clamp(28px,8vw,40px);font-weight:800;line-height:1.15;color:#17365e}'
+'#kid-rotate p{margin:0;font-size:clamp(17px,4.6vw,21px);font-weight:700;line-height:1.4;color:#4a6a8a}'
+'#kid-rotate .kr-stars{margin-top:16px;font-size:clamp(20px,5vw,26px);letter-spacing:6px}';
 document.head.appendChild(css);
 const el=document.createElement('div');el.id='kid-rotate';
 el.setAttribute('role','dialog');el.setAttribute('aria-label','Putar HP ke mode mendatar');
 el.innerHTML='<div class="kr-card">'
 +'<div class="kr-phone"><svg viewBox="0 0 120 120" fill="none" aria-hidden="true"><rect x="36" y="16" width="46" height="86" rx="11" fill="#17365e"/><rect x="43" y="27" width="32" height="60" rx="5" fill="#8fe6ea"/><circle cx="59" cy="95" r="3.5" fill="#fff"/><path d="M90 32a36 36 0 0 1 9 28" stroke="#ff9a1f" stroke-width="6" stroke-linecap="round"/><path d="M100 47l-3 15-13-7z" fill="#ff9a1f"/></svg></div>'
 +'<h1>Putar HP-mu!</h1>'
 +'<p>Mainnya paling seru sambil mendatar<br>🐱 Dede Kucing menunggu kamu!</p>'
 +'<div class="kr-stars">⭐⭐⭐</div>'
 +'</div>';
 document.body.appendChild(el);
 const upd=()=>{el.classList.toggle('on', innerHeight>innerWidth*1.02)};
 upd();
 addEventListener('resize',upd);
 addEventListener('orientationchange',()=>setTimeout(upd,120));
 if(window.matchMedia){const mq=matchMedia('(orientation: portrait)');if(mq.addEventListener)mq.addEventListener('change',upd);else if(mq.addListener)mq.addListener(upd)}
})();
