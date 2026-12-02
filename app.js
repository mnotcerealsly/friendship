(()=>{
'use strict';
const app=document.getElementById('app'),photo=document.getElementById('phonePhoto'),photoBottom=document.getElementById('phonePhotoBottom'),intro=document.getElementById('sceneCaption'),introText=document.getElementById('sceneText'),screenHeader=document.getElementById('screenHeader'),screenContent=document.getElementById('screenContent'),leftLabel=document.getElementById('leftLabel'),rightLabel=document.getElementById('rightLabel');
const phones={razr:{img:'phone-dan.png',legacy:'phone-razr.webp',alt:'2007년형 은색 폴더폰',intro:"ON DAN'S PHONE..."},blade:{img:'phone-jason.png',legacy:'phone-blade.webp',alt:'2007년형 검정색 폴더폰',intro:"ON JASON'S PHONE..."}};
const inboxes=window.PHONE_MESSAGES||{};
const vms=()=>inboxes[device]?.voicemail||[];
const smss=()=>inboxes[device]?.sms||[];
let device=Math.random()<.5?'razr':'blade',mode='home',sel=0,locked=true,token=0,timer=null,captionIndex=0,activeMsg=null;
const dots=[...document.querySelectorAll('.device-dot')];
const clear=()=>{token++;if(timer!==null){clearTimeout(timer);timer=null;}activeMsg=null;captionIndex=0;};
const safe=s=>{const d=document.createElement('div');d.textContent=String(s??'');return d.innerHTML};
const entries=()=>mode==='menu'?[{label:'TXT MESSAGES',type:'sms'},{label:'VOICE MAIL',type:'voicemail'}]:mode==='sms'?smss():mode==='voicemail'?vms():[];
function render(){
  screenContent.innerHTML='';
  screenContent.dataset.mode=mode;
  screenHeader.hidden=mode==='home';
  if(mode==='home'){
    screenHeader.textContent='';
    screenContent.innerHTML=`<div class="home-clock">12:08</div><div class="home-alerts"><span><svg class="home-alert-icon" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="1" y="1" width="14" height="10" rx=".5"/><path d="m1.5 2 6.5 5 6.5-5"/></svg> TXT MESSAGES</span><span><svg class="home-alert-icon" viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="4.5" cy="5.5" r="3.5"/><circle cx="13.5" cy="5.5" r="3.5"/><path d="M4.5 9h9"/><circle cx="4.5" cy="5.5" r=".8" fill="currentColor"/><circle cx="13.5" cy="5.5" r=".8" fill="currentColor"/></svg> ${vms().filter(m=>!m.pending).length.toString().padStart(2,'0')} VOICEMAILS</span></div>`;
    leftLabel.textContent='BACK';rightLabel.textContent='MENU';return;
  }
  if(mode==='menu'||mode==='sms'||mode==='voicemail'){
    screenHeader.textContent=mode==='menu'?'MESSAGES':mode==='sms'?'TXT INBOX':'VOICE MAIL';
    entries().forEach((item,index)=>{const div=document.createElement('div');div.className='menu-item'+(index===sel?' active':'');div.textContent=mode==='menu'?item.label:mode==='sms'?`${item.from} · ${item.receivedAt}`:item.pending?`${item.label} · 준비 중`:`${item.label} · ${item.receivedAt}`;div.title=item.receivedAt||'';screenContent.append(div);});
    const selected=screenContent.querySelector('.active');if(selected){const top=selected.offsetTop-screenContent.offsetTop;screenContent.scrollTop=Math.max(0,top+selected.offsetHeight-screenContent.clientHeight)}
    leftLabel.textContent='BACK';rightLabel.textContent='OPEN';return;
  }
  if(mode==='sms-read'){
    const item=smss()[sel];screenHeader.textContent='TXT MESSAGE';
    screenContent.innerHTML=`<div class="sms-body"><span class="sms-meta">FROM: ${safe(item.from||'UNKNOWN')}<br>${safe(item.receivedAt||'')}</span>${safe(item.text||'내용 준비 중')}</div>`;
    leftLabel.textContent='BACK';rightLabel.textContent='READ';return;
  }
  if(mode==='playing'){
    screenHeader.textContent=`VOICE MAIL ${String(activeMsg.number).padStart(2,'0')}`;
    screenContent.innerHTML='<div class="caption-status"></div><div class="caption-text" id="cue"></div><div class="caption-progress"><span id="progress"></span></div>';screenContent.querySelector('.caption-status').textContent=activeMsg.receivedAt||'';
    leftLabel.textContent='BACK';rightLabel.textContent='REPLAY';return;
  }
}
function showIntro(){locked=true;app.classList.add('is-locked');intro.hidden=false;intro.classList.remove('is-hiding');introText.textContent=phones[device].intro;const id=token;timer=setTimeout(()=>{if(id!==token)return;intro.classList.add('is-hiding');timer=setTimeout(()=>{if(id!==token)return;intro.hidden=true;locked=false;app.classList.remove('is-locked');timer=null;render()},450)},1850)}
function loadPhoto(next){
  const p=phones[next];let fallback=false;
  app.classList.remove('aligned-assets');
  photo.onload=()=>{if(device!==next)return;app.classList.toggle('aligned-assets',!fallback && photo.naturalWidth===942 && photo.naturalHeight===2048)};
  photo.onerror=()=>{if(device!==next||fallback)return;fallback=true;app.classList.remove('aligned-assets');photo.src=p.legacy};
  photoBottom.src=p.legacy;
  photo.src=p.img;
}
function switchPhone(next,withIntro=true){if(!phones[next])return;clear();device=next;mode='home';sel=0;app.dataset.device=next;loadPhoto(next);photo.alt=phones[next].alt;dots.forEach(d=>{let on=d.dataset.device===next;d.classList.toggle('active',on);d.setAttribute('aria-pressed',String(on))});render();if(withIntro)showIntro()}
function move(n){if(locked)return;const list=entries();if(!list.length)return;sel=(sel+n+list.length)%list.length;render()}
function select(){if(locked)return;if(mode==='home'){mode='menu';sel=0;render();return}if(mode==='menu'){mode=entries()[sel].type;sel=0;render();return}if(mode==='sms'){if(!smss()[sel])return;mode='sms-read';render();return}if(mode==='voicemail'){const msg=vms()[sel];if(!msg||msg.pending)return;activeMsg=msg;captionIndex=0;mode='playing';render();playCue();return}if(mode==='playing'){clear();activeMsg=vms()[sel];mode='playing';render();playCue()}}
function back(){if(locked)return;clear();if(mode==='playing'){mode='voicemail'}else if(mode==='sms-read'){mode='sms'}else if(mode==='sms'||mode==='voicemail'){mode='menu';sel=0}else if(mode==='menu'){mode='home';sel=0}render()}
function playCue(){if(mode!=='playing'||!activeMsg)return;const id=token,arr=[{text:`음성메시지 ${activeMsg.number}번.\n${activeMsg.sender}이 남긴 메시지입니다.`,durationMs:3000,system:true},...(activeMsg.captions||[])];const cue=arr[captionIndex];const text=screenContent.querySelector('#cue'),progress=screenContent.querySelector('#progress');if(!text||!progress)return;
  if(!cue){text.classList.add('system-cue');text.textContent=activeMsg.timeout?'녹음 시간 초과. 메시지가 종료되었습니다.':'메시지가 종료되었습니다.';progress.style.transition='none';progress.style.width='100%';return}
  text.classList.toggle('system-cue',!!cue.system);text.textContent=cue.text||'';text.classList.remove('fade-in');void text.offsetWidth;text.classList.add('fade-in');progress.style.transition='none';progress.style.width='0%';void progress.offsetWidth;let duration=Math.max(500,Number(cue.durationMs)||2200);progress.style.transition=`width ${duration}ms linear`;progress.style.width='100%';captionIndex++;
  timer=setTimeout(()=>{if(id===token){timer=null;playCue()}},duration+170);
}
document.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>{const act=button.dataset.action;if(act==='up')move(-1);if(act==='down')move(1);if(act==='back')back();if(act==='select')select()}));
dots.forEach(dot=>dot.addEventListener('click',()=>{if(!locked&&dot.dataset.device!==device)switchPhone(dot.dataset.device)}));
window.addEventListener('keydown',e=>{if(locked||e.altKey||e.metaKey||e.ctrlKey)return;const map={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'back',ArrowRight:'select',Enter:'select',Escape:'back',Backspace:'back'};const act=map[e.key];if(!act)return;e.preventDefault();if(act==='up')move(-1);if(act==='down')move(1);if(act==='back')back();if(act==='select')select()});
switchPhone(device,true);
})();
