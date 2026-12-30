/* ===================== 커넥티비티 대응 v4 시나리오 (Connectivity 프로토타입 전용) ===================== */
(function(){
const css=`
.device.cx-and{border-radius:46px}.device.cx-and .screen{border-radius:36px}
.device.cx-and .island{width:16px;height:16px;top:14px;border-radius:50%}
@media (min-width:760px){.demo-panel{width:300px!important;max-height:836px;overflow:auto}}
.cx-sys{position:absolute;inset:0;z-index:250;background:#CCCCCC}
#cxNav{display:none;position:absolute;left:0;right:0;bottom:0;height:48px;z-index:650;background:#F4F4F6;justify-content:space-around;align-items:center;padding:0 48px;border-radius:0 0 inherit inherit}
#cxNav span{display:flex;padding:8px 14px;cursor:pointer}
.device.cx-and #cxNav{display:flex}.device.cx-and.cx-full #cxNav{display:none}
.device.cx-and:not(.cx-full) .page{bottom:48px}
.device.cx-and:not(.cx-full) .tabbar{bottom:48px;padding-bottom:10px}
.device.cx-and:not(.cx-full) .dim.sheet{padding-bottom:48px}
.device.cx-and:not(.cx-full) .toast{bottom:150px}
.cx-as{position:absolute;inset:0;background:#F4F4F6;font-family:'Noto Sans KR',-apple-system,sans-serif;color:#111;overflow:hidden}
.cx-ast{height:44px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 22px 6px 24px;font-size:13px}
.cx-ast b{font-weight:600}.cx-ast span{display:flex;align-items:center;gap:5px}.cx-ast em{font-style:normal;font-size:10px;font-weight:700;color:#fff;background:#333;border-radius:7px;padding:1px 5px}
.cx-ash{display:flex;align-items:center;gap:14px;padding:18px 18px 18px 16px;font-size:22px;font-weight:700}
.cx-ash span{display:flex;cursor:pointer}
.cx-asc{margin:0 10px;background:#fff;border-radius:26px;padding:6px 0;overflow:hidden}
.cx-asr{display:flex;align-items:center;gap:14px;padding:0 20px;height:54px;position:relative}
.cx-asr img{width:32px;height:32px;border-radius:9px}.cx-asr .t{flex:1;font-size:16px;letter-spacing:-.2px}
.cx-asl{display:block;height:1px;background:#EDEDEF;margin:0 20px}
.cx-asr.me{cursor:pointer}
.cx-asr.focus::before{content:'';position:absolute;inset:0;background:#3E91FF;opacity:0;animation:cxAsHl 1.6s ease .55s 1}
@keyframes cxAsHl{0%,100%{opacity:0}20%,45%{opacity:.16}60%{opacity:.04}75%{opacity:.14}}
.cx-asw{width:44px;height:24px;border-radius:12px;background:#8C8C90;position:relative;flex:none;transition:background .2s}
.cx-asw::after{content:'';position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .2s}
.cx-asw.on{background:#3E7BF6}.cx-asw.on::after{left:23px}
.cx-asnav{position:absolute;left:0;right:0;bottom:0;height:48px;display:flex;justify-content:space-around;align-items:center;padding:0 48px;background:#F4F4F6}
.cx-asdim{position:absolute;inset:0;background:rgba(0,0,0,.32);z-index:5}
.cx-asdlg{position:absolute;left:10px;right:10px;bottom:10px;background:#FCFCFC;border-radius:26px;padding:24px 24px 6px;z-index:6;animation:cxAsUp .22s ease-out}
@keyframes cxAsUp{from{transform:translateY(24px);opacity:0}}
.cx-asdlg .h{font-size:19px;font-weight:700;margin-bottom:12px}
.cx-asdlg .b{font-size:14px;line-height:21px;color:#333}
.cx-asdlg .f{display:flex;margin-top:14px}.cx-asdlg .f span{flex:1;text-align:center;padding:14px 0;font-size:16px;font-weight:600;cursor:pointer}
.cx-ghost{position:absolute;inset:0;z-index:600;pointer-events:none;overflow:hidden;background:var(--page)}
.cx-ghost *{pointer-events:none!important;animation:none!important;transition:none!important}
@keyframes cxOutL{to{transform:translateX(-100%) scale(.94);border-radius:40px;filter:brightness(.85)}}
@keyframes cxOutR{to{transform:translateX(100%) scale(.94);border-radius:40px;filter:brightness(.85)}}
@keyframes cxInR{from{transform:translateX(100%) scale(.94);border-radius:40px}to{transform:none}}
@keyframes cxInL{from{transform:translateX(-100%) scale(.94);border-radius:40px}to{transform:none}}
.cx-ghost.fwd{animation:cxOutL .42s cubic-bezier(.4,0,.2,1) forwards}
.cx-ghost.back{animation:cxOutR .42s cubic-bezier(.4,0,.2,1) forwards}
.screen.cx-sw-fwd,.screen.cx-sw-back{background:#000!important}
.screen.cx-sw-fwd>#pages>.page,.screen.cx-sw-fwd>#tabbar,.screen.cx-sw-fwd>#layer>*{animation:cxInR .42s cubic-bezier(.4,0,.2,1)!important}
.screen.cx-sw-back>#pages>.page,.screen.cx-sw-back>#tabbar,.screen.cx-sw-back>#layer>*{animation:cxInL .42s cubic-bezier(.4,0,.2,1)!important}
.cx-sys.closing{background:transparent;transition:background .3s}
.cx-sys.closing .cx-scsheet{transform:translateY(110%);transition:transform .34s cubic-bezier(.32,.72,0,1)}
.cx-share-dim{position:absolute;inset:0;z-index:250;background:rgba(0,0,0,.16);animation:fi .2s}
.cx-share{position:absolute;left:8px;right:8px;bottom:10px;z-index:251;border-radius:34px;overflow:hidden;background:#FEFDFC;box-shadow:0 8px 30px rgba(0,0,0,.18);animation:up .28s ease-out}
.cx-share .hd{display:flex;align-items:center;gap:14px;padding:22px 24px 20px;position:relative}
.cx-share .hd:after{content:'';position:absolute;left:24px;right:24px;bottom:0;height:1px;background:#E4E2DE}
.cx-share .hd img{width:62px;height:63px;display:block}
.cx-share .hd b{display:block;font-size:15px;font-weight:700;color:#000;letter-spacing:-.2px}
.cx-share .hd span{display:block;font-size:13px;color:#8E8E93;margin-top:3px}
.cx-share .rows{position:relative}.cx-share .rows img{width:359px;display:block}
.cx-share .hs{position:absolute;background:transparent;border:0;cursor:pointer;z-index:1}
.screen.cx-sheeton{background:#000}

.screen.cx-sheeton #tabbar{display:none}
.cx-st{position:absolute;left:0;right:0;top:0;height:47px;display:flex;justify-content:space-between;align-items:flex-start;padding:14px 26px 0 30px;z-index:260;pointer-events:none}
.cx-st .l{display:flex;flex-direction:column;align-items:flex-start;line-height:1}
.cx-st b{font-size:16px;font-weight:700;color:#000;letter-spacing:-.2px;margin-left:16px}
.cx-st .crumb{font-size:11px;font-weight:600;color:#000;margin-top:3px;pointer-events:auto;cursor:pointer;padding:2px 4px;margin-left:-4px;border-radius:6px}
.cx-st .r{display:flex;gap:5px;align-items:center;margin-top:3px}
.cx-share-wrap{position:absolute;inset:0;z-index:250}
.cx-share{position:absolute;left:8px;right:8px;bottom:10px;border-radius:30px;overflow:hidden;background:#FDFCFB;box-shadow:0 8px 30px rgba(0,0,0,.18);animation:up .28s ease-out}
.cx-share .sh-hd{height:104px;display:flex;align-items:center;gap:15px;padding:0 0 0 23px;position:relative}
.cx-share .sh-hd:after{content:'';position:absolute;left:24px;right:24px;bottom:0;height:1px;background:#E6E6E6}
.cx-share .sh-hd img{width:63px;height:63px;border-radius:14px}
.cx-share .sh-hd b{display:block;font-size:17px;font-weight:700;color:#000;letter-spacing:-.2px}
.cx-share .sh-hd span{display:block;font-size:14px;color:#8E8E93;margin-top:3px}
.cx-share .sh-rows{position:relative}.cx-share .sh-rows img{width:359px;display:block}
.cx-share .hs{position:absolute;background:transparent;border:0;cursor:pointer}
.cx-scsheet{position:absolute;left:0;right:0;top:57px;bottom:0;border-radius:38px 38px 0 0;overflow:hidden;background:#F2F2F6;animation:up .3s ease-out}
.cx-scsheet img{width:375px;display:block}
.cx-scsheet .hs{position:absolute;background:transparent;border:0;cursor:pointer;border-radius:22px}
.device.cx-and .hindi{display:none}
.cx-dtabs{display:flex;gap:0;border-bottom:1px solid var(--line2);margin:-4px 0 16px}
.cx-dtabs button{flex:1;border:0;background:none;padding:10px 4px;font-size:14px;font-weight:700;color:var(--sub);border-bottom:2px solid transparent;margin-bottom:-1px;cursor:pointer}
.cx-dtabs button.on{color:var(--ink);border-bottom-color:var(--orange)}
.cx-seg{display:flex;background:var(--bg2);border-radius:10px;padding:3px;margin:10px 0 4px}
.cx-seg button{flex:1;border:0;background:none;padding:8px 4px;border-radius:8px;font-weight:700;font-size:12.5px;color:var(--sub);cursor:pointer}
.cx-seg button.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px rgba(0,0,0,.12)}
.cx-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line2);font-size:12.5px}
#cxPanel .cx-seg{margin:16px 0 10px}#cxPanel .cx-row{padding:14px 0}#cxPanel .cx-row small{display:block;margin-top:3px;word-break:keep-all;line-height:1.45;min-height:2.9em}#cxPanel .cx-btns{margin-top:18px}#cxPanel .cx-btns button{padding:11px 4px}
.cx-row b{font-size:12.5px}.cx-row small{display:block;color:var(--sub);font-size:11px;line-height:15px}
.cx-tg{width:40px;height:24px;border-radius:12px;background:#D5D9DF;position:relative;flex:none;cursor:pointer;transition:.15s}
.cx-tg:after{content:'';position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.15s}
.cx-tg.on{background:var(--orange)}.cx-tg.on:after{left:19px}
.cx-log{margin-top:8px;max-height:180px;overflow:auto;background:var(--bg2);border-radius:10px;padding:8px 10px;font-size:11px;color:var(--sub);line-height:17px}
.cx-btns{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}.cx-btns button{border:1px solid #CDD2D9;background:#fff;border-radius:9px;padding:8px 4px;font-size:12px;font-weight:700;cursor:pointer}
.cx-banner{position:absolute;left:8px;right:8px;background:#1F2329;color:#fff;border-radius:16px;padding:10px 10px 10px 12px;display:flex;align-items:center;gap:10px;z-index:50;animation:up .3s}
.cx-banner.cx-land{left:16px;right:auto;bottom:14px;width:360px;background:rgba(31,35,41,.88);animation:none}
.cx-banner .bi{width:36px;height:36px;border-radius:50%;background:var(--orange);display:flex;align-items:center;justify-content:center;flex:none;font-size:16px}
.cx-banner .bb{background:var(--orange);border-radius:10px;padding:8px 12px;font-weight:700;font-size:13px;flex:none;cursor:pointer}
.cx-mini{width:176px;height:300px;border-radius:24px;border:6px solid #1F2329;background:#F7F8FA;margin:0 auto;position:relative;overflow:hidden;cursor:pointer}
.cx-ring{position:absolute;width:34px;height:34px;border-radius:50%;border:3px solid var(--orange);animation:cxp 1s ease-in-out infinite;pointer-events:none}
@keyframes cxp{50%{transform:scale(1.15);opacity:.6}}
.cx-dots{display:flex;justify-content:center;gap:5px;margin-top:14px}.cx-dots i{width:6px;height:6px;border-radius:3px;background:#D1D6DB;transition:all .3s}.cx-dots i.on{width:16px;background:var(--orange)}
.cx-sheet{text-align:center;padding:4px 20px 6px}
.cx-sheet h3{font-size:17px!important;padding:0!important;margin:0}
.cx-ic{width:44px;height:44px;border-radius:50%;background:var(--orange);color:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;font-size:19px}
.cx-fake{position:absolute;inset:0;background:#fff;display:flex;flex-direction:column}
.screen:has(#layer .sheetbox) .toast{bottom:auto;top:64px}
.screen:has(.cx-banner) .toast{bottom:200px}
.cx-note{position:absolute;left:0;right:0;bottom:14px;text-align:center;font-size:11px;color:#B0B8C1}
`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');

const cx=st.cx={os:'and',paused:false,pending:null,base:1,timers:[],log:[],guideT:null,step:0,
 ios:{carplay:true,shortcut:false},and:{aa:true,perm:false,device:'galaxy',action:true}};
const AA='안드로이드 오토';
const isIOS=()=>cx.os==='ios';
const later=(f,ms)=>{const t=setTimeout(f,ms);cx.timers.push(t);return t};
const clearT=()=>{cx.timers.forEach(clearTimeout);cx.timers=[]};
function cxlog(m){const d=new Date();cx.log.unshift(`${String(d.getMinutes()).padStart(2,'0')}:${String(d.getSeconds()).padStart(2,'0')}  ${m}`);cx.log=cx.log.slice(0,40);cxPanel()}
const BB=['live','fw','setPage','player','fullscreen','viewer','gbBbPick','gbBbTime','cxGuide','cxSc','cxAs'];
const isBB=id=>!!id&&(/^bb/.test(id)||BB.includes(id));

/* ---------- 등록 단계: BLE만 ---------- */
const _r5=S.reg5.render;S.reg5.render=p=>_r5(p).replace('>Wi-Fi 연결<','>블루투스(BLE) 연결<');
const _rf=S.regFail.render;S.regFail.render=p=>_rf(p).replace('무선 CarPlay가 연결돼 있나요?','휴대폰 블루투스가 켜져 있나요?').replace('CarPlay 연결을 해제해 주세요','설정에서 블루투스를 켜 주세요');

/* ---------- 레이어(시트) ---------- */
function layerSheet(inner,dimClose){$('#layer').innerHTML=`<div class="dim sheet" ${dimClose?'data-cxdim':''}><div class="sheetbox" onclick="event.stopPropagation()"><div class="grab"></div><div class="cx-sheet">${inner}</div></div></div>`;
 const d=$('[data-cxdim]');if(d)d.onclick=()=>{clearT();$('#layer').innerHTML='';cxlog('취소 → 진입 전 화면 유지')}}
const spinSheet=(t,d)=>layerSheet(`<h3>${t}</h3><div style="margin:20px 0 12px"><span class="spin lg"></span></div><div class="small muted">${d}</div>`);
function restoreBase(){if(stack.length>cx.base){stack=stack.slice(0,cx.base);render('fade')}}

/* ---------- Wi-Fi 연결 (v4) ---------- */
wifiThen=function(fn){
 if(st.mode==='away'){toast('블랙박스가 주변에 없어요 · 차량 가까이에서 다시 시도해 주세요');return}
 if(st.wifi){fn();return}
 clearT();cx.pending=fn;cx.base=stack.length;
 spinSheet('블랙박스와 연결하고 있어요','잠시만 기다려 주세요.');cxlog(`Wi-Fi 기능 진입 → ${isIOS()?'CP1':'AP1'} 연결 중`);
 if(isIOS()&&cx.ios.carplay&&cx.ios.shortcut){$('#layer').innerHTML='';scBounce();return}
 isIOS()?iosTry(0):andTry();
};
/* 단축어 설치됨: 앱이 단축어를 실행 → 단축어 앱으로 잠깐 전환 → 바로 앱으로 복귀 → 연결 */
function scBounce(){cxlog('단축어 설치됨 → 앱이 FineVuCarplay 단축어 실행 · 단축어 앱으로 잠깐 전환');
 later(()=>{appSwitch('fwd',()=>{stack.push({id:'cxScRun',p:{}});render('fade')});
  later(()=>{appSwitch('back',()=>{restoreBase();spinSheet('블랙박스와 연결하고 있어요','잠시만 기다려 주세요.')});
   cxlog('단축어 실행 완료(블루투스 끔 · CarPlay 일시 해제) → 앱으로 자동 복귀 → CP1 연결 중');
   later(()=>{cx.paused=true;success()},1100)},650)},200)}
function iosTry(n){const s=cx.ios;later(()=>{
 if(!s.carplay){success();return}
 if(s.shortcut){cx.paused=true;cxlog('단축어 자동 실행 → 블루투스 끔 · CarPlay 일시 해제');success();return}
 if(n===0){cxlog('Wi-Fi 연결 후 곧 끊김(1회) → 안내 없이 조용히 재시도');iosTry(1);return}
 cxlog('Wi-Fi 연결 후 곧 끊김(2회 연속) → CP2');showGuide()},1400)}
function andTry(){const s=cx.and;later(()=>{
 if(s.perm&&s.aa){cxlog('권한 있음 · 안드로이드 오토 알림 감지 → AP3');ap3();return}
 if(!s.aa){success();return}
 cxlog('권한 없음 → Wi-Fi 연결 시도');
 later(()=>{cxlog('Wi-Fi 연결 후 곧 끊김(1회) → 조용히 재시도');
  later(()=>{cxlog('Wi-Fi 연결 후 곧 끊김(2회 연속)');
   if(s.device==='galaxy'){cxlog('지원 기종 → AP2');showGuide()}else{cxlog('지원하지 않는 기종 → AP3-1');ap31()}},1200)},1000)},900)}
function success(){$('#layer').innerHTML='';st.wifi=true;restoreBase();drawDemo();toast('블랙박스 Wi-Fi에 연결했어요');
 cxlog('Wi-Fi 연결 성공'+(cx.paused?(isIOS()?' · CarPlay 일시 해제 배너':' · 안드로이드 오토 해제 상태'):''));const f=cx.pending;cx.pending=null;f&&f()}
function ap3(toastMsg){layerSheet(`<div class="cx-ic">⛓</div><h3>${AA}가 연결되어 있어요</h3><div class="small muted" style="margin-top:8px;line-height:20px">잠시 해제하고 블랙박스와 연결해요.<br>연결을 끝내면 다시 연결돼요.</div><button class="btn btn-primary" id="cxRel" style="margin-top:20px">${AA} 연결 해제</button><p class="small muted" id="cxCan" style="margin-top:14px;text-decoration:underline;cursor:pointer">취소</p>`,true);
 if(toastMsg)toast(toastMsg);
 $('#cxCan').onclick=()=>{clearT();$('#layer').innerHTML='';cxlog('취소 → 진입 전 화면 유지')};
 $('#cxRel').onclick=()=>{const s=cx.and;spinSheet(AA+'를 해제하고 있어요','해제되면 블랙박스와 연결해요.');cxlog("'연결 해제' → 알림 액션 실행(PendingIntent.send)");
  later(()=>{if(s.device==='galaxy'&&s.action){cx.paused=true;cxlog('안드로이드 오토 해제 확인');success()}
   else{cxlog(s.device!=='galaxy'?'해제 후 다시 자동 연결됨(지원하지 않는 기종) → AP3-1':"알림에 '연결 해제' 버튼 없음 → AP3-1");ap31()}},1300)}}
function ap31(){modal({title:'알림창에서 직접 해제해 주세요',body:`<div style="text-align:center;line-height:20px">화면 위쪽을 아래로 내려<br>${AA} 알림의 [연결 해제]를 눌러 주세요.</div><div style="margin-top:12px;background:#F5F6F8;border-radius:12px;padding:12px 14px;text-align:left"><div style="display:flex;gap:10px;align-items:center"><span style="width:28px;height:28px;border-radius:8px;background:#1F2329;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px">▲</span><div><b style="font-size:13px">Android Auto</b><div class="small muted">차량에 연결됨</div></div></div><div style="text-align:right;margin-top:8px"><span style="display:inline-block;border:1.5px solid var(--orange);color:var(--orange);border-radius:8px;padding:4px 12px;font-size:12.5px;font-weight:700">연결 해제</span></div></div><div class="small muted" style="text-align:center;margin-top:10px">해제한 뒤 앱으로 돌아와 '다시 시도'를 눌러 주세요.</div>`,cancel:'취소',ok:'다시 시도',
 onCancel:()=>{clearT();cxlog('취소 → 진입 전 화면 유지')},
 onOk:()=>{setTimeout(()=>{spinSheet('다시 연결하고 있어요','잠시만 기다려 주세요.');cxlog("AP3-1 '다시 시도' → 알림 재확인(직접 해제했다고 가정)");later(()=>{cx.paused=true;success()},1300)},0)}})}

/* ---------- CP2 / AP2 전체 화면 가이드 ---------- */
function steps(){return isIOS()?["1. 공유 화면에서 보라색 '단축어'를 눌러요","2. 맨 아래 '단축어 추가'를 눌러요","3. 왼쪽 위 '◀ FINE Alaseo'를 눌러 돌아와요"]:["1. 'FINE Alaseo' 스위치를 켜요","2. 안내 팝업에서 '허용'을 눌러요","3. 왼쪽 위 '‹'를 눌러 돌아와요"]}
function mock(n){if(isIOS()){
 const K=.4373,box=h=>`<div style="position:absolute;left:0;top:0;width:375px;height:660px;transform:scale(${K});transform-origin:0 0;overflow:hidden;font-family:-apple-system,'Noto Sans KR',sans-serif;color:#000">${h}</div>`,ring=(x,y,w,h,r)=>`<div class="cx-ring" style="left:${Math.round(x*K)}px;top:${Math.round(y*K)}px;width:${Math.round(w*K)}px;height:${Math.round(h*K)}px;border-radius:${r||'50%'}"></div>`;
 const bolt=(c,sz)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24"><path d="M13.5 2 5 13.5h6L9.8 22 19 10h-6.2z" fill="${c}"/></svg>`;
 const crumb=`<div style="height:46px;padding:10px 0 0 28px;font-size:15px;font-weight:600;line-height:1.1"><div>9:41</div><div style="font-size:12px;margin-top:2px">◀ FINE Alaseo</div></div>`;
 if(n===0)return box(`<div style="position:absolute;inset:0;background:#fff;padding:70px 24px"><div style="height:22px;width:70%;background:#E5E8EB;border-radius:6px"></div><div style="height:16px;width:85%;background:#EDEFF1;border-radius:6px;margin-top:16px"></div><div style="height:16px;width:60%;background:#EDEFF1;border-radius:6px;margin-top:10px"></div><div style="height:150px;background:#F3F4F6;border-radius:20px;margin-top:26px"></div></div><div style="position:absolute;inset:0;background:rgba(0,0,0,.16)"></div><div style="position:absolute;left:8px;right:8px;bottom:10px;border-radius:30px;overflow:hidden;background:#FDFCFB;box-shadow:0 8px 30px rgba(0,0,0,.18)"><div style="display:flex;align-items:center;gap:14px;padding:22px 24px 20px;border-bottom:1px solid #E4E2DE;margin:0"><img src="${SC_IMG.scIcon}" style="width:62px;height:63px"><div><b style="display:block;font-size:15px">FineVuCarplay</b><span style="display:block;font-size:13px;color:#8E8E93;margin-top:3px">단축어 · 22KB</span></div></div><img src="${SC_IMG.shareRows}" style="width:359px;display:block"></div>`)+ring(104,412,84,84);
 if(n===1)return box(`<div style="position:absolute;inset:0;background:#CCCCCC">${crumb}<div style="position:absolute;left:0;right:0;top:50px;bottom:0;background:#F2F2F6;border-radius:38px 38px 0 0;padding:16px 16px 0"><div style="display:flex;justify-content:space-between"><span style="background:#fff;border-radius:22px;padding:12px 20px;font-size:17px;box-shadow:0 1px 4px rgba(0,0,0,.08)">취소</span><span style="background:#fff;border-radius:22px;padding:12px 20px;font-size:17px;box-shadow:0 1px 4px rgba(0,0,0,.08)">리포트</span></div><div style="text-align:center;font-size:30px;font-weight:800;margin-top:14px;letter-spacing:-.5px">FineVuCarplay</div><div style="text-align:center;font-size:16px;color:#8E8E93;margin-top:6px">2026. 12. 21.에 공유됨</div><div style="width:172px;height:114px;margin:34px auto 0;border-radius:24px;background:linear-gradient(160deg,#6A86E0,#4B63C4);padding:12px 14px;position:relative;color:#fff;box-shadow:0 10px 24px rgba(75,99,196,.25)">${bolt('#fff',24)}<span style="position:absolute;right:12px;top:12px;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.25);font-size:12px;text-align:center;line-height:18px">···</span><b style="position:absolute;left:14px;bottom:12px;font-size:16px">FineVuCarplay</b></div><div style="font-size:15px;color:#8E8E93;margin:38px 12px 10px">이 단축어에 관하여</div>${['"Siri야, FineVuCarplay"(이)라고 말하기','Apple Watch에 표시됨','공유 시트에 표시됨','잠겨 있는 동안 실행할 수 있음'].map((t,i)=>`<div style="display:flex;align-items:center;gap:12px;margin:0 12px 11px"><img src="${SC_IMG.scRows[i]}" style="width:30px;height:30px;flex:none"><span style="font-size:15px">${t}</span></div>`).join('')}<div style="position:absolute;left:24px;right:24px;bottom:22px;height:50px;border-radius:25px;background:#3E8CF5;color:#fff;font-size:18px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:8px"><span style="width:20px;height:20px;border-radius:50%;background:#fff;color:#3E8CF5;font-size:17px;line-height:19px;text-align:center;font-weight:800">+</span>단축어 추가</div></div></div>`)+ring(20,584,335,58,'29px');
 return box(`<div style="position:absolute;inset:0;background:#F2F2F6">${crumb}<div style="display:flex;align-items:center;justify-content:space-between;padding:4px 16px 0"><span style="width:42px;height:42px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.08);display:flex;align-items:center;justify-content:center;font-size:22px">‹</span><b style="font-size:17px">FineVuCarplay <span style="color:#8E8E93;font-size:13px">⌄</span></b><span style="background:#fff;border-radius:22px;padding:10px 16px;font-size:16px;box-shadow:0 1px 4px rgba(0,0,0,.08)">편집</span></div><div style="margin:34px 30px 0;height:360px;border-radius:44px;background:#4F68C4;padding:40px 36px;color:#fff;position:relative;box-shadow:0 20px 50px rgba(79,104,196,.25)">${bolt('#fff',38)}<span style="position:absolute;right:36px;top:36px;width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M5 3l12 7-12 7z" fill="#fff"/></svg></span><div style="font-size:19px;margin-top:22px">이 단축어는:</div>${['입력된 텍스트에 따라 블루투스와 와이파이를 켭니다','또는 블루투스와 와이파이를 끕니다','결과를 보여줍니다'].map(t=>`<div style="display:flex;gap:12px;font-size:18px;line-height:1.35;margin-top:12px;word-break:keep-all"><span style="opacity:.7">●</span><span>${t}</span></div>`).join('')}</div><div style="position:absolute;left:30px;right:30px;bottom:24px;height:48px;border-radius:24px;background:#fff;border:1px solid #E5E5EA;color:#AEAEB2;font-size:16px;display:flex;align-items:center;padding:0 18px">변경할 내용 설명</div></div>`)+ring(14,22,130,30,'16px')}
 const I=SC_IMG.and,sw=on=>`<span style="width:20px;height:11px;border-radius:6px;background:${on?'#3E7BF6':'#8C8C90'};position:relative;flex:none"><span style="position:absolute;${on?'right':'left'}:1.5px;top:1.5px;width:8px;height:8px;border-radius:50%;background:#fff"></span></span>`;
 const list=(meOn,ring)=>`<div style="display:flex;align-items:center;gap:6px;padding:12px 10px 8px;font-size:11px;font-weight:800;position:relative"><span style="font-weight:400;font-size:13px">‹</span>알림 접근 허용${ring==='back'?'<div class="cx-ring" style="left:2px;top:6px;width:24px;height:24px"></div>':''}</div><div style="margin:0 5px;background:#fff;border-radius:11px;padding:2px 0">${[['fvh','파인뷰홈 CLOUD',1],['me','FINE Alaseo',meOn],['pdi','퍼스널 데이터 인텔리전스',0],['aa','Android Auto',1],['am','AudioMirroring',0]].map(([k,t,v])=>`<div style="display:flex;align-items:center;gap:6px;padding:6px 8px;position:relative"><img src="${I[k]}" style="width:15px;height:15px;border-radius:4px"><span style="flex:1;font-size:8.5px;${k==='me'?'font-weight:700':''}">${t}</span>${sw(v)}${k==='me'&&ring==='sw'?'<div class="cx-ring" style="right:2px;top:1px;width:28px;height:24px;left:auto"></div>':''}</div>`).join('')}</div>`;
 if(n===0)return list(0,'sw');
 if(n===1)return list(0)+`<div style="position:absolute;inset:0;background:rgba(0,0,0,.3)"></div><div style="position:absolute;left:5px;right:5px;bottom:8px;background:#FCFCFC;border-radius:12px;padding:10px 10px 4px"><div style="font-size:9px;font-weight:800">FINE Alaseo 허용</div><div style="height:5px;background:#E5E8EB;border-radius:3px;margin-top:7px"></div><div style="height:5px;width:80%;background:#EDEFF1;border-radius:3px;margin-top:4px"></div><div style="display:flex;margin-top:6px;font-size:8.5px;font-weight:700;position:relative"><span style="flex:1;text-align:center;padding:5px 0">거부</span><span style="flex:1;text-align:center;padding:5px 0">허용</span><div class="cx-ring" style="left:auto;right:12px;top:0;width:40px;height:22px;border-radius:8px"></div></div></div>`;
 return list(1,'back')}
function drawStep(el){const st2=steps(),n=cx.step%st2.length;const m=el.querySelector('#cxMock');if(!m)return;m.innerHTML=mock(n);
 el.querySelector('#cxDots').innerHTML=st2.map((_,i)=>`<i class="${i===n?'on':''}"></i>`).join('');el.querySelector('#cxCap').textContent=st2[n];
 el.querySelector('#cxHint').textContent=cx.guideT?'예시를 누르면 멈춰요':'멈춤 · 다시 누르면 재생'}
function startAnim(el){stopAnim();cx.guideT=setInterval(()=>{if(cur().id!=='cxGuide'){stopAnim();return}cx.step++;drawStep(el)},2000)}
function stopAnim(){if(cx.guideT)clearInterval(cx.guideT);cx.guideT=null}
function showGuide(){$('#layer').innerHTML='';cx.step=0;go('cxGuide')}
S.cxGuide={cls:'white',render:()=>{const ios=isIOS();return hdr('블랙박스 연결',{noBack:true,right:`<button id="cxX" style="font-size:22px;padding:0 4px" aria-label="닫기">✕</button>`})+
 `<div class="body pad"><h2 style="font-size:23px;font-weight:900;line-height:33px">${ios?'단축어를 추가하면':'알림 접근을 허용하면'}<br>블랙박스와 연결돼요</h2>
 <p class="small muted" style="line-height:19px;margin-top:8px">${ios?'CarPlay가 블랙박스 연결을 방해하고 있을 수 있어요.<br>한 번만 추가하면 다음부턴 자동으로 연결돼요.':AA+'가 연결을 방해하고 있을 수 있어요.<br>한 번만 허용하면 다음부턴 앱에서 바로 해제할 수 있어요.'}</p>
 ${ios?'':`<div style="margin-top:10px;background:#FFF4E6;color:var(--orange);border-radius:8px;padding:8px 12px;font-size:12.5px;font-weight:700">현재는 갤럭시와 일부 기종에서만 지원해요.</div>`}
 <div style="margin-top:${ios?22:14}px"><div class="cx-mini" id="cxMock"></div></div><div class="cx-dots" id="cxDots"></div>
 <div id="cxCap" style="text-align:center;font-weight:700;font-size:14px;margin-top:10px"></div><div id="cxHint" style="text-align:center;font-size:11px;color:#B0B8C1;margin-top:4px"></div></div>`+
 `<div class="fixb" style="flex-direction:column;gap:6px"><p id="cxRetry" style="text-align:center;font-size:14px;color:var(--sub);text-decoration:underline;cursor:pointer;padding:4px">다시 시도</p><button class="btn btn-primary" id="cxGo">${ios?'단축어 추가하기':'알림 접근 허용하기'}</button></div>`},
 mount(el){drawStep(el);startAnim(el);drawStep(el);
  el.querySelector('#cxMock').onclick=()=>{if(cx.guideT)stopAnim();else{cx.step++;startAnim(el)}drawStep(el)};
  el.querySelector('#cxX').onclick=()=>{stopAnim();clearT();cx.pending=null;cxlog('닫기(✕) → 진입 전 화면');stack=stack.slice(0,cx.base);render('fade')};
  el.querySelector('#cxRetry').onclick=()=>{stopAnim();const f=cx.pending;stack=stack.slice(0,cx.base);render('fade');cxlog("'다시 시도' → 다시 연결");wifiThen(f)};
  el.querySelector('#cxGo').onclick=()=>{stopAnim();if(isIOS()){cx.scAdded=false;openScSheet()}else{cx.asDialog=false;cxlog("'알림 접근 허용하기' → Android 설정 '알림 접근 허용' (FINE Alaseo 포커스)");appSwitch('fwd',()=>{go('cxAs');const r=$('#pages .page:last-child .cx-asr.me');if(r)r.classList.add('focus')})}}}};
/* 시연용 iOS 단축어 추가 화면 (실제 iOS 캡처 기반) */
const SC_IMG=__SCIMG__;
const cxStatus=(ring)=>`<div class="cx-st"><div class="l"><b>9:41</b><span class="crumb${ring?' ring':''}" id="cxCrumb">◀ FINE Alaseo</span></div><div class="r"><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#000"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#000"/><rect x="10" y="3" width="3" height="9" rx="1" fill="#000"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#000"/></svg><svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.5 6.9a6.4 6.4 0 0 1 9 0l1.5-1.5a8.5 8.5 0 0 0-12 0zM.4 3.8a10.8 10.8 0 0 1 15.2 0L16 3.4A11.4 11.4 0 0 0 0 3.4z" fill="#000"/></svg><svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="#000" opacity=".4"/><rect x="2" y="2" width="12" height="8" rx="2" fill="#000"/><rect x="24" y="4" width="1.6" height="4" rx=".8" fill="#000" opacity=".4"/></svg></div></div>`;
function scOff(){$('#screen').classList.remove('cx-sheeton')}
/* iOS 앱 전환 효과: 우리 앱 ↔ 단축어 앱 (fwd: 다른 앱으로 이동, back: '◀ 앱이름'으로 복귀) */
function appSwitch(dir,fn){const sc=$('#screen');if(!sc||sc.dataset.sw){fn();return}sc.dataset.sw='1';
 const g=document.createElement('div');g.className='cx-ghost';
 [...sc.children].forEach(c=>{if(c.classList.contains('island')||c.classList.contains('cx-ghost')||c.id==='cxNav')return;const k=c.cloneNode(true);k.querySelectorAll('canvas').forEach((cv,i)=>{const src=c.querySelectorAll('canvas')[i];try{const x=cv.getContext('2d');x.drawImage(src,0,0)}catch(e){}});g.appendChild(k)});
 fn();sc.appendChild(g);void g.offsetWidth;g.classList.add(dir);sc.classList.add('cx-sw-'+dir);
 setTimeout(()=>{g.remove();sc.classList.remove('cx-sw-'+dir);delete sc.dataset.sw},500)}
function backToCP2(msg){$('#layer').innerHTML='';cxlog(msg);const el=$('#pages .page');if(el&&cur().id==='cxGuide'){startAnim(el);drawStep(el)}}
/* ① iOS 시스템 공유 팝업 (CP2 위, 배경 살짝 어둡게) */
function openScSheet(){stopAnim();cxlog("'단축어 추가하기' → iOS 공유 팝업");
 $('#layer').innerHTML=`<div class="cx-share-dim" id="cxShDim"></div><div class="cx-share"><div class="hd"><img src="${SC_IMG.scIcon}" alt=""><div><b>FineVuCarplay</b><span>단축어 · 22KB</span></div></div><div class="rows"><img src="${SC_IMG.shareRows}" alt="공유 대상 앱"><button class="hs" id="cxShSc" style="left:104px;top:8px;width:68px;height:92px" aria-label="단축어"></button><button class="hs" id="cxShOther" style="left:0;top:0;width:100%;height:100%;z-index:0" aria-label="다른 공유 대상"></button></div></div>`;
 $('#cxShDim').onclick=()=>backToCP2('공유 팝업 닫기 → CP2');
 $('#cxShOther').onclick=()=>toast("시연에서는 '단축어'를 눌러 주세요");
 $('#cxShSc').onclick=e=>{e.stopPropagation();cxlog("공유 팝업에서 '단축어' 선택 → 단축어 앱");appSwitch('fwd',openAddSheet)}}
/* ② 단축어 앱: 단축어 추가 시트 (배경은 단축어 앱, 시스템 화면이라 안내 애니메이션 없음) */
function openAddSheet(){
 $('#layer').innerHTML=`<div class="cx-sys">${cxStatus(false)}<div class="cx-scsheet"><img src="${SC_IMG.sheet}" alt="FineVuCarplay 단축어 추가"><button class="hs" id="cxScCancel" style="left:15px;top:15px;width:60px;height:42px" aria-label="취소"></button><button class="hs" id="cxScAdd" style="left:23px;top:677px;width:329px;height:46px" aria-label="단축어 추가"></button></div></div>`;
 $('#cxScCancel').onclick=()=>appSwitch('back',()=>backToCP2('단축어 앱에서 취소 → 앱 복귀 · CP2'));
 $('#cxCrumb').onclick=()=>appSwitch('back',()=>backToCP2('앱 복귀 · 단축어 추가 안 됨 → CP2 다시'));
 $('#cxScAdd').onclick=()=>{cx.scAdded=true;cxlog('단축어 앱: 단축어 추가');const sy=$('#layer .cx-sys');stack.push({id:'cxSc',p:{}});render('fade');if(sy){sy.classList.add('closing');setTimeout(()=>{if(sy.parentNode)sy.remove()},360)}}}
S.cxScRun={cls:'white',render:()=>`<div class="cx-fake" style="background:#F2F2F6">${cxStatus(false)}<img src="${SC_IMG.detail}" alt="FineVuCarplay 단축어 실행" style="position:absolute;left:0;top:48px;width:375px;display:block"><div class="cx-note" style="bottom:130px">단축어 앱에서 자동으로 실행 중 · 잠시 후 앱으로 돌아와요</div></div>`};
S.cxSc={cls:'white',render:()=>`<div class="cx-fake" style="background:#F2F2F6">${cxStatus(false)}<img src="${SC_IMG.detail}" alt="FineVuCarplay 단축어" style="position:absolute;left:0;top:48px;width:375px;display:block"><div class="cx-note" style="bottom:130px">시연: 왼쪽 위 '◀ FINE Alaseo'를 누르면 앱으로 돌아가요</div></div>`,
 mount(el){el.querySelector('#cxCrumb').onclick=()=>appSwitch('back',scReturn)}};
function scReturn(){if(cx.scAdded){cx.ios.shortcut=true;restoreBase();spinSheet('다시 연결하고 있어요','CarPlay를 잠시 끄고 블랙박스와 연결해요.');toast('단축어가 추가됐어요');cxlog('앱 복귀 · 단축어 추가 확인 → CP3 자동 재연결');
  later(()=>{cx.paused=true;cxlog('단축어 실행 → CarPlay 일시 해제');success()},1600)}
 else{cxlog('앱 복귀 · 단축어 추가 안 됨 → CP2 다시');stack.pop();render('fade')}}
/* 시연용 Android 알림 접근 설정 */
S.cxAs={cls:'white',render:()=>{const on=cx.and.perm,I=SC_IMG.and;
 const rows=[['dw','디지털 웰빙',0],['mode','모드 및 루틴',0],['asi','Android 시스템 인텔리전스',0],['fvh','파인뷰홈 CLOUD',1],['me','FINE Alaseo',on],['pdi','퍼스널 데이터 인텔리전스',0],['aa','Android Auto',1],['am','AudioMirroring',0],['gps','Google Play 서비스',0],['g','Google',0],['oneui','One UI 홈',1]];
 const row=([k,t,v],i)=>`<div class="cx-asr${k==='me'?' me'+(cx.asFocus?' focus':''):''}" ${k==='me'?'id="cxAsMe"':''}><img src="${I[k]}" alt=""><span class="t">${t}</span><span class="cx-asw${v?' on':''}"${k==='me'?' id="cxAsTg"':''}></span></div>${i<rows.length-1?'<i class="cx-asl"></i>':''}`;
 const dlg=cx.asDialog?`<div class="cx-asdim" id="cxAsDim"></div><div class="cx-asdlg"><div class="h">FINE Alaseo 허용</div><div class="b">FINE Alaseo에서 알림에 포함된 개인정보(연락처 이름, 받은 메시지 내용 등)를 포함한 모든 알림을 읽을 수 있습니다. 앱에서 알림을 끄거나 나중에 다시 알려주도록 설정할 수도 있고, 알림에 제공되는 버튼(전화 받기 포함)의 동작을 수행할 수도 있습니다.<br><br>또한 앱에서 방해 금지 모드를 켜거나 끌 수 있고 관련 설정을 변경할 수 있습니다.</div><div class="f"><span id="cxDeny">거부</span><span id="cxAllow">허용</span></div></div>`:'';
 return `<div class="cx-as"><div class="cx-ast"><b>9:41</b><span>${CX_ASST}</span></div><div class="cx-ash"><span id="cxAsBack" aria-label="뒤로"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>알림 접근 허용</div><div class="cx-asc">${rows.map(row).join('')}</div><div class="cx-note" style="bottom:8px">시연: 왼쪽 위 ‹ 또는 아래 ‹ 를 누르면 앱으로 돌아가요</div>${dlg}</div>`},
 mount(el){const q=s=>el.querySelector(s);cx.asFocus=false;
  const back=()=>appSwitch('back',asReturn);q('#cxAsBack').onclick=back;
  el.querySelectorAll('.cx-asr:not(.me)').forEach(r=>r.onclick=()=>toast("시연에서는 'FINE Alaseo'를 눌러 주세요"));
  q('#cxAsMe').onclick=()=>{if(cx.and.perm){cx.and.perm=false;cxPanel();cxlog('Android 설정: 알림 접근 해제');render('fade')}else{cx.asDialog=true;render('fade')}};
  if(q('#cxDeny'))q('#cxDeny').onclick=()=>{cx.asDialog=false;cxlog('Android 설정: 거부');render('fade')};
  if(q('#cxAsDim'))q('#cxAsDim').onclick=()=>{cx.asDialog=false;render('fade')};
  if(q('#cxAllow'))q('#cxAllow').onclick=()=>{cx.asDialog=false;cx.and.perm=true;cxPanel();cxlog('Android 설정: 알림 접근 허용');render('fade');const t=$('#pages .page:last-child .cx-asw.on#cxAsTg');if(t){t.classList.remove('on');requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add('on')))}}}};
const CX_ASST=`<svg width="15" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.5 6.9a6.4 6.4 0 0 1 9 0l1.5-1.5a8.5 8.5 0 0 0-12 0zM.4 3.8a10.8 10.8 0 0 1 15.2 0L16 3.4A11.4 11.4 0 0 0 0 3.4z" fill="#333"/></svg><svg width="14" height="12" viewBox="0 0 14 12"><path d="M13 0v12H0z" fill="#333"/></svg><em>95</em>`;
function asReturn(){if(cx.and.perm){restoreBase();cxlog('앱 복귀 · 권한 허용 확인 → AP3');ap3('알림 접근이 허용됐어요')}else{cxlog('앱 복귀 · 권한 허용 안 됨 → AP2 다시');stack.pop();render('fade')}}

/* ---------- 연결 중 배너 · 블랙박스 영역 이탈 ---------- */
function endPause(){st.wifi=false;cx.paused=false;drawDemo();setTimeout(()=>toast('블랙박스와 Wi-Fi 연결이 해제됐어요'),60)}
function okZone(id){return isBB(id)||id==='home'}
function leaving(target){return st.wifi&&cx.paused&&okZone(cur().id)&&!okZone(target)}
function endIOSNow(){endPause();cxlog("배너 '연결 해제' → 즉시 Wi-Fi 해제 · 단축어 실행(블루투스 켜기) → CarPlay 재연결");
 if(isBB(cur().id))_tab('home');else render('fade')}
function leave(proceed){
 if(isIOS()){modal({title:'블랙박스 연결을 해제할까요?',body:'<div style="text-align:center">해제하면 블루투스가 다시 켜지고<br>CarPlay가 자동으로 연결돼요.<div style="color:var(--orange);font-weight:700;font-size:12px;margin-top:8px">※ 앱을 그냥 닫으면 블루투스가 꺼진 채로 남아<br>CarPlay가 연결되지 않아요</div></div>',cancel:'계속 연결',ok:'연결 해제',onOk:()=>{endPause();proceed();cxlog('연결 해제 → Wi-Fi 해제 · 단축어 실행(블루투스 켜기) → CarPlay 재연결 → 진입하려던 화면')},onCancel:()=>cxlog("'계속 연결' → 현재 화면 유지")});cxlog('블랙박스와 관계없는 메뉴로 이동 시도 → 연결 해제 확인 팝업');return}
 endPause();proceed();cxlog('블랙박스 연결 종료 → 안드로이드 오토 자동 재연결(확인 팝업 없음)')}
const _go=go;go=function(id,p){if(leaving(id)){leave(()=>_go(id,p));return}_go(id,p)};
const _back=back;back=function(){const t=stack.length>1?stack[stack.length-2].id:null;if(t&&leaving(t)){leave(()=>_back());return}_back()};
const _tab=tab;tab=function(id){if(leaving(id)){leave(()=>_tab(id));return}_tab(id)};
const _rd=render;render=function(d){_rd(d);
 const id=cur().id;
 if(id==='reg0'){const pg=$('#pages .page');const b=pg&&[...pg.querySelectorAll('b,div')].find(e=>e.children.length===0&&/Apple CarPlay/.test(e.textContent));
  if(b){let el=b;while(el.parentElement&&!el.parentElement.textContent.includes('차량 시동'))el=el.parentElement;el.remove();}}
 const bnHTML=`<div class="bi">⛓</div><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:14px">CarPlay 일시 해제 중</div><div style="font-size:11.5px;color:#B0B8C1">해제하면 CarPlay가 다시 연결돼요</div></div><div class="bb" id="cxEnd">연결 해제</div>`;
 if(isIOS()&&cx.paused&&st.wifi&&(id==='live'||id==='fullscreen')){const ld=$('#pages .page .land');if(ld){ld.insertAdjacentHTML('beforeend',`<div class="cx-banner cx-land">${bnHTML}</div>`);ld.querySelector('#cxEnd').onclick=e=>{e.stopPropagation();endIOSNow()}}return}
 if(isIOS()&&cx.paused&&st.wifi&&okZone(id)&&!['live','fullscreen','player','cxGuide','cxSc','cxAs'].includes(id)){
  const pg=$('#pages .page');if(!pg)return;const fb=pg.querySelector('.fixb');const tb=$('#tabbar');const tbh=(tb&&tb.classList.contains('show'))?tb.offsetHeight:0;
  const bt=Math.max(fb?fb.offsetHeight:0,tbh)+12;
  pg.insertAdjacentHTML('beforeend',`<div class="cx-banner" style="bottom:${bt}px"><div class="bi">⛓</div><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:14px">CarPlay 일시 해제 중</div><div style="font-size:11.5px;color:#B0B8C1">해제하면 CarPlay가 다시 연결돼요</div></div><div class="bb" id="cxEnd">연결 해제</div></div>`);
  const bd=pg.querySelector('.body')||pg.querySelector('.h-main');if(bd)bd.style.paddingBottom='96px';
  pg.querySelector('#cxEnd').onclick=e=>{e.stopPropagation();endIOSNow()}}};

/* ---------- 시나리오 설정 패널 ---------- */
function tgl(path,label,sub){const [o,k]=path.split('.');return `<div class="cx-row"><div><b>${label}</b>${sub?`<small>${sub}</small>`:''}</div><span class="cx-tg ${cx[o][k]?'on':''}" data-cxt="${path}"></span></div>`}
function cxControls(full){const ios=isIOS();
 return `<div class="cx-seg">${[['and','안드로이드 오토'],['ios','카플레이']].map(([k,t])=>`<button data-cxos="${k}" class="${cx.os===k?'on':''}">${t}</button>`).join('')}</div>`+
 (ios?tgl('ios.carplay','무선 카플레이 연결','OFF 시 유선 연결 또는 카플레이 미사용')+tgl('ios.shortcut','단축어 설치됨')
 :tgl('and.aa','무선 안드로이드오토 연결','OFF 시 유선 연결 또는 안드로이드오토 미사용')+tgl('and.perm','알림 접근 허용됨'))+
 `<div class="cx-btns" style="grid-template-columns:1fr"><button data-cxreload>시연 초기화</button></div>`}
function cxSetTab(t){cx.dtab=t;const a=$('#cxPane'),b=$('#dpBasic');if(a)a.style.display=t==='cx'?'':'none';if(b)b.style.display=t==='basic'?'':'none';document.querySelectorAll('.cx-dtabs button').forEach(x=>x.classList.toggle('on',x.dataset.dtab===t))}
function cxPanel(){const dp=$('#demoPanel');if(dp){let b=$('#cxPanel');if(!b){
  const basic=document.createElement('div');basic.id='dpBasic';[...dp.childNodes].forEach(n=>basic.appendChild(n));
  dp.insertAdjacentHTML('beforeend','<div class="cx-dtabs"><button data-dtab="cx">커넥티비티</button><button data-dtab="basic">기본 시나리오</button></div><div id="cxPane"><div id="cxPanel"></div></div>');dp.appendChild(basic);
  dp.querySelectorAll('.cx-dtabs button').forEach(x=>x.onclick=e=>{e.stopPropagation();cxSetTab(x.dataset.dtab)});
  b=$('#cxPanel');cxSetTab(cx.dtab||'cx')}
  b.innerHTML=`<div class="dp-t">커넥티비티 대응 시나리오</div>${cxControls(true)}`}
 const m=$('#cxMdemo');if(m)m.innerHTML=`<b style="font-size:13px">시연: 커넥티비티 대응</b><p class="small muted" style="margin:4px 0 4px">모바일 시연용 · 실제 앱에는 없어요.</p>${cxControls(false)}`;
 $('.device').classList.toggle('cx-and',!isIOS())}
function resetConn(){clearT();stopAnim();st.wifi=false;cx.paused=false;cx.pending=null;$('#layer').innerHTML='';drawDemo()}
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-cxt],[data-cxos],[data-cxdev],[data-cxreset],[data-cxreg],[data-cxreload]');if(!t)return;e.stopPropagation();
 if(t.dataset.cxreload!==undefined){location.reload();return}
 if(t.dataset.cxt){const [o,k]=t.dataset.cxt.split('.');cx[o][k]=!cx[o][k];resetConn();cxlog(`설정 변경: ${t.closest('.cx-row').querySelector('b').textContent} ${cx[o][k]?'켬':'끔'}`)}
 else if(t.dataset.cxos){if(cx.os!==t.dataset.cxos){resetConn();cx.os=t.dataset.cxos;stack=[{id:'home'}];render('fade');cxlog('OS 전환: '+(isIOS()?'아이폰':'안드로이드'))}}
 else if(t.dataset.cxdev){cx.and.device=t.dataset.cxdev;resetConn();cxlog('기종: '+(cx.and.device==='galaxy'?'갤럭시':'픽셀 등'))}
 else if(t.dataset.cxreset!==undefined){resetConn();stack=[{id:'home'}];render('fade');cxlog('연결 초기화 (블랙박스 Wi-Fi 미연결)')}
 else if(t.dataset.cxreg!==undefined){resetConn();stack=[{id:'home'},{id:'reg0'}];render('fade');cxlog('기기 등록 흐름 시작 (BLE만 사용)')}
 cxPanel();if(cur().id==='home')render('fade')},true);
const _hm=S.home.mount;S.home.mount=(el,p)=>{_hm(el,p);const main=el.querySelector('.h-main');if(main&&st.device.registered){main.insertAdjacentHTML('beforeend','<div class="mdemo" id="cxMdemo"></div>');cxPanel()}};
const _dd=drawDemo;drawDemo=function(){_dd();const s=$('#dpState');if(s&&cx)s.insertAdjacentHTML('beforeend',`<br>${isIOS()?'CarPlay':AA} · <b>${(isIOS()?cx.ios.carplay:cx.and.aa)?(cx.paused?'일시 해제 중':'연결됨'):'사용 안 함'}</b>`)};

/* 안드로이드 기본 내비게이션 바(최근 앱 · 홈 · 뒤로) — 전체화면(라이브 뷰 · 영상 전체화면)에서는 숨김 */
(function(){const sc=$('#screen');if(sc&&!$('#cxNav'))sc.insertAdjacentHTML('beforeend',`<div id="cxNav"><span data-nav="recent"><svg width="22" height="22" viewBox="0 0 22 22"><path d="M5 5v12M11 5v12M17 5v12" stroke="#555" stroke-width="1.6" stroke-linecap="round"/></svg></span><span data-nav="home"><svg width="22" height="22" viewBox="0 0 22 22"><rect x="4" y="4" width="14" height="14" rx="5" fill="none" stroke="#555" stroke-width="1.6"/></svg></span><span data-nav="back"><svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 4 7 11l7 7" fill="none" stroke="#555" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>`);
 $('#cxNav').addEventListener('click',e=>{const b=e.target.closest('[data-nav]');if(!b||isIOS())return;e.stopPropagation();
  if(b.dataset.nav!=='back'){toast('시연에서는 지원하지 않아요');return}
  const L=$('#layer');if(L&&L.innerHTML.trim()){const d=L.querySelector('[data-dim]')||L.querySelector('.dim');if(d){d.click();return}}
  if(cur().id==='cxAs'){const x=$('#pages .page:last-child #cxAsBack');x&&x.click();return}
  if(stack.length>1)back()})})();
function cxSyncNav(){const d=$('.device');if(!d)return;d.classList.toggle('cx-full',!!document.querySelector('#pages .page:last-child .land'))}
const _rnd=render;render=function(){const r=_rnd.apply(this,arguments);cxSyncNav();return r};
st.wifi=false;cxPanel();drawDemo();cxSyncNav();
})();
