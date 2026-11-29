/* ============================================================
  Project: Apology Web - Journey V3.3 Final
  File: script.js - Semua logika / interaksi di sini
  Credit: Built by @hamdandzrpl | github.com/hamdandzrpl
  - Journey 7 stage + localStorage
  - Amplop, surat ketik (tap dimana aja buat ngebut), check-in
  - Tombol Enggak lari, celebration, reset samar
  - Anti-highlight + easter egg credit (tap emoji amplop 5x)
============================================================ */

// ANTI-HIGHLIGHT JS: blokir seleksi teks via drag cursor / long-press, tapi click tetap lolos
document.addEventListener('selectstart', function(e){ e.preventDefault(); });
document.addEventListener('dragstart', function(e){ e.preventDefault(); });
// Long-press di HP kadang tetap muncul menu: tahan 500ms tanpa gerak -> jangan buka context menu di area card
document.addEventListener('contextmenu', function(e){
  if(e.target.closest('.card, .wrap')) e.preventDefault();
});
console.log('%c Made with 💖 by @hamdandzrpl %c github.com/hamdandzrpl ', 'background:#FF4D6D;color:#fff;padding:6px 10px;border-radius:8px 0 0 8px;font-weight:bold', 'background:#2B2B33;color:#fff;padding:6px 10px;border-radius:0 8px 8px 0');
let current=0, reasonIdx=0, noCount=0;
const reasons=[
  {t:'1. Aku Salah', d:'Aku tau kata-kata / sikap aku kemarin bikin kamu sakit hati. Aku gak bermaksud gitu, tapi tetep aja salah.'},
  {t:'2. Aku Sadar', d:'Pas kamu diem, aku baru sadar betapa pentingnya kamu. Sepi banget rasanya tanpa chat dari kamu.'},
  {t:'3. Aku Mau Perbaiki', d:'Aku janji bakal lebih dengerin, lebih sabar, dan gak ngulangin kesalahan yang sama lagi. Boleh ya? 🥺'}
];
const letterText="Hai kamu...\n\nAku tau aku salah, dan aku nulis ini karena aku beneran ngerasa bersalah.\n\nMaaf ya udah bikin kamu kecewa / marah. Kamu itu penting banget buat aku, dan aku gak mau kita jadi jauh cuma gara-gara ini.\n\nMaafin aku ya? 🥺💖";
let typingDone=false, typingTimer=null, typingIdx=0, typingSpeed=28, isFast=false;
function save(){ try{localStorage.setItem('apology-stage', current)}catch(e){} }
function go(n){
  document.querySelectorAll('.stage').forEach(s=>s.classList.remove('active'));
  const el=document.querySelector(`.stage[data-stage="${n}"]`);
  if(el) el.classList.add('active');
  current=n; save();
  const pct=n===0?14:Math.round(((n+1)/7)*100);
  document.getElementById('progressBar').style.width=pct+'%';
  document.getElementById('stepLabel').textContent='STEP '+(n+1)+' / 7';
  if(n===2 && !typingDone && typingIdx===0) startTyping();
  if(n===6) spawnHearts();
  window.scrollTo({top:0,behavior:'smooth'});
}
function openEnvelope(){
  document.getElementById('envelope').classList.add('open');
  document.getElementById('envelopeStage').classList.add('open');
  document.getElementById('envelopeHint').textContent='Tuh kan, isinya manis 💖';
  document.getElementById('btnAfterEnvelope').style.display='block';
  if(navigator.vibrate) navigator.vibrate(60);
}
function startTyping(){
  const target=document.getElementById('typed');
  target.textContent=''; typingIdx=0; isFast=false; typingSpeed=28;
  clearInterval(typingTimer); typingTimer=setInterval(tickTyping, typingSpeed);
}
function tickTyping(){
  const target=document.getElementById('typed');
  if(typingIdx<letterText.length){ target.textContent+=letterText[typingIdx]; typingIdx++; } else { finishTyping(); }
}
function finishTyping(){
  clearInterval(typingTimer); typingDone=true;
  document.getElementById('typed').textContent=letterText;
  document.getElementById('cursor').style.display='none';
  document.getElementById('btnLetterNext').style.display='block';
  document.getElementById('tapHint').textContent='Udah selesai, lanjut yuk 💖';
  document.getElementById('tapHint').classList.remove('fast');
}
document.addEventListener('click', function(e){
  if(current!==2 || typingDone) return;
  if(e.target.closest('#btnLetterNext')) return;
  if(!isFast){ isFast=true; typingSpeed=6; clearInterval(typingTimer); typingTimer=setInterval(tickTyping, typingSpeed);
    const hint=document.getElementById('tapHint'); hint.textContent='⚡ Udah ngebut! Tap lagi buat langsung selesai'; hint.classList.add('fast');
  } else { finishTyping(); }
});
function nextReason(){
  reasonIdx++;
  if(reasonIdx>=reasons.length){ go(4); return; }
  document.getElementById('reasonTitle').textContent=reasons[reasonIdx].t;
  document.getElementById('reasonText').textContent=reasons[reasonIdx].d;
  document.querySelectorAll('.dots span').forEach((d,idx)=>d.classList.toggle('on', idx===reasonIdx));
  if(reasonIdx===reasons.length-1) document.getElementById('btnReason').textContent='Lanjut →';
}
function pickChoice(el){
  document.querySelectorAll('.choice').forEach(c=>c.classList.remove('selected'));
  el.classList.add('selected');
  const fb=document.getElementById('checkinFeedback');
  if(fb){ fb.textContent='Oke, noted. Makasih udah jujur.'; fb.style.color='#FF4D6D'; fb.style.fontWeight='700'; }
  if(navigator.vibrate) navigator.vibrate(20);
}
function spawnHearts(){
  const box=document.getElementById('hearts'); const emojis=['💖','💕','💗','💓','✨','🥰'];
  for(let i=0;i<28;i++){ const s=document.createElement('span'); s.className='heart'; s.textContent=emojis[Math.floor(Math.random()*emojis.length)]; s.style.left=Math.random()*100+'vw'; s.style.fontSize=(18+Math.random()*22)+'px'; s.style.animationDuration=(2.5+Math.random()*1.5)+'s'; s.style.animationDelay=(Math.random()*0.4)+'s'; box.appendChild(s); setTimeout(()=>s.remove(),4500); }
}
function finish(){ go(6); }
const btnNo=document.getElementById('btnNoFinal'); const btnYes=document.getElementById('btnYesFinal'); const finalArea=document.getElementById('finalArea');
const yesTexts=['Maafin 💖','Maafin yaa 🥺','Pliss maafin 🥺💖','Yakin enggak mau? 🥺','Pencet yang pink ajaa 💖'];
const noTexts=['Enggak','Yakin?','Serius?','Beneran?','Gak bisa 🥺'];
function moveNo(){
  noCount=Math.min(noCount+1,4); btnYes.textContent=yesTexts[noCount]; btnNo.textContent=noTexts[noCount];
  btnYes.style.transform=`scale(${1+noCount*0.08})`; if(noCount>=2) btnYes.classList.add('pulse');
  const maxX=finalArea.clientWidth-110, maxY=170, x=Math.random()*Math.max(maxX,10), y=60+Math.random()*maxY;
  btnNo.style.left=x+'px'; btnNo.style.top=y+'px'; btnNo.style.width='110px'; btnNo.style.position='absolute';
  document.getElementById('finalText').textContent='Yah, tombolnya kabur! Kejar dong 😏';
  if(navigator.vibrate) navigator.vibrate(30);
}
btnNo.addEventListener('click', moveNo);
btnNo.addEventListener('touchstart', (e)=>{ e.preventDefault(); moveNo(); }, {passive:false});
btnNo.addEventListener('mouseover', moveNo);
// EASTER EGG CREDIT: tap 💌 5x cepet di halaman pertama
let tapCount=0, tapTimer=null;
document.getElementById('secretHeart').addEventListener('click', ()=>{
  tapCount++; clearTimeout(tapTimer); tapTimer=setTimeout(()=>tapCount=0,1200);
  if(tapCount>=5){ tapCount=0; document.getElementById('creditOverlay').classList.add('open'); spawnHearts(); }
});
// RESET SAMAR
document.getElementById('resetBtn').addEventListener('click', ()=>{ document.getElementById('resetOverlay').classList.add('open'); });
function doReset(){
  try{ localStorage.removeItem('apology-stage'); }catch(e){}
  document.getElementById('resetOverlay').classList.remove('open');
  // Reset semua state biar beneran dari awal
  current=0; reasonIdx=0; noCount=0; typingDone=false; typingIdx=0; isFast=false;
  const env=document.getElementById('envelope'); if(env) env.classList.remove('open');
  const es=document.getElementById('envelopeStage'); if(es) es.classList.remove('open');
  const btnEnv=document.getElementById('btnAfterEnvelope'); if(btnEnv) btnEnv.style.display='none';
  const hintEnv=document.getElementById('envelopeHint'); if(hintEnv) hintEnv.textContent='👆 Tap amplopnya dulu';
  const typed=document.getElementById('typed'); if(typed) typed.textContent='';
  const cursor=document.getElementById('cursor'); if(cursor) cursor.style.display='inline-block';
  const btnLetter=document.getElementById('btnLetterNext'); if(btnLetter) btnLetter.style.display='none';
  const tapHint=document.getElementById('tapHint'); if(tapHint){ tapHint.textContent='👆 Tap dimana aja biar ngetiknya ngebut'; tapHint.classList.remove('fast'); }
  document.getElementById('reasonTitle').textContent=reasons[0].t;
  document.getElementById('reasonText').textContent=reasons[0].d;
  document.querySelectorAll('.dots span').forEach((d,idx)=>d.classList.toggle('on', idx===0));
  document.getElementById('btnReason').textContent='Alasan Berikutnya →';
  document.querySelectorAll('.choice').forEach(c=>c.classList.remove('selected'));
  const fb=document.getElementById('checkinFeedback'); if(fb){ fb.textContent='Pilih salah satu ya, ga ada jawaban yang salah kok.'; fb.style.color=''; fb.style.fontWeight=''; }
  btnYes.style.transform='scale(1)'; btnYes.textContent=yesTexts[0]; btnYes.classList.remove('pulse');
  btnNo.style.transform='scale(1)'; btnNo.textContent=noTexts[0]; btnNo.style.left='0px'; btnNo.style.top='72px'; btnNo.style.width='100%';
  document.getElementById('finalText').textContent='Plis, jangan pencet yang abu-abu. Pencet yang pink aja.';
  go(0);
}
try{ const saved=parseInt(localStorage.getItem('apology-stage')||'0',10); if(saved>0 && saved<6){ go(saved); } }catch(e){}
