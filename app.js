(()=>{
  'use strict';
  const messages = window.VOICEMAIL_DATA || [];
  const scene = document.querySelector('.phone-scene');
  const phone = document.getElementById('phone');
  const lcdMain = document.getElementById('lcdMain');
  const screenTitle = document.getElementById('screenTitle');
  const screenCount = document.getElementById('screenCount');
  const lcdLeftKey = document.getElementById('lcdLeftKey');
  const lcdRightKey = document.getElementById('lcdRightKey');
  const captionText = document.getElementById('captionText');
  const captionStatus = document.getElementById('captionStatus');
  const captionProgress = document.getElementById('captionProgress');
  const interactionNote = document.getElementById('interactionNote');
  const closeButton = document.getElementById('closePhone');
  const outerCount = document.getElementById('outerCount');
  const picker = [...document.querySelectorAll('[data-device]')].filter(e=>e.classList.contains('device-option'));
  let isOpen = false;
  let device = 'razr';
  let mode = 'closed';
  let selectedIndex = 0;
  let playbackId = 0;
  let timers = new Set();

  function schedule(fn, delay){
    const id = window.setTimeout(()=>{timers.delete(id);fn();},delay);
    timers.add(id);return id;
  }
  function cancelPlayback(){
    playbackId += 1;
    timers.forEach(id=>window.clearTimeout(id));
    timers.clear();
    captionText.textContent='';
    captionText.classList.remove('appearing');
    captionProgress.style.transition='none';
    captionProgress.style.width='0%';
    scene.classList.remove('playing');
  }
  function renderInbox(){
    if(!isOpen)return;
    mode='inbox';
    screenTitle.textContent='VOICE MAIL';
    screenCount.textContent=`${String(messages.length).padStart(2,'0')} NEW`;
    lcdLeftKey.textContent='BACK';
    lcdRightKey.textContent='SELECT';
    const list=document.createElement('div');
    list.className='message-list';
    messages.forEach((m,i)=>{
      const row=document.createElement('div');
      row.className='message-line'+(i===selectedIndex?' active':'');
      row.innerHTML=`<span class="message-arrow">${i===selectedIndex?'▸':'·'}</span><span class="message-name"></span><span class="message-icon">✉</span>`;
      row.querySelector('.message-name').textContent=m.label;
      list.appendChild(row);
    });
    lcdMain.replaceChildren(list);
    captionStatus.textContent='VOICEMAIL / STANDBY';
    interactionNote.textContent='▲ ▼ 로 이동 · OK 로 선택';
  }
  function renderPlaying(message,index){
    screenTitle.textContent='VOICE MAIL';
    screenCount.textContent=`${String(index+1).padStart(2,'0')} / ${String(messages.length).padStart(2,'0')}`;
    lcdLeftKey.textContent='BACK';
    lcdRightKey.textContent='PLAY';
    const wrap=document.createElement('div');
    wrap.className='playing-screen';
    const lines=[['now-playing','▶ PLAYING'],['playing-number',message.label],['playing-indicator','◖◖◖  ·  ·  ·'],['playing-tiny','NO AUDIO / CAPTIONS ONLY']];
    for(const [className,value] of lines){const el=document.createElement('div');el.className=className;el.textContent=value;wrap.append(el)}
    lcdMain.replaceChildren(wrap);
  }
  function openFlip(){
    if(isOpen)return;
    cancelPlayback();
    isOpen=true;mode='inbox';selectedIndex=0;
    phone.classList.remove('closed');phone.classList.add('open');
    document.getElementById('openPhone').disabled=true;
    closeButton.disabled=false;
    renderInbox();
  }
  function closeFlip(){
    if(!isOpen)return;
    cancelPlayback();
    isOpen=false;mode='closed';selectedIndex=0;
    phone.classList.remove('open');phone.classList.add('closed');
    document.getElementById('openPhone').disabled=false;
    closeButton.disabled=true;
    captionStatus.textContent='VOICEMAIL / STANDBY';
    interactionNote.textContent='폴더폰을 누르면 열린다.';
  }
  function changeDevice(next){
    if(next!=='razr' && next!=='blade')return;
    closeFlip();
    device=next;
    phone.dataset.device=device;
    phone.classList.toggle('razr',next==='razr');
    phone.classList.toggle('blade',next==='blade');
    const name=next==='razr'?'Motorola RAZR V3':'Samsung SPH-A900 Blade';
    phone.setAttribute('aria-label',`${name} 폴더폰 모형`);
    document.getElementById('phoneBrand').textContent=next==='razr'?'MOTOROLA':'SAMSUNG';
    document.getElementById('screenMark').textContent=next==='razr'?'MOTOROLA':'SAMSUNG';
    document.getElementById('closedBrand').textContent=next==='razr'?'MOTOROLA':'SAMSUNG';
    picker.forEach(x=>{const on=x.dataset.device===next;x.classList.toggle('active',on);x.setAttribute('aria-pressed',String(on));});
  }
  function move(delta){
    if(!isOpen||mode!=='inbox'||!messages.length)return;
    selectedIndex=(selectedIndex+delta+messages.length)%messages.length;
    renderInbox();
  }
  function playSelected(){
    if(!isOpen||!messages.length)return;
    if(mode==='playing')return;
    const item=messages[selectedIndex];
    cancelPlayback();
    const currentId=playbackId;
    mode='playing';
    scene.classList.add('playing');
    captionStatus.textContent=`PLAYBACK / ${item.label}`;
    interactionNote.textContent='BACK 으로 재생 취소';
    renderPlaying(item,selectedIndex);
    let index=0;
    const nextCue=()=>{
      if(playbackId!==currentId||!isOpen||mode!=='playing')return;
      if(index >= item.captions.length){
        captionText.textContent='';captionStatus.textContent='PLAYBACK / END';
        schedule(()=>{if(playbackId!==currentId)return;cancelPlayback();renderInbox();},750);
        return;
      }
      const cue=item.captions[index++];
      captionText.classList.remove('appearing');
      captionText.textContent=cue.text;
      void captionText.offsetWidth;
      captionText.classList.add('appearing');
      captionProgress.style.transition='none';
      captionProgress.style.width='0%';
      void captionProgress.offsetWidth;
      captionProgress.style.transition=`width ${Math.max(300,cue.durationMs)}ms linear`;
      captionProgress.style.width='100%';
      schedule(()=>{
        if(playbackId!==currentId)return;
        captionText.classList.remove('appearing');captionText.textContent='';
        captionProgress.style.transition='none';captionProgress.style.width='0%';
        schedule(nextCue,260);
      },Math.max(500,cue.durationMs));
    };
    nextCue();
  }
  function back(){
    if(!isOpen)return;
    if(mode==='playing'){cancelPlayback();renderInbox();}
    else closeFlip();
  }
  function action(a){
    if(a==='up')move(-1);
    else if(a==='down')move(1);
    else if(a==='select')playSelected();
    else if(a==='back')back();
  }
  document.getElementById('openPhone').addEventListener('click',openFlip);
  closeButton.addEventListener('click',closeFlip);
  phone.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.action)));
  picker.forEach(b=>b.addEventListener('click',()=>changeDevice(b.dataset.device)));
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input, textarea, select'))return;
    if(['ArrowUp','ArrowDown','Enter','Escape','Backspace'].includes(e.key)){
      if(isOpen||e.key==='Enter'){e.preventDefault();}
    }
    if(!isOpen){if(e.key==='Enter' && document.activeElement===document.body)openFlip();return;}
    if(e.key==='ArrowUp')move(-1);
    if(e.key==='ArrowDown')move(1);
    if(e.key==='Enter')playSelected();
    if(e.key==='Escape'||e.key==='Backspace')back();
  });
  outerCount.textContent=`${String(messages.length).padStart(2,'0')} VOICE MAILS`;
  screenCount.textContent=`${String(messages.length).padStart(2,'0')} NEW`;
  renderInbox();
})();
