const scenes=[...document.querySelectorAll('.scene')];
function showScene(id){scenes.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('.next').forEach(b=>b.addEventListener('click',()=>showScene(b.dataset.next)));
const gateInput=document.getElementById('secret'), error=document.getElementById('error');
function unlock(){if(gateInput.value.trim().toLowerCase()!=='lotus'){error.textContent='That is not quite it. Try your secret word again ♡';gateInput.focus();return;}error.textContent='';showScene('welcome');startBirthdayMusic();}
document.getElementById('unlock').addEventListener('click',unlock);
gateInput.addEventListener('keydown',e=>{if(e.key==='Enter')unlock();});

const birthdayAudio=document.getElementById('birthdayAudio'), romanticAudio=document.getElementById('romanticAudio');
const musicPill=document.getElementById('musicPill'), musicLabel=document.getElementById('musicLabel'), musicToggle=document.getElementById('musicToggle');
let currentAudio=null, musicPlaying=false;
async function playTrack(track,label){if(currentAudio&&currentAudio!==track){currentAudio.pause();currentAudio.currentTime=0;}currentAudio=track;musicLabel.textContent=label;musicPill.hidden=false;try{await track.play();musicPlaying=true;musicToggle.textContent='Ⅱ';musicToggle.setAttribute('aria-label','Pause music');}catch(e){musicPlaying=false;musicToggle.textContent='▶';musicToggle.setAttribute('aria-label','Play music');musicLabel.textContent=label+' · tap ▶';}}
function startBirthdayMusic(){playTrack(birthdayAudio,'Birthday piano');}
function startRomanticMusic(){playTrack(romanticAudio,'Romantic piano');}
musicToggle.addEventListener('click',async()=>{if(!currentAudio){startBirthdayMusic();return;}if(musicPlaying){currentAudio.pause();musicPlaying=false;musicToggle.textContent='▶';musicToggle.setAttribute('aria-label','Play music');}else{try{await currentAudio.play();musicPlaying=true;musicToggle.textContent='Ⅱ';musicToggle.setAttribute('aria-label','Pause music');}catch(e){musicLabel.textContent='Add the MP3 files to enable music';}}});

const photos=[
 ['assets/memory-01.jpg','My favourite smile.'],
 ['assets/memory-02.jpg','How can someone be this cute?'],
 ['assets/memory-03.jpg','My pretty girl.'],
 ['assets/memory-04.jpg','My favourite view in this universe.'],
 ['assets/memory-05.jpg','That smile is my weakness.'],
 ['assets/memory-06.jpg','My Fitcheck queen. hehe!'],
 ['assets/memory-07.jpg','Forever my favourite person.']
];
const lightbox=document.getElementById('lightbox'), lbImg=document.getElementById('lightboxImage'),lbCap=document.getElementById('lightboxCaption');let photoIndex=0;
function openPhoto(i){photoIndex=i;renderPhoto();lightbox.hidden=false;}
function renderPhoto(){lbImg.src=photos[photoIndex][0];lbCap.textContent=photos[photoIndex][1];}
document.querySelectorAll('.photo-card').forEach(b=>b.addEventListener('click',()=>openPhoto(Number(b.dataset.photo))));
document.getElementById('closeLightbox').addEventListener('click',()=>lightbox.hidden=true);
document.getElementById('prevPhoto').addEventListener('click',()=>{photoIndex=(photoIndex+photos.length-1)%photos.length;renderPhoto();});
document.getElementById('nextPhoto').addEventListener('click',()=>{photoIndex=(photoIndex+1)%photos.length;renderPhoto();});
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.hidden=true;});
document.addEventListener('keydown',e=>{if(e.key==='Escape')lightbox.hidden=true;});

document.querySelectorAll('.note').forEach(n=>n.addEventListener('click',()=>{document.getElementById('noteReveal').textContent=n.dataset.note;}));

const letter=`Hey!!! Darrlliinnn

Thank you for being part of my life, I'm lucky to have you in my life, you're one of my fav person on this universe coz you never judge me by my look you just accept me the way I'm.

You're so beautiful your eyes, your smile, your 'Fitcheck' (fitcheck is an inside joke) your everything.

When I saw you on that video I felt something from my heart  it feels like you're the one like i'm waiting for you to meet, you're cute, kind, understanding and short (hehe) I like the way you speak, breath and walk. you're my everything.

i may not have manythings to give you like you know i'm not that rich by money but i'm rich by heart i'll give my best to give you everything you want.

I can't wait few more years to have you as my life partner but i have to wait for you and trying to get a better job so i can sit in front of you parent and ask for you.

I'll love you till my last breath , happy birthday again to my "Malkin ji' love you!!!`;
const openLetter=document.getElementById('openLetter'),letterPanel=document.getElementById('letterPanel'),letterText=document.getElementById('letterText'),letterContinue=document.getElementById('letterContinue'),showAll=document.getElementById('showAll');
let typingTimer=null,typingDone=false;
function typeLetter(){const words=letter.split(/(\s+)/);let i=0;letterText.innerHTML='';const cursor=document.createElement('span');cursor.className='cursor';letterText.appendChild(cursor);
function step(){if(i>=words.length){cursor.remove();typingDone=true;document.getElementById('letterHint').textContent='Take all the time you need. These words are yours to keep. ♡';letterContinue.hidden=false;showAll.hidden=true;return;}
const node=document.createTextNode(words[i++]);letterText.insertBefore(node,cursor);typingTimer=setTimeout(step,words[i-1].trim()?115:20);}
step();}
openLetter.addEventListener('click',()=>{if(letterPanel.hidden){openLetter.classList.add('open');letterPanel.hidden=false;openLetter.disabled=true;birthdayAudio.pause();startRomanticMusic();typeLetter();letterPanel.scrollIntoView({behavior:'smooth',block:'start'});}});
showAll.addEventListener('click',()=>{clearTimeout(typingTimer);letterText.textContent=letter;typingDone=true;showAll.hidden=true;letterContinue.hidden=false;document.getElementById('letterHint').textContent='Take all the time you need. These words are yours to keep. ♡';});
letterContinue.addEventListener('click',()=>{romanticAudio.pause();romanticAudio.currentTime=0;showScene('final');startBirthdayMusic();});
document.getElementById('restart').addEventListener('click',()=>{birthdayAudio.pause();romanticAudio.pause();birthdayAudio.currentTime=0;romanticAudio.currentTime=0;currentAudio=null;musicPill.hidden=true;gateInput.value='';showScene('gate');});
