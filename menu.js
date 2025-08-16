(()=>{
  // Toast
  const T=s=>{const x=document.createElement('div');x.className='toast';x.textContent=s;document.getElementById('toasts').appendChild(x);setTimeout(()=>x.remove(),2200);};

  // Volumes + mute saved
  let music=parseFloat(localStorage.getItem('cm_music')||'0.18');
  let sfx=parseFloat(localStorage.getItem('cm_sfx')||'0.5');
  document.getElementById('volMusic').value=music;
  document.getElementById('volSfx').value=sfx;
  let muted=false; document.getElementById('btnMute').onclick=()=>{muted=!muted;document.getElementById('btnMute').textContent=muted?'🔇':'🔊';};

  // Settings persist
  const duration=document.getElementById('duration');
  const diff=document.getElementById('difficulty');
  const theme=document.getElementById('theme');
  const voice=document.getElementById('voice');
  theme.value=localStorage.getItem('cm_theme')||'blue';
  voice.value=localStorage.getItem('cm_voice')||'en';
  duration.value=localStorage.getItem('cm_dur')||'60';
  diff.value=localStorage.getItem('cm_diff')||'normal';
  theme.onchange=()=>{localStorage.setItem('cm_theme', theme.value);T('Theme: '+theme.value);};
  voice.onchange=()=>localStorage.setItem('cm_voice', voice.value);
  duration.onchange=()=>localStorage.setItem('cm_dur', duration.value);
  diff.onchange=()=>localStorage.setItem('cm_diff', diff.value);

  // Save volumes live
  document.getElementById('volMusic').oninput=e=>{music=parseFloat(e.target.value);localStorage.setItem('cm_music',music);};
  document.getElementById('volSfx').oninput=e=>{sfx=parseFloat(e.target.value);localStorage.setItem('cm_sfx',sfx);};

  // Autoplay rules: play menu bg after first click
  const bg=new Audio('audio/bg_menu.wav'); bg.loop=true; bg.volume=music;
  window.addEventListener('pointerdown',()=>{ if(!muted){ try{bg.currentTime=0; bg.play();}catch(_){} } }, {once:true});
})();