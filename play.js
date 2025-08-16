(()=>{
  const $=id=>document.getElementById(id);
  function q(k){ return new URL(location.href).searchParams.get(k); }

  // Params & settings
  const mode = (q('mode')==='mascot')?'mascot':'color';
  const theme = localStorage.getItem('cm_theme')||'blue';
  const voice = localStorage.getItem('cm_voice')||'en';
  const dur = parseInt(localStorage.getItem('cm_dur')||'60');
  const diff = localStorage.getItem('cm_diff')||'normal';
  document.body.classList.add('theme-'+theme);
  $('modeTxt').textContent = mode==='color'?'Color':'Mascot';

  // Audio
  let music=parseFloat(localStorage.getItem('cm_music')||'0.18');
  let sfx=parseFloat(localStorage.getItem('cm_sfx')||'0.5');
  let muted=false; $('btnMute').onclick=()=>{muted=!muted; $('btnMute').textContent=muted?'🔇':'🔊';};
  const s={}; ['bg_game','click','coin','yay','error','switch'].forEach(n=>{const a=new Audio('audio/'+n+'.wav');a.loop=(n==='bg_game');s[n]=a;});
  function play(n){ if(muted) return; try{s[n].currentTime=0; s[n].volume = (n==='bg_game'?music:sfx); s[n].play();}catch(_){} }
  window.addEventListener('pointerdown',()=>{ play('bg_game'); }, {once:true});

  // Data
  const COLORS=[{en:'Red',hex:'#ef4444'},{en:'Green',hex:'#22c55e'},{en:'Blue',hex:'#3b82f6'},{en:'Yellow',hex:'#facc15'},{en:'Purple',hex:'#8b5cf6'},{en:'Orange',hex:'#f97316'},{en:'Pink',hex:'#fb7185'},{en:'Cyan',hex:'#06b6d4'},{en:'Lime',hex:'#84cc16'},{en:'Teal',hex:'#14b8a6'}];
  const MASCOTS=[{en:'Lion',emoji:'🦁'},{en:'Monkey',emoji:'🐵'},{en:'Cat',emoji:'🐱'},{en:'Dog',emoji:'🐶'},{en:'Panda',emoji:'🐼'},{en:'Owl',emoji:'🦉'},{en:'Penguin',emoji:'🐧'},{en:'Bunny',emoji:'🐇'}];

  // HUD
  let time=dur, level=1, score=0, best=Number(localStorage.getItem('cm_best_en')||0), pair=null, timer=null, paused=false, streak=0;
  function hud(){ $('level').textContent=level; $('time').textContent=Math.ceil(time); $('score').textContent=score; $('best').textContent=best; }

  function speak(txt){
    const lang=voice; if(lang==='off') return;
    if('speechSynthesis' in window){ const u=new SpeechSynthesisUtterance(txt); u.lang=(lang==='ar'?'ar-SA':'en-US'); window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); }
  }

  function nextRound(){
    if(mode==='color'){
      const w=COLORS[Math.floor(Math.random()*COLORS.length)];
      const match=Math.random()<0.55;
      const c= match ? w : COLORS[Math.floor(Math.random()*COLORS.length)];
      pair={word:w,color=c};
      $('prompt').textContent=w.en.toUpperCase();
      $('board').style.background=c.hex;
      speak(c.en);
    }else{
      const w=MASCOTS[Math.floor(Math.random()*MASCOTS.length)];
      const match=Math.random()<0.55;
      const m= match ? w : MASCOTS[Math.floor(Math.random()*MASCOTS.length)];
      pair={word:w,mascot:m};
      $('prompt').textContent=w.en.toUpperCase();
      $('board').textContent=m.emoji;
      speak(w.en);
    }
  }

  function speed(){ return 1+(level-1)*({easy:0.03,normal:0.06,hard:0.09}[diff]); }
  function tick(){ if(paused) return; time-=speed(); hud(); if(time<=0){ endGame(); } }

  function fb(msg, ok){ const el=$('feedback'); el.textContent=msg; el.style.color=ok?'#22c55e':'#ef4444'; setTimeout(()=>el.textContent='',700); }

  function endGame(){
    paused=true; clearInterval(timer);
    best=Math.max(best,score); localStorage.setItem('cm_best_en', best);
    location.href='index.html'; // back to menu after finish
  }

  function answer(isMatch){
    if(paused||time<=0) return;
    const ok = (mode==='color') ? (pair.word.en===pair.color.en) : (pair.word.emoji===pair.mascot.emoji);
    if(isMatch===ok){ score++; time+=0.5; if(score%10===0) level++; fb('Correct!',true); play('coin'); }
    else { time=Math.max(0,time-1); fb('Wrong!',false); play('error'); }
    hud(); nextRound();
  }

  $('btnYes').onclick=()=>answer(true);
  $('btnNo').onclick=()=>answer(false);
  $('btnRestart').onclick=()=>{ time=dur; level=1; score=0; nextRound(); hud(); };
  window.addEventListener('keydown', e=>{ if(e.code==='ArrowRight'||e.code==='Enter'){answer(true)} if(e.code==='ArrowLeft'){answer(false)} });

  // Start
  nextRound(); hud();
})();