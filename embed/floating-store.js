/* Floating Store embed · one script tag turns a Shopify store into the DESRT CLUB floating orbit store.
   <script src="https://webbuildmedia.github.io/desrtclub/embed/floating-store.js"
           data-brand="DESRT CLUB" data-logo="https://cdn.shopify.com/.../logo.png"
           data-bg="#dcdcdc" data-sphere="#8a8a8a" data-ink="#141414" data-button="#1c1c1c"
           data-accents="BYU:#c5cfe8:#1c3fd8, Utah:#e6c9c6:#d12b2b"
           data-instagram="desrtclub" data-ig="https://.../1.jpg|https://.../post1, https://.../2.jpg|https://.../post2"
           data-collection="all" data-knockout="true"></script>
   Every attribute is optional. Put it in theme.liquid before </body>, or in a Custom Liquid section on the home page.
   Advanced: set window.FloatingStore = { products:[...], popups:{faq:'<p>…</p>', returns:'…'} } before the tag. */
(function(){
'use strict';
if(/\/checkouts?\b|\/account\b|\/pages\/|\/blogs\/|\/policies\//.test(location.pathname))return;
const me=document.currentScript||[...document.scripts].pop();
const D=k=>me&&me.dataset[k];
const U=window.FloatingStore||{};
const CSS=":root{color-scheme:light;--bg:#dcdcdc;--sphere:#8a8a8a;--sphere-a:.42;--ink:#141414;--glass:rgba(255,255,255,.6);--line:rgba(20,20,20,.08);--dark:#1c1c1c;--shadow:rgba(0,0,0,.22);--font-ui:\"Inter Tight\",\"Helvetica Neue\",Helvetica,Arial,sans-serif;--font-mono:\"DM Mono\",ui-monospace,monospace;--font-logo:Syncopate,sans-serif}\n/* Floating Store theme: tokens above are overridden by the theme settings in sections/floating-store.liquid.\n   Accent (team) colours are generated per block: body[data-team=KEY]{--bg;--sphere;--sphere-a} */\n*{box-sizing:border-box;min-width:0}\nhtml,body{height:100%}\nbody{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 var(--font-ui);overflow-x:clip}\nbutton,input,select,textarea{font:inherit;color:inherit}\nbutton{cursor:pointer;border:0;background:none}\n:focus-visible{outline:2px solid var(--ink);outline-offset:3px}\n.caps{text-transform:uppercase;font-weight:700;letter-spacing:.06em;font-size:12.5px}\n.mono{font-family:var(--font-mono);text-transform:uppercase;letter-spacing:.14em;font-size:12px}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n.field{position:fixed;inset:0;z-index:0;pointer-events:none;background:var(--bg);transition:background-color .7s ease}\nbody[data-view=grid] .sphere,body[data-view=pv] .sphere{opacity:0}\n.field .sphere{position:absolute;left:50%;top:52%;width:min(96vw,900px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;\n background:var(--sphere);opacity:var(--sphere-a);filter:blur(34px);transition:background-color .7s ease,opacity .7s ease;\n -webkit-mask-image:radial-gradient(circle at 50% 48%,#000 0 34%,rgba(0,0,0,.75) 50%,rgba(0,0,0,.3) 63%,transparent 74%);mask-image:radial-gradient(circle at 50% 48%,#000 0 34%,rgba(0,0,0,.75) 50%,rgba(0,0,0,.3) 63%,transparent 74%)}\n.grain{position:fixed;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;mix-blend-mode:hard-light;opacity:.55}\n.top{position:fixed;top:0;left:0;right:0;z-index:30;display:flex;align-items:center;justify-content:space-between;padding:18px max(4vw,18px);pointer-events:none}\n.top>*{pointer-events:auto}\n.logo{display:flex;align-items:center;gap:12px;padding:4px 0;background:none;font-family:var(--font-logo);font-weight:700;font-size:clamp(11px,1.4vw,13px);letter-spacing:.32em;color:#fff;text-shadow:0 1px 0 var(--shadow),0 6px 18px var(--shadow)}\n.logo img{height:clamp(34px,4.4vw,48px);width:auto;filter:drop-shadow(0 4px 10px var(--shadow))}\n.btns{display:flex;gap:10px}\n.rb{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:rgba(255,250,241,.78);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 6px 18px var(--shadow);position:relative}\n.rb svg{width:18px;height:18px}\n.rb .n{position:absolute;top:-3px;right:-3px;min-width:18px;height:18px;border-radius:9px;background:var(--ink);color:#fff;font-size:10.5px;font-weight:700;display:grid;place-items:center;padding:0 4px}\n.rb .n:empty{display:none}\n.dock{position:fixed;left:max(4vw,18px);bottom:22px;z-index:30;display:flex;gap:10px}\n.rb[aria-pressed=true]{background:#fff}\n.note{position:fixed;right:max(4vw,18px);bottom:30px;z-index:30;font-family:var(--font-mono);font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(20,20,20,.55)}\n.orbit{position:fixed;inset:0;z-index:5;touch-action:none;cursor:grab;transition:opacity .28s ease;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}\n.orbit.drag{cursor:grabbing}\n.it{position:absolute;left:0;top:0;width:clamp(84px,10vw,128px);height:clamp(84px,10vw,128px);margin:calc(clamp(84px,10vw,128px)/-2) 0 0 calc(clamp(84px,10vw,128px)/-2);will-change:transform,filter,opacity;background:none;padding:0;transition:filter .35s linear,opacity .35s linear}\n.it img{width:100%;height:100%;object-fit:contain;pointer-events:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-user-drag:none;filter:drop-shadow(0 10px 14px var(--shadow))}\n.it .tag{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);white-space:nowrap;opacity:0;transition:opacity .2s;background:rgba(248,250,255,.9);padding:5px 10px;border-radius:20px}\n.it:hover .tag,.it:focus-visible .tag{opacity:1}\n.core{position:absolute;left:0;top:0;width:clamp(170px,22vw,280px);height:clamp(170px,22vw,280px);margin:calc(clamp(170px,22vw,280px)/-2) 0 0 calc(clamp(170px,22vw,280px)/-2);padding:0;background:none;will-change:transform;filter:drop-shadow(0 22px 30px var(--shadow)) drop-shadow(0 2px 0 rgba(255,255,255,.35))}\n.core img{width:100%;height:100%;object-fit:contain;pointer-events:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-user-drag:none}\n.hint{position:fixed;left:50%;bottom:30px;transform:translateX(-50%);z-index:6;color:rgba(20,20,20,.55);pointer-events:none}\n@media(max-width:600px){.core{width:168px;height:168px;margin:-84px 0 0 -84px}.it{width:70px;height:70px;margin:-35px 0 0 -35px}.note{display:none}.hint{bottom:auto;top:84px;white-space:nowrap;font-size:10.5px}.top{padding:14px 16px}.logo img{height:30px}.dock{left:16px;bottom:max(18px,env(safe-area-inset-bottom))}}\n.grid{position:relative;z-index:5;display:none;padding:110px max(4vw,18px) 120px;max-width:1240px;margin:0 auto}\n.grid.on{display:block}\n.ghead{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 28px}\n.chip{padding:10px 16px;border-radius:22px;background:rgba(248,250,255,.55);min-height:40px}\n.chip[aria-pressed=true]{background:#fff}\n.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px 22px}\n.card{text-align:center;background:none;padding:0;position:relative}\n.card .im{aspect-ratio:1;display:grid;place-items:center}\n.card img{width:88%;height:88%;object-fit:contain;transition:transform .25s;filter:drop-shadow(0 12px 16px var(--shadow))}\n.card:hover img{transform:translateY(-4px) scale(1.03)}\n.card .nm{margin-top:10px;line-height:1.25}\n.card .pr{font-weight:600;font-size:13.5px;color:rgba(20,23,28,.75);margin-top:3px}\n.so{position:absolute;top:-6px;left:50%;transform:translateX(-50%);background:var(--ink);color:#fff;padding:5px 10px;border-radius:14px;font-size:10.5px}\n.social{margin-top:90px}\n.shead{display:flex;justify-content:space-between;align-items:baseline;gap:14px;margin-bottom:16px}\n.shead a{color:inherit;text-decoration:none;font-size:clamp(22px,4vw,40px);letter-spacing:.02em}\n.shead a u{text-decoration:none;border-bottom:3px solid currentColor}\n.shead a:hover u{border-color:transparent}\n.shead .mono{color:rgba(20,20,20,.55)}\n.reel{position:relative;overflow:hidden;margin:0 calc(-1 * max(4vw,18px));mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}\n.track{display:flex;gap:14px;width:max-content;padding:0 7px;animation:reel 70s linear infinite;will-change:transform}\n.reel:hover .track{animation-play-state:paused}\n@keyframes reel{to{transform:translateX(-50%)}}\n.track a{display:block;flex:none;width:clamp(200px,22vw,290px);aspect-ratio:4/5;border-radius:22px;overflow:hidden;background:rgba(255,255,255,.35);box-shadow:0 14px 30px var(--shadow)}\n.track img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}\n.track a:hover img{transform:scale(1.04)}\n.slinks{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}\n.slinks .pill{width:auto;min-width:150px;gap:18px;text-decoration:none;color:inherit}\n@media(max-width:600px){.shead{flex-direction:column;align-items:flex-start;gap:4px}.shead a{font-size:26px}.track a{width:64vw}.social{margin-top:60px}}\n@media (prefers-reduced-motion:reduce){.track{animation:none}.reel{overflow-x:auto}}\n.foot{margin-top:80px;display:flex;flex-wrap:wrap;gap:18px 26px;padding-top:24px;border-top:1px solid var(--line)}\n.foot button,.foot a{min-height:44px;color:inherit;text-decoration:none;display:inline-flex;align-items:center}\n@media(max-width:900px){.cards{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media(max-width:600px){.cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 12px}.look{grid-template-columns:1fr}}\n.glass{background:var(--glass);backdrop-filter:blur(26px) saturate(1.3);-webkit-backdrop-filter:blur(26px) saturate(1.3);border:1px solid rgba(255,255,255,.7);box-shadow:0 20px 60px var(--shadow)}\n.menu{position:fixed;top:76px;right:max(4vw,18px);z-index:40;width:min(300px,calc(100vw - 36px));border-radius:22px;padding:14px 18px;display:none;max-height:calc(100vh - 100px);overflow:auto}\n.menu.on{display:block}\n.menu button{display:block;width:100%;text-align:left;min-height:38px;padding:8px 0}\n.menu .sub{padding-left:14px;font-family:var(--font-mono);font-weight:400;letter-spacing:.14em;font-size:11.5px}\n.menu hr{border:0;border-top:1px solid var(--line);margin:6px 0}\n.pv{position:fixed;inset:0;z-index:20;display:none;overflow:auto;padding:84px 18px 40px}\n.pv.on{display:block;animation:pvin .38s cubic-bezier(.2,.7,.2,1)}\n@keyframes pvin{from{opacity:0;transform:scale(.985)}to{opacity:1;transform:none}}\n.pv .stage{height:min(52vh,520px);display:grid;place-items:center;position:relative}\n.pv .stage img{max-width:min(78vw,520px);max-height:100%;object-fit:contain;animation:fl 5s ease-in-out infinite;filter:drop-shadow(0 26px 30px var(--shadow))}\n@keyframes fl{50%{transform:translateY(-10px)}}\n.thumbs{display:flex;justify-content:center;gap:8px;margin-top:6px;align-items:center}\n.thumbs .lbl{font-family:var(--font-mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(20,20,20,.6);margin:0 8px;min-width:46px;text-align:center}\n.pv .stage .arr{position:absolute;top:50%;transform:translateY(-50%);z-index:2}\n.pv .stage .arr.l{left:max(2vw,6px)}.pv .stage .arr.r{right:max(2vw,6px)}\n.pv .stage img.flip{animation:flip .32s ease}\n@keyframes flip{0%{opacity:0;transform:scale(.96)}100%{opacity:1;transform:none}}\n.thumbs button{width:52px;height:52px;border-radius:14px;background:rgba(255,250,241,.55);padding:4px}\n.thumbs button[aria-pressed=true]{background:#fff}\n.thumbs img{width:100%;height:100%;object-fit:contain}\n.pc{max-width:600px;margin:10px auto 0;border-radius:26px;padding:20px}\n.pc h1{margin:0;font-size:clamp(20px,3vw,24px);line-height:1.1;text-transform:uppercase;font-weight:700;letter-spacing:.01em}\n.row1{display:flex;justify-content:space-between;align-items:baseline;gap:14px}\n.row1 .pr{font-weight:700;white-space:nowrap}\n.pills{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}\n.pill{min-height:46px;border-radius:24px;background:rgba(255,255,255,.66);display:flex;align-items:center;justify-content:space-between;padding:0 18px;width:100%;text-align:left}\n.pill select{border:0;background:transparent;font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;text-align:right;cursor:pointer;min-height:44px}\n.sw{display:inline-block;width:18px;height:18px;border-radius:50%;margin-right:12px;vertical-align:-4px;box-shadow:0 0 0 1px rgba(0,0,0,.08) inset}\n.info{display:none;margin:14px 4px 0;color:rgba(26,21,18,.78);font-size:15.5px}\n.info.on{display:block}\n.info ul{margin:8px 0 0;padding-left:18px}\n.add{margin-top:12px;width:100%;min-height:50px;border-radius:26px;background:var(--dark);color:#fff}\n.add:hover{background:var(--ink)}\n.add[disabled]{opacity:.55;cursor:default}\n.pre{margin:10px 4px 0;font-size:13.5px;color:rgba(26,21,18,.62);text-align:center}\n.more{max-width:600px;margin:12px auto 0;border-radius:22px;padding:0 20px}\n.more>button{width:100%;min-height:52px;display:flex;justify-content:space-between;align-items:center}\n.mlist{display:none;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;padding-bottom:18px}\n.mlist.on{display:grid}\n.mlist button{padding:0;text-align:center;font-size:11px}\n.mlist img{width:100%;aspect-ratio:1;object-fit:contain}\n@media(max-width:600px){.pills{grid-template-columns:1fr}.mlist{grid-template-columns:repeat(3,minmax(0,1fr))}}\n.scrim{position:fixed;inset:0;z-index:50;background:rgba(20,23,28,.18);display:none}\n.scrim.on{display:block}\n.bag{position:fixed;top:12px;right:12px;bottom:12px;z-index:60;width:min(420px,calc(100vw - 24px));border-radius:26px;padding:22px;display:none;flex-direction:column}\n.bag.on{display:flex}\n.bh{display:flex;justify-content:space-between;align-items:center}\n.lines{flex:1;overflow:auto;margin:16px 0;display:flex;flex-direction:column;gap:12px}\n.ln{display:grid;grid-template-columns:72px 1fr auto;gap:12px;align-items:center;background:rgba(255,255,255,.5);border-radius:18px;padding:8px}\n.ln img{width:72px;height:72px;object-fit:contain}\n.ln .q{display:flex;align-items:center;gap:6px;margin-top:4px}\n.ln .q button{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.8)}\n.empty{margin:auto;text-align:center;color:rgba(26,21,18,.6)}\n.tot{display:flex;justify-content:space-between;font-weight:700;margin:4px 0}\n.small{font-size:13.5px;color:rgba(26,21,18,.62)}\n.modal{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:70;width:min(520px,calc(100vw - 24px));max-height:calc(100vh - 40px);overflow:auto;border-radius:26px;padding:24px;display:none}\n.modal.on{display:block}\n.modal h2{margin:0 0 6px;font-size:22px;line-height:1.15}\n.modal label{display:block;margin-top:14px;font-size:13.5px;font-weight:600}\n.modal input,.modal textarea{width:100%;margin-top:6px;border:0;border-radius:16px;background:rgba(255,255,255,.75);padding:12px 14px;font-size:16px}\n.modal textarea{min-height:110px;resize:vertical}\n.x{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.7);display:grid;place-items:center;font-size:20px;line-height:1}\n.faqg{margin-top:18px}\n.faqg h3{margin:0 0 8px}\n.faqg details{background:rgba(255,255,255,.55);border-radius:16px;padding:12px 16px;margin-bottom:8px}\n.faqg summary{cursor:pointer;font-weight:600}\n.faqg p{margin:8px 0 2px;color:rgba(26,21,18,.75)}\n.ok{display:none;margin-top:14px;padding:12px 16px;border-radius:16px;background:#fff}\n\n/* content pages (page, blog, article, search, 404, customers) */\n.fs-content{position:relative;z-index:5;max-width:720px;margin:0 auto;padding:110px max(4vw,18px) 120px}\n.fs-content .panel{border-radius:26px;padding:28px}\n.fs-content h1{margin:0 0 12px;font-size:clamp(24px,4vw,36px);line-height:1.1;text-transform:uppercase}\n.fs-content a{color:inherit}\n.fs-content input,.fs-content textarea{width:100%;margin-top:6px;border:0;border-radius:16px;background:rgba(255,255,255,.75);padding:12px 14px;font-size:16px}\n.fs-content label{display:block;margin-top:14px;font-size:13.5px;font-weight:600}\n.fs-content .add{max-width:320px}\n.logo span{display:inline-block}\n@media(max-width:600px){.logo span{display:none}}\n";
const DARKCSS="\n/* dark fields: data-mode=\"dark\" flips glass and buttons */\nbody.fs-dark{--glass:rgba(28,28,30,.62);--line:rgba(255,255,255,.1);--shadow:rgba(0,0,0,.45)}\nbody.fs-dark .rb{background:rgba(40,40,44,.78);color:#f2f2f2;box-shadow:0 1px 0 rgba(255,255,255,.12) inset,0 6px 18px var(--shadow)}\nbody.fs-dark .rb[aria-pressed=true]{background:#f2f2f2;color:#111}\nbody.fs-dark .rb .n{background:#f2f2f2;color:#111}\nbody.fs-dark .glass{border-color:rgba(255,255,255,.12)}\nbody.fs-dark .pill,body.fs-dark .chip,body.fs-dark .ln,body.fs-dark .thumbs button,body.fs-dark .ln .q button,body.fs-dark .x,body.fs-dark .modal input,body.fs-dark .modal textarea,body.fs-dark .faqg details,body.fs-dark .ok{background:rgba(255,255,255,.1);color:inherit}\nbody.fs-dark .chip[aria-pressed=true],body.fs-dark .thumbs button[aria-pressed=true]{background:rgba(255,255,255,.28)}\nbody.fs-dark .add{background:#f2f2f2;color:#111}body.fs-dark .add:hover{background:#fff}\nbody.fs-dark .it .tag{background:rgba(30,30,32,.9)}\nbody.fs-dark .hint,body.fs-dark .note,body.fs-dark .shead .mono,body.fs-dark .card .pr,body.fs-dark .small,body.fs-dark .pre,body.fs-dark .info,body.fs-dark .empty,body.fs-dark .faqg p,body.fs-dark .thumbs .lbl{color:rgba(255,255,255,.72)}\nbody.fs-dark .scrim{background:rgba(0,0,0,.4)}\nbody.fs-dark .track a{background:rgba(255,255,255,.08)}\nbody.fs-dark .foot .mono{color:rgba(255,255,255,.85)}\n";
const SHELL="<div class=\"field\" aria-hidden=\"true\"><div class=\"sphere\"></div></div>\n<canvas class=\"grain\" id=\"grain\" aria-hidden=\"true\"></canvas>\n<header class=\"top\">\n <button class=\"logo\" id=\"home\" aria-label=\"Home\">__LOGO__</button>\n <div class=\"btns\">\n  <button class=\"rb\" id=\"menuBtn\" aria-label=\"Menu\" aria-expanded=\"false\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path id=\"menuIco\" d=\"M12 5v14M5 12h14\"/></svg></button>\n  <button class=\"rb\" id=\"bagBtn\" aria-label=\"Bag\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h2.2l2.2 11h10.4l2-8H6.4\"/><circle cx=\"9\" cy=\"19.5\" r=\"1.3\"/><circle cx=\"17\" cy=\"19.5\" r=\"1.3\"/></svg><span class=\"n\" id=\"bagN\"></span></button>\n </div>\n</header>\n<nav class=\"dock\" aria-label=\"View\">\n <button class=\"rb\" id=\"vOrbit\" aria-label=\"Orbit view\" aria-pressed=\"true\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><ellipse cx=\"12\" cy=\"12\" rx=\"8.5\" ry=\"3.4\"/><path d=\"M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5s1.2-6.2 3.6-8.5z\"/></svg></button>\n <button class=\"rb\" id=\"vGrid\" aria-label=\"Grid view\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><circle cx=\"8.5\" cy=\"8.5\" r=\"1.7\"/><circle cx=\"15.5\" cy=\"8.5\" r=\"1.7\"/><circle cx=\"8.5\" cy=\"15.5\" r=\"1.7\"/><circle cx=\"15.5\" cy=\"15.5\" r=\"1.7\"/></svg></button>\n</nav>\n__NOTE__\n<main id=\"orbit\" class=\"orbit\" aria-label=\"Product orbit\"></main>\n<div class=\"hint mono\" id=\"hint\">Drag to spin \u00b7 scroll to zoom \u00b7 tap to shop</div>\n<section class=\"grid\" id=\"grid\" aria-label=\"All products\">\n <div class=\"ghead\" id=\"chips\"></div>\n <div class=\"cards\" id=\"cards\"></div>\n __SOCIAL__\n <div class=\"foot\">\n  <button class=\"mono\" data-open=\"faq\">FAQ</button>\n  <button class=\"mono\" data-open=\"join\">Join the list</button>\n  <button class=\"mono\" data-open=\"contact\">Contact</button>\n  <button class=\"mono\" data-open=\"returns\">Returns</button>\n  <span class=\"mono\" style=\"margin-left:auto;align-self:center;color:rgba(20,20,20,.5)\">\u00a9 __YEAR__ __BRAND__</span>\n </div>\n</section>\n<nav class=\"menu glass\" id=\"menu\" aria-label=\"Shop menu\"></nav>\n<section class=\"pv\" id=\"pv\" aria-label=\"Product\"></section>\n<div class=\"scrim\" id=\"scrim\"></div>\n<aside class=\"bag glass\" id=\"bag\" aria-label=\"Bag\">\n <div class=\"bh\"><span class=\"caps\">Bag</span><button class=\"x\" data-close aria-label=\"Close bag\">\u00d7</button></div>\n <div class=\"lines\" id=\"lines\"></div>\n <div id=\"bagFoot\">\n  <div class=\"tot\"><span>Subtotal</span><span id=\"sub\"></span></div>\n  <p class=\"small\" style=\"margin:2px 0 0\">__BAGNOTE__</p>\n  <a class=\"add caps\" id=\"checkout\" href=\"/checkout\" style=\"display:grid;place-items:center;text-decoration:none;margin-top:12px\">Checkout</a>\n </div>\n</aside>\n<div class=\"modal glass\" id=\"modal\" role=\"dialog\" aria-modal=\"true\"></div>\n<template id=\"m-join\"><h2>Join the list</h2><p class=\"small\">__JOIN__</p><form method=\"post\" action=\"/contact#contact_form\" accept-charset=\"UTF-8\"><input type=\"hidden\" name=\"form_type\" value=\"customer\"><input type=\"hidden\" name=\"utf8\" value=\"\u2713\"><input type=\"hidden\" name=\"contact[tags]\" value=\"newsletter\"><label>Email<input type=\"email\" name=\"contact[email]\" required autocomplete=\"email\"></label><button class=\"add caps\">Notify me</button></form></template>\n<template id=\"m-contact\"><h2>Contact</h2><p class=\"small\">__CONTACT__</p><form method=\"post\" action=\"/contact#contact_form\" accept-charset=\"UTF-8\"><input type=\"hidden\" name=\"form_type\" value=\"contact\"><input type=\"hidden\" name=\"utf8\" value=\"\u2713\"><label>Email<input type=\"email\" name=\"contact[email]\" required autocomplete=\"email\"></label><label>Order number (optional)<input name=\"contact[order]\"></label><label>Message<textarea name=\"contact[body]\" required></textarea></label><button class=\"add caps\">Submit</button></form></template>\n<template id=\"m-returns\"><h2>Returns</h2>__RETURNS__</template>\n<template id=\"m-faq\"><h2>FAQ</h2><div class=\"faqg\">__FAQ__</div></template>";
/* auto detect what the existing theme already has: logo, brand name, Instagram and other socials */
function detect(){
 const out={};
 const q=s=>document.querySelector(s);
 const cand=[...document.querySelectorAll('header img, .header img, [class*="header"] img, [class*="logo"] img, a[href="/"] img, [class*="Logo"] img, img[alt*="logo" i]')].filter(i=>i.src&&!/\.svg\?|sprite/.test(i.src)&&i.width!==1);
 const pick=cand.find(i=>/logo/i.test(i.className+' '+i.alt+' '+(i.parentElement&&i.parentElement.className)))||cand[0];
 if(pick)out.logo=pick.currentSrc||pick.src;
 if(!out.logo){const sv=q('header svg[class*="logo" i], [class*="logo" i] svg');if(sv){try{out.logo='data:image/svg+xml;utf8,'+encodeURIComponent(new XMLSerializer().serializeToString(sv))}catch(e){}}}
 const nm=q('meta[property="og:site_name"]');out.brand=(nm&&nm.content)||(window.Shopify&&Shopify.shop&&Shopify.shop.replace(/\.myshopify\.com$/,'').replace(/-/g,' '))||document.title.split(/[|·–-]/)[0].trim();
 const soc=h=>{const a=[...document.querySelectorAll('a[href*="'+h+'"]')][0];return a?a.href:''};
 out.instagram=soc('instagram.com');out.tiktok=soc('tiktok.com');out.x=soc('x.com')||soc('twitter.com');out.linkedin=soc('linkedin.com');
 out.favicon=(q('link[rel~="icon"]')||{}).href||'';
 return out;
}
const AUTO=detect();
const brand=D('brand')||U.brand||AUTO.brand||'Store';
const logo=D('logo')||U.logo||AUTO.logo||'';
const accents={};(D('accents')||'').split(',').map(s=>s.trim()).filter(Boolean).forEach((s,i)=>{const [label,bg,glow,tag]=s.split(':').map(x=>x.trim());accents['t'+i]={label,tag:tag||label,bg:bg||'#e6c9c6',glow:glow||'#d12b2b'}});
Object.assign(accents,U.accents||{});
const ig=(D('ig')||'').split(',').map(s=>s.trim()).filter(Boolean).map(s=>{const [src,url]=s.split('|');return {src:src.trim(),url:(url||'').trim()||('https://www.instagram.com/'+(D('instagram')||''))}}).concat(U.ig||[]);
const pop=Object.assign({join:'New drops, restocks and offers before they sell out. No spam.',contact:'Questions about sizing, an order or a collab.',returns:'<p>Email us with your order number before sending anything back.</p>',faq:'<details><summary>How do I pick a size?</summary><p>Everything is unisex and cut oversized. Size down for a closer fit.</p></details>',bagNote:'Shipping and taxes are calculated at checkout.',note:''},U.popups||{});
if(D('note'))pop.note=D('note');

if((D('demo')||'')==='true'||U.demo){const C={items:[],item_count:0,total_price:0,currency:'USD'};const real=window.fetch.bind(window);const byVid={};window.__fsDemoIndex=p=>p.forEach(pr=>pr.variants.forEach(v=>byVid[v.id]={pr,v}));
 window.fetch=(u,o)=>{const s=String(u);if(!/^\/cart(\.js|\/add\.js|\/change\.js)/.test(s))return real(u,o);
  if(s.includes('/add.js')){const it=JSON.parse(o.body).items[0];const k=byVid[it.id];const line=C.items.find(l=>l.id===it.id);if(line)line.quantity+=1;else C.items.push({id:it.id,product_title:k?k.pr.title:'Item',variant_title:k?k.v.title:'',quantity:1,price:k?k.v.price:0,image:k?k.pr.images[0]:''})}
  if(s.includes('/change.js')){const b=JSON.parse(o.body);const l=C.items[b.line-1];if(l){l.quantity=b.quantity;if(l.quantity<1)C.items.splice(b.line-1,1)}}
  C.items.forEach(l=>l.final_line_price=l.price*l.quantity);C.item_count=C.items.reduce((a,l)=>a+l.quantity,0);C.total_price=C.items.reduce((a,l)=>a+l.final_line_price,0);
  return Promise.resolve({json:()=>Promise.resolve(JSON.parse(JSON.stringify(C)))})}}
function mount(products){
 if(window.__fsDemoIndex)window.__fsDemoIndex(products);
 const st=document.createElement('style');st.textContent=CSS+DARKCSS+`\n:root{--bg:${D('bg')||'#dcdcdc'};--sphere:${D('sphere')||'#8a8a8a'};--ink:${D('ink')||'#141414'};--dark:${D('button')||'#1c1c1c'}${D('sphereOpacity')?`;--sphere-a:${D('sphereOpacity')}`:''}}\n`+Object.keys(accents).map(k=>`body[data-team=${k}]{--bg:${accents[k].bg};--sphere:${accents[k].glow};--sphere-a:.75}`).join('\n')+`\nbody>*:not(.fs-root){display:none!important}`;
 document.head.appendChild(st);
 const IGH=D('instagram')||(AUTO.instagram?(AUTO.instagram.match(/instagram\.com\/([^\/?#]+)/)||[])[1]:'');const TT=D('tiktok')||AUTO.tiktok,XX=D('x')||AUTO.x,LI=D('linkedin')||AUTO.linkedin;
 const social=(IGH||ig.length)?`<section class="social" aria-label="${brand} on Instagram"><div class="shead"><a class="caps" href="https://www.instagram.com/${IGH||''}" target="_blank" rel="noopener">Follow <u>@${IGH||brand}</u></a><span class="mono">${D('socialLabel')||'Worn by the club'}</span></div><div class="reel" id="reel"><div class="track" id="track"></div></div><div class="slinks">${IGH?`<a class="pill mono" href="https://www.instagram.com/${IGH}" target="_blank" rel="noopener"><span>Instagram</span><span>↗</span></a>`:''}${TT?`<a class="pill mono" href="${TT}" target="_blank" rel="noopener"><span>TikTok</span><span>↗</span></a>`:''}${XX?`<a class="pill mono" href="${XX}" target="_blank" rel="noopener"><span>X</span><span>↗</span></a>`:''}${LI?`<a class="pill mono" href="${LI}" target="_blank" rel="noopener"><span>LinkedIn</span><span>↗</span></a>`:''}</div></section>`:'';
 const root=document.createElement('div');root.className='fs-root';
 root.innerHTML=SHELL.replace('__LOGO__',logo?`<img src="${logo}" alt="${brand}">`:`<span>${brand.toUpperCase()}</span>`).replace('__NOTE__',pop.note?`<div class="note" id="note">${pop.note}</div>`:'').replace('__SOCIAL__',social).replace('__YEAR__',new Date().getFullYear()).replace('__BRAND__',brand).replace('__BAGNOTE__',pop.bagNote).replace('__JOIN__',pop.join).replace('__CONTACT__',pop.contact).replace('__RETURNS__',pop.returns).replace('__FAQ__',pop.faq);
 document.body.appendChild(root);
 if((D('demo')||'')==='true'||U.demo){const co=root.querySelector('#checkout');co.href='#';co.onclick=e=>{e.preventDefault();co.textContent='Demo store · checkout would open Shopify';setTimeout(()=>co.textContent='Checkout',2200)}}
 document.body.style.background='var(--bg)';
 if((D('mode')||U.mode)==='dark'){document.body.classList.add('fs-dark');if(!D('ink'))document.documentElement.style.setProperty('--ink','#f2f2f2');if(!D('button'))document.documentElement.style.setProperty('--dark','#f2f2f2')}
 if(!document.querySelector('link[href*="fonts.googleapis.com/css2?family=Syncopate"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Syncopate:wght@700&family=Inter+Tight:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap';document.head.appendChild(l)}
 const types=[...new Set(products.map(p=>p.type).filter(Boolean))];
 const m=location.pathname.match(/\/products\/([^\/?#]+)/);
 window.FS={brand,initialHandle:m?decodeURIComponent(m[1]):null,money:{format:(window.Shopify&&Shopify.money_format)||U.moneyFormat||'${{amount}}'},
  settings:{brand,logo,coreLogo:D('coreLogo')||logo,knockout:(D('knockout')||'true')!=='false',grainSpeed:+(D('grainSpeed')||115),grainTint:D('grainTint')||'',grainOpacity:D('grainOpacity')!=null?+D('grainOpacity'):null,shipNote:D('shipNote')||'',soldOutNote:'Join the list and we will email you when this restocks.',emptyBag:D('emptyBag')||''},
  teams:accents,cats:Object.keys(accents).concat(types),menu:[{label:'FAQ',go:'m:faq'},{label:'Returns',go:'m:returns'},{label:'Contact',go:'m:contact'},{label:'Join the list',go:'m:join'}],ig,products};
 core();
}
function fromShopify(j){return (j.products||[]).map(p=>{const opts=(p.options||[]).map(o=>o.name||o);const strip=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
 return {handle:p.handle,title:p.title,type:p.product_type||'',tags:Array.isArray(p.tags)?p.tags:String(p.tags||'').split(',').map(s=>s.trim()).filter(Boolean),
  price:Math.round(parseFloat(p.variants[0].price)*100),priceVaries:new Set(p.variants.map(v=>v.price)).size>1,available:p.variants.some(v=>v.available!==false),url:'/products/'+p.handle,
  description:strip(p.body_html).slice(0,400),descriptionHtml:p.body_html||'',options:opts,
  images:(p.images||[]).slice(0,6).map(i=>{const s=i.src||i;return /cdn\.shopify\.com/.test(s)?s+(s.includes('?')?'&':'?')+'width=760':s}),
  variants:p.variants.map(v=>({id:v.id,title:v.title,options:[v.option1,v.option2,v.option3].filter(x=>x!=null),available:v.available!==false,price:Math.round(parseFloat(v.price)*100)}))}})}
async function boot(){
 if(U.products){mount(U.products);return}
 const coll=D('collection')||'all';const url=D('products')||(coll==='all'?'/products.json?limit=250':'/collections/'+coll+'/products.json?limit=250');
 try{const r=await fetch(url,{headers:{Accept:'application/json'}});const j=await r.json();mount(fromShopify(j))}catch(e){console.error('Floating Store: could not load products',e)}
}
function core(){
/* Floating Store theme script. Reads window.FS (set by sections/floating-store.liquid):
   FS = { products:[...], teams:{key:{tag,label}}, cats:[...], menu:[...], money:{format}, settings:{...}, ig:[...], initialHandle, forms:{join,contact} } */
(function(){
'use strict';
const FS=window.FS||{};const S=FS.settings||{};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=c=>{const f=(FS.money&&FS.money.format)||'${{amount}}';const a=(c/100).toFixed(2);return f.replace(/\{\{\s*amount[^}]*\}\}/,a).replace(/<[^>]+>/g,'')};
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- products ---------- */
const P=(FS.products||[]).map(p=>{
 const sizeOpt=(p.options||[]).findIndex(o=>/size|amount/i.test(o));
 const colorOpt=(p.options||[]).findIndex(o=>/colou?r/i.test(o));
 const sizes=sizeOpt>-1?[...new Set(p.variants.map(v=>v.options[sizeOpt]))]:null;
 const colorName=colorOpt>-1?p.variants[0].options[colorOpt]:(p.tags.find(t=>/^colou?r:/i.test(t))||'').replace(/^colou?r:/i,'');
 const sw=(p.tags.find(t=>/^swatch:/i.test(t))||'').replace(/^swatch:/i,'')||guessSwatch(colorName);
 const team=Object.keys(FS.teams||{}).find(k=>{const t=FS.teams[k];return p.tags.some(x=>x.toLowerCase()===String(t.tag).toLowerCase())||(t.tag&&p.type&&p.type.toLowerCase()===t.tag.toLowerCase())});
 return Object.assign({},p,{sizes,sizeOpt,col:[colorName||'',sw],team,so:!p.available});
});
function guessSwatch(n){n=(n||'').toLowerCase();const m={black:'#141416',white:'#f3f2ef',navy:'#1c2740',blue:'#5b6f8c',red:'#c9473a',grey:'#c9c6c0',gray:'#c9c6c0',green:'#6c7f5a',cream:'#efe6d6',oat:'#e6dccb',brown:'#6b4f3a',pink:'#e7a6b8',purple:'#6f63a8',orange:'#e0783f',yellow:'#e9c35a',tan:'#cdb48e'};for(const k in m)if(n.includes(k))return m[k];return '#9a9a9a'}
const byId=h=>P.find(p=>p.handle===h);
const img=(p,i=0)=>p.images[i]||p.images[0]||'';
const CATS=['All'].concat(FS.cats||[]);
const inCat=(p,c)=>c==='All'||p.type===c||(FS.teams[c]&&p.team===c)||p.tags.includes(c);

/* ---------- optional white knockout for non transparent product photos ---------- */
const KO=new Map();
function knockout(src,el){
 if(!S.knockout||!src)return;
 if(KO.has(src)){const u=KO.get(src);if(u)el.src=u;return}
 KO.set(src,null);
 const im=new Image();im.crossOrigin='anonymous';
 im.onload=()=>{try{
  const W=im.naturalWidth,H=im.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0);
  const d=x.getImageData(0,0,W,H),p=d.data,seen=new Uint8Array(W*H),st=[];const th=250;
  const bg=i=>{const xx=i%W,yy=(i/W)|0;if(xx<3||yy<3||xx>=W-3||yy>=H-3)return true;return p[i*4]>=th&&p[i*4+1]>=th&&p[i*4+2]>=th};
  for(let i=0;i<W;i++){st.push(i,(H-1)*W+i)}for(let j=0;j<H;j++){st.push(j*W,j*W+W-1)}
  while(st.length){const i=st.pop();if(seen[i]||!bg(i))continue;seen[i]=1;const xx=i%W,yy=(i/W)|0;if(xx>0)st.push(i-1);if(xx<W-1)st.push(i+1);if(yy>0)st.push(i-W);if(yy<H-1)st.push(i+W)}
  let minx=W,miny=H,maxx=0,maxy=0;
  for(let i=0;i<W*H;i++){if(seen[i])p[i*4+3]=0;else{const xx=i%W,yy=(i/W)|0;if(xx<minx)minx=xx;if(xx>maxx)maxx=xx;if(yy<miny)miny=yy;if(yy>maxy)maxy=yy}}
  for(let i=0;i<W*H;i++){if(seen[i])continue;const xx=i%W,yy=(i/W)|0;if((xx>0&&seen[i-1])||(xx<W-1&&seen[i+1])||(yy>0&&seen[i-W])||(yy<H-1&&seen[i+W]))p[i*4+3]=150}
  x.putImageData(d,0,0);
  const bw=maxx-minx+1,bh=maxy-miny+1,side=Math.round(Math.max(bw,bh)*1.08),o=document.createElement('canvas'),size=760;o.width=o.height=size;const ox=o.getContext('2d'),s=size/side;
  ox.drawImage(c,minx,miny,bw,bh,(size-bw*s)/2,(size-bh*s)/2,bw*s,bh*s);
  o.toBlob(b=>{const u=URL.createObjectURL(b);KO.set(src,u);document.querySelectorAll('img[data-ko="'+CSS.escape(src)+'"]').forEach(e=>{e.src=u})},'image/webp',.86);
 }catch(e){}};
 im.src=src;
}
function koAll(root){if(!S.knockout)return;(root||document).querySelectorAll('img[data-ko]').forEach(e=>knockout(e.dataset.ko,e))}
const imgTag=(src,alt,extra)=>`<img src="${esc(src)}" data-ko="${esc(src)}" alt="${esc(alt||'')}" ${extra||''}>`;

/* ---------- grain ---------- */
(function(){
 const cv=$('#grain');if(!cv)return;const cx=cv.getContext('2d',{alpha:true});
 const T=256,tiles=[],dpr=Math.min(2,devicePixelRatio||1);
 for(let k=0;k<8;k++){const c=document.createElement('canvas');c.width=c.height=T;const g=c.getContext('2d'),im=g.createImageData(T,T),d=im.data;
  const tint=(S.grainTint||'').match(/^#?([0-9a-f]{6})$/i);const tr=tint?parseInt(tint[1].slice(0,2),16):128,tg=tint?parseInt(tint[1].slice(2,4),16):128,tb=tint?parseInt(tint[1].slice(4,6),16):128;
  for(let i=0;i<d.length;i+=4){const n=(Math.random()*2-1)*(Math.random()<.06?100:52);d[i]=tr+n;d[i+1]=tg+n;d[i+2]=tb+n;d[i+3]=255}
  g.putImageData(im,0,0);tiles.push(cx.createPattern(c,'repeat'))}
 if(S.grainOpacity!=null)cv.style.opacity=S.grainOpacity;
 let last=0;function size(){cv.width=Math.ceil(innerWidth*dpr);cv.height=Math.ceil(innerHeight*dpr)}size();addEventListener('resize',size);
 const every=+S.grainSpeed||115;
 function tick(t){if(t-last>every){last=t;const p=tiles[(Math.random()*tiles.length)|0];cx.save();cx.globalAlpha=.62;cx.translate((Math.random()*T)|0,(Math.random()*T)|0);cx.fillStyle=p;cx.fillRect(-T,-T,cv.width+T,cv.height+T);cx.restore();cx.fillStyle='rgba(128,128,128,'+(Math.random()*.03).toFixed(3)+')';cx.fillRect(0,0,cv.width,cv.height)}if(!reduce)requestAnimationFrame(tick)}
 requestAnimationFrame(tick);
})();

/* ---------- orbit ---------- */
const orbit=$('#orbit');if(!orbit)return;
const pts=[],N=P.length;
for(let i=0;i<N;i++){const y=1-(i+.5)/N*2,r=Math.sqrt(1-y*y),t=i*2.399963;pts.push({p:P[i],x:Math.cos(t)*r,y:y*.9,z:Math.sin(t)*r})}
orbit.innerHTML=pts.map((q,i)=>`<button class="it" data-id="${esc(q.p.handle)}" data-i="${i}" aria-label="${esc(q.p.title)}">${imgTag(img(q.p),'')}<span class="tag caps">${esc(q.p.title)}</span></button>`).join('');
orbit.insertAdjacentHTML('beforeend',`<button class="core" id="core" aria-label="Shop all"><img src="${esc(S.coreLogo||S.logo||'')}" alt="${esc(S.brand||'')}"></button>`);
koAll(orbit);
const core=$('#core'),sphere=$('.sphere');
const els=[...orbit.querySelectorAll('.it')];
let rot=0,tilt=-.12,vel=.0016,drag=null,moved=0,mx=0,my=0,zoom=1,zt=1,pinch=null,hover=null,hmx=0,hmy=0;const ptrs=new Map();
if(reduce)vel=0;
function frame(){
 if(!drag){if(hover){vel=0}else{vel+=((reduce?0:.0016)-vel)*.02;rot+=vel}}
 zoom+=(zt-zoom)*.09;
 if(hover){mx=hmx;my=hmy}
 const W=innerWidth,H=innerHeight,ph=W<700,cx=W/2+mx*20,cy=H*(ph?.5:.52)+my*14,rx=(ph?W*.5:W*.47)*zoom,ry=(ph?H*.45:H*.46)*zoom;
 if(sphere)sphere.style.transform=`translate(-50%,-50%) scale(${(.85+zoom*.15).toFixed(3)})`;
 const ct=Math.cos(tilt),st=Math.sin(tilt),cr=Math.cos(rot),sr=Math.sin(rot);
 pts.forEach((q,i)=>{
  const x=q.x*cr+q.z*sr,z0=-q.x*sr+q.z*cr,y=q.y*ct-z0*st,z=q.y*st+z0*ct;
  const s=2.2/(2.2-z*1.1),bl=Math.min(9,Math.max(0,(.12-z)*7.5)),e=els[i];
  e.style.transform=`translate(${cx+x*rx*s}px,${cy+y*ry*s}px) scale(${(s*.6*zoom).toFixed(3)})`;
  e.style.filter=`blur(${bl.toFixed(2)}px)`;e.style.zIndex=Math.round((z+2)*100);e.style.opacity=(1-Math.max(0,-z-.4)*.45).toFixed(3);
 });
 const tt=performance.now()/1000;
 core.style.transform=`translate(${cx}px,${cy+(reduce?0:Math.sin(tt*1.1)*6)}px) rotate(${reduce?0:Math.sin(tt*.7)*4}deg) scale(${Math.min(zoom,1.35).toFixed(3)})`;core.style.zIndex=1000;
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

function setHover(t){if(t&&!hover){hmx=mx;hmy=my}hover=t;const p=t?byId(t.dataset.id):null;if(p&&p.team)document.body.dataset.team=p.team;else delete document.body.dataset.team}
let holdT=null;function armHold(x,y){clearTimeout(holdT);holdT=setTimeout(()=>{if(!drag)return;const t=document.elementsFromPoint(x,y).find(n=>n.classList&&n.classList.contains('it'));if(t)setHover(t)},160)}
addEventListener('wheel',e=>{if(view!=='orbit'||pv.classList.contains('on')||$('#scrim').classList.contains('on'))return;e.preventDefault();zt=Math.max(.55,Math.min(1.9,zt*(1-e.deltaY*.0012)))},{passive:false});
const pd=()=>{const a=[...ptrs.values()];return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)};
orbit.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});orbit.setPointerCapture(e.pointerId);
 if(ptrs.size===2){pinch={d:pd(),z:zt};drag=null;return}
 drag={x:e.clientX,y:e.clientY,r:rot,t:tilt,lx:e.clientX,t0:performance.now()};moved=0;orbit.classList.add('drag');
 const it=e.target.closest('.it');if(it)setHover(it);else if(e.pointerType==='touch'){vel=0;armHold(e.clientX,e.clientY)}});
orbit.addEventListener('pointermove',e=>{
 if(!hover){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}
 if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pinch&&ptrs.size===2){zt=Math.max(.55,Math.min(1.9,pinch.z*pd()/pinch.d));moved=99;return}
 if(!drag)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved=Math.max(moved,Math.abs(dx)+Math.abs(dy));if(e.pointerType==='touch'&&!hover)armHold(e.clientX,e.clientY);
 rot=drag.r+dx*.006;tilt=Math.max(-.7,Math.min(.7,drag.t+dy*.004));vel=(e.clientX-drag.lx)*.006;drag.lx=e.clientX;
});
const endDrag=e=>{
 ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;clearTimeout(holdT);
 if(e.pointerType==='touch'&&hover)setHover(null);
 if(!drag)return;orbit.classList.remove('drag');
 const quick=e.pointerType!=='touch'||performance.now()-drag.t0<450;
 if(moved<6&&quick){const hit=document.elementsFromPoint(e.clientX,e.clientY),t=hit.find(n=>n.classList&&n.classList.contains('it'));
  if(t){const id=t.dataset.id;setHover(t);zt=Math.min(1.9,zoom*1.18);orbit.style.opacity=0;setTimeout(()=>{setHover(null);go(id);zoom=zt=1},reduce?0:240)}
  else if(hit.includes(core)){cat='All';location.hash='shop'}}
 drag=null;
};
orbit.addEventListener('pointerup',endDrag);orbit.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);pinch=null;drag=null;clearTimeout(holdT);if(hover)setHover(null);orbit.classList.remove('drag')});
orbit.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const t=e.target.closest('.it');if(t&&t!==hover)setHover(t)});
orbit.addEventListener('pointerout',e=>{if(e.pointerType==='touch')return;const t=e.target.closest('.it');if(t&&t===hover&&!(e.relatedTarget&&t.contains(e.relatedTarget)))setHover(null)});
orbit.addEventListener('focusin',e=>{const t=e.target.closest('.it');if(t&&t.matches(':focus-visible'))setHover(t)});
orbit.addEventListener('focusout',e=>{if(e.target.matches&&e.target.matches(':focus-visible'))setHover(null)});
orbit.addEventListener('contextmenu',e=>e.preventDefault());
orbit.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.id){e.preventDefault();go(e.target.dataset.id)}});

/* ---------- grid ---------- */
let cat='All';
function renderGrid(){
 $('#chips').innerHTML=CATS.map(c=>`<button class="chip caps" data-cat="${esc(c)}" aria-pressed="${c===cat}">${esc((FS.teams[c]&&FS.teams[c].label)||c)}</button>`).join('');
 $('#cards').innerHTML=P.filter(p=>inCat(p,cat)).map(p=>`<button class="card" data-id="${esc(p.handle)}">${p.so?'<span class="so caps">Sold out</span>':''}<div class="im">${imgTag(img(p),p.title,'loading="lazy"')}</div><div class="nm caps">${esc(p.title)}</div><div class="pr">${p.priceVaries?'From '+money(p.price):money(p.price)}</div></button>`).join('');
 koAll($('#cards'));
}
let view='orbit';
function setView(v){view=v;document.body.dataset.view=v;if(v!=='orbit')setHover(null);
 $('#vOrbit').setAttribute('aria-pressed',v==='orbit');$('#vGrid').setAttribute('aria-pressed',v==='grid');
 orbit.style.display=v==='orbit'?'':'none';$('#hint').style.display=v==='orbit'?'':'none';$('#grid').classList.toggle('on',v==='grid');if(v==='grid')renderGrid();window.scrollTo(0,0)}

/* ---------- product ---------- */
const pv=$('#pv');
function showProduct(p){
 const rel=P.filter(x=>x.handle!==p.handle&&x.team===p.team&&x.type===p.type).concat(P.filter(x=>x.handle!==p.handle&&x.team===p.team)).concat(P.filter(x=>x.handle!==p.handle)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,4);
 const imgs=p.images.slice(0,6);
 const arrows=imgs.length>1?`<button class="rb arr l" id="prevImg" aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><button class="rb arr r" id="nextImg" aria-label="Next photo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>`:'';
 const variantFor=size=>p.variants.find(v=>p.sizeOpt<0||v.options[p.sizeOpt]===size);
 pv.innerHTML=`<div class="stage" id="stage">${arrows}${imgTag(imgs[0],p.title,'id="stageImg"')}</div>
 ${imgs.length>1?`<div class="thumbs" id="thumbs">${imgs.map((m,i)=>`<button data-i="${i}" aria-pressed="${i===0}" aria-label="Photo ${i+1}">${imgTag(m,'')}</button>`).join('')}</div>`:''}
 <div class="pc glass">
  <div class="row1"><h1>${esc(p.title)}</h1><span class="pr" id="price">${money(p.price)}</span></div>
  <div class="pills">
   <button class="pill mono" id="infoBtn" aria-expanded="false"><span>Info</span><span>+</span></button>
   ${p.sizes?`<label class="pill mono"><span>${esc(p.options[p.sizeOpt])}</span><select id="size" aria-label="${esc(p.options[p.sizeOpt])}"><option value="">Choose</option>${p.sizes.map(s=>{const v=variantFor(s);return `<option value="${esc(s)}" ${v&&!v.available?'disabled':''}>${esc(s)}${v&&!v.available?' · sold out':''}</option>`}).join('')}</select></label>`:`<div class="pill mono"><span>Size</span><span>One size</span></div>`}
  </div>
  <div class="info" id="info">${p.descriptionHtml||'<p style="margin:0">'+esc(p.description)+'</p>'}</div>
  ${p.col[0]?`<div class="pill mono" style="margin-top:10px"><span><span class="sw" style="background:${esc(p.col[1])}"></span>${esc(p.col[0])}</span><span>${esc((FS.teams[p.team]&&FS.teams[p.team].label)||p.type||'')}</span></div>`:''}
  ${p.so?`<button class="add caps" id="addBtn" data-open="join">Sold out · Notify me</button><p class="pre">${esc(S.soldOutNote||'Join the list and we will email you when this restocks.')}</p>`:`<button class="add caps" id="addBtn">Add to bag</button><p class="pre">${esc(S.shipNote||'')}</p>`}
 </div>
 <div class="more glass"><button class="caps" id="moreBtn" aria-expanded="false"><span>More like this</span><span>+</span></button>
  <div class="mlist" id="mlist">${rel.map(r=>`<button data-id="${esc(r.handle)}">${imgTag(img(r),'')}<div class="caps" style="font-size:10.5px">${esc(r.title)}</div></button>`).join('')}</div></div>`;
 koAll(pv);
 pv.classList.add('on');pv.scrollTop=0;document.body.dataset.view='pv';delete document.body.dataset.team;
 orbit.style.display='none';$('#hint').style.display='none';$('#grid').classList.remove('on');$('#vOrbit').parentElement.style.display='none';
 $('#menuIco').setAttribute('d','M6 6l12 12M18 6L6 18');$('#menuBtn').setAttribute('aria-label','Close product');
 document.title=p.title+' · '+(S.brand||'');
 $('#infoBtn').onclick=e=>{const o=$('#info').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',o);e.currentTarget.lastElementChild.textContent=o?'−':'+'};
 $('#moreBtn').onclick=e=>{const o=$('#mlist').classList.toggle('on');e.currentTarget.setAttribute('aria-expanded',o);e.currentTarget.lastElementChild.textContent=o?'−':'+'};
 $('#mlist').onclick=e=>{const b=e.target.closest('[data-id]');if(b)go(b.dataset.id)};
 const th=$('#thumbs');let cur=0;
 const show=i=>{cur=(i+imgs.length)%imgs.length;const im=$('#stageImg');im.classList.remove('flip');void im.offsetWidth;im.src=KO.get(imgs[cur])||imgs[cur];im.dataset.ko=imgs[cur];im.classList.add('flip');if(th)th.querySelectorAll('button').forEach((x,k)=>x.setAttribute('aria-pressed',k===cur))};
 if(th){th.onclick=e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i)};$('#prevImg').onclick=()=>show(cur-1);$('#nextImg').onclick=()=>show(cur+1);
  let sx=null;const st=$('#stage');st.addEventListener('pointerdown',e=>{sx=e.clientX});st.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)show(e.clientX<sx?cur+1:cur-1);sx=null});
  pv.onkeydown=e=>{if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)}}else pv.onkeydown=null;
 const sel=$('#size');if(sel)sel.onchange=()=>{const v=variantFor(sel.value);if(v)$('#price').textContent=money(v.price)};
 if(!p.so)$('#addBtn').onclick=async()=>{
  if(sel&&!sel.value){sel.focus();sel.parentElement.style.boxShadow='0 0 0 2px var(--ink) inset';return}
  const v=variantFor(sel?sel.value:null)||p.variants[0];
  const b=$('#addBtn');b.disabled=true;b.textContent='Adding…';
  try{await fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({items:[{id:v.id,quantity:1}]})});await openBag()}catch(e){alert('Could not add to bag. Please try again.')}
  b.disabled=false;b.textContent='Add to bag';
 };
}
function closeProduct(){pv.classList.remove('on');pv.innerHTML='';$('#vOrbit').parentElement.style.display='';$('#menuIco').setAttribute('d','M12 5v14M5 12h14');$('#menuBtn').setAttribute('aria-label','Menu');document.title=S.brand||document.title;zoom=zt=1;delete document.body.dataset.team;setView(view);requestAnimationFrame(()=>{orbit.style.opacity=1})}

/* ---------- routing ---------- */
function go(id){location.hash=id}
function route(){const h=decodeURIComponent(location.hash.slice(1)),p=byId(h);closeAll();if(p){showProduct(p);return}if(pv.classList.contains('on'))closeProduct();setView(h==='shop'?'grid':(h===''?'orbit':view))}
addEventListener('hashchange',route);

/* ---------- menu ---------- */
const MENU=[['Shop all','shop']].concat(CATS.slice(1).map(c=>[(FS.teams[c]&&FS.teams[c].label)||c,'cat:'+c,FS.teams[c]?0:1])).concat([['hr']],(FS.menu||[]).map(m=>[m.label,m.go]),[['Bag','bag']]);
$('#menu').innerHTML=MENU.map(m=>m[0]==='hr'?'<hr>':`<button class="${m[2]?'sub':'caps'}" data-go="${esc(m[1])}">${esc(m[0])}</button>`).join('');
$('#menu').onclick=e=>{const b=e.target.closest('[data-go]');if(!b)return;const g=b.dataset.go;closeAll();
 if(g.startsWith('cat:')){cat=g.slice(4);view='grid';if(location.hash==='#shop')route();else location.hash='shop';renderGrid()}
 else if(g.startsWith('m:'))openModal(g.slice(2));else if(g.startsWith('url:'))location.href=g.slice(4);else if(g==='bag')openBag();
 else if(g==='shop'){cat='All';if(location.hash==='#shop')route();else location.hash='shop'}else go(g)};
$('#menuBtn').onclick=()=>{if(pv.classList.contains('on')){location.hash=view==='grid'?'shop':'';return}const o=!$('#menu').classList.contains('on');closeAll();if(o){$('#menu').classList.add('on');$('#menuIco').setAttribute('d','M5 12h14');$('#menuBtn').setAttribute('aria-expanded','true')}};

/* ---------- bag (Shopify cart) ---------- */
let cart={items:[],item_count:0,total_price:0};
async function loadCart(){try{cart=await (await fetch('/cart.js',{headers:{'Accept':'application/json'}})).json()}catch(e){}renderBag()}
function renderBag(){
 $('#bagN').textContent=cart.item_count||'';
 $('#lines').innerHTML=cart.items.length?cart.items.map((l,i)=>`<div class="ln"><img src="${esc(l.featured_image&&l.featured_image.url||l.image||'')}" alt=""><div><div class="caps" style="font-size:11.5px">${esc(l.product_title)}</div><div class="small">${esc(l.variant_title&&l.variant_title!=='Default Title'?l.variant_title:'')}</div><div class="q"><button data-q="${i+1}" data-d="${l.quantity-1}" aria-label="Fewer">−</button><span>${l.quantity}</span><button data-q="${i+1}" data-d="${l.quantity+1}" aria-label="More">+</button></div></div><strong>${money(l.final_line_price)}</strong></div>`).join(''):`<div class="empty"><p class="caps">Your bag is empty</p><p class="small">${esc(S.emptyBag||'')}</p></div>`;
 $('#bagFoot').style.display=cart.items.length?'':'none';$('#sub').textContent=money(cart.total_price)+' '+(cart.currency||'');
}
$('#lines').onclick=async e=>{const b=e.target.closest('[data-q]');if(!b)return;try{cart=await (await fetch('/cart/change.js',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({line:+b.dataset.q,quantity:+b.dataset.d})})).json()}catch(e){}renderBag()};
async function openBag(){closeAll();await loadCart();$('#bag').classList.add('on');$('#scrim').classList.add('on')}
$('#bagBtn').onclick=openBag;

/* ---------- popups ---------- */
function openModal(k){closeAll();const tpl=document.getElementById('m-'+k);if(!tpl)return;const m=$('#modal');
 m.innerHTML=`<div style="display:flex;justify-content:flex-end;margin:-6px -6px 0 0"><button class="x" data-close aria-label="Close">×</button></div>`+tpl.innerHTML;
 m.classList.add('on');$('#scrim').classList.add('on');const first=m.querySelector('input');if(first)first.focus()}
document.addEventListener('click',e=>{if(e.target.closest('[data-close]')||e.target.id==='scrim')closeAll();const o=e.target.closest('[data-open]');if(o)openModal(o.dataset.open);if(!e.target.closest('#menu')&&!e.target.closest('#menuBtn'))closeMenu()});
function closeMenu(){$('#menu').classList.remove('on');$('#menuBtn').setAttribute('aria-expanded','false');if(!pv.classList.contains('on'))$('#menuIco').setAttribute('d','M12 5v14M5 12h14')}
function closeAll(){closeMenu();['#bag','#modal','#scrim'].forEach(s=>$(s).classList.remove('on'))}
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#scrim').classList.contains('on')||$('#menu').classList.contains('on'))closeAll();else if(pv.classList.contains('on'))location.hash=view==='grid'?'shop':''}});
$('#chips').onclick=e=>{const b=e.target.closest('[data-cat]');if(b){cat=b.dataset.cat;renderGrid()}};
$('#cards').onclick=e=>{const b=e.target.closest('[data-id]');if(b)go(b.dataset.id)};
$('#vOrbit').onclick=()=>{location.hash='';setView('orbit')};
$('#vGrid').onclick=()=>{if(location.hash==='#shop')setView('grid');else location.hash='shop'};
$('#home').onclick=()=>{cat='All';location.hash='';setView('orbit')};

/* ---------- instagram carousel ---------- */
(function(){const t=$('#track');if(!t)return;const one=(FS.ig||[]).map(x=>`<a href="${esc(x.url||'#')}" target="_blank" rel="noopener"><img src="${esc(x.src)}" alt="${esc(x.alt||'')}" loading="lazy"></a>`).join('');t.innerHTML=one+one})();

if(/\/cart\/?$/.test(location.pathname))openBag();else loadCart();
if(/contact_posted=true/.test(location.search))setTimeout(()=>openModal('contact'),50);if(/customer_posted=true/.test(location.search))setTimeout(()=>openModal('join'),50);
if(FS.initialHandle&&byId(FS.initialHandle)&&!location.hash)location.hash=FS.initialHandle;else route();
})();

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
