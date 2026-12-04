// SONORA — beginner-friendly project: plain JavaScript, Canvas and Web Audio API.
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const worlds = [
  {name:"Pop Planet",genre:"Pop",level:1,difficulty:"Beginner",reward:100,icon:"♫",desc:"Your first musical world! Discover bright melodies, catchy hooks and cheerful sounds."},
  {name:"Classical Clouds",genre:"Classical",level:2,difficulty:"Easy",reward:150,icon:"❋",desc:"Float through a peaceful sky of piano, strings and timeless melodies."},
  {name:"Rock Ridge",genre:"Rock",level:3,difficulty:"Medium",reward:200,icon:"⚡",desc:"Climb the glowing cliffs where powerful guitar riffs shake the stars."},
  {name:"Neon Nebula",genre:"Electronic",level:4,difficulty:"Medium",reward:250,icon:"✦",desc:"Enter a futuristic world of synth waves, pulsing lights and electronic beats."},
  {name:"Fusion Kingdom",genre:"Fusion",level:5,difficulty:"Challenge",reward:300,icon:"☯",desc:"The final realm blends musical traditions into one extraordinary universe."}
];
const quests = [
  {id:"visit",icon:"☄",title:"First steps in the galaxy",desc:"Explore Pop Planet and begin your journey.",xp:50,button:"Explore Galaxy"},
  {id:"song",icon:"♫",title:"Bring a song to life",desc:"Upload and play an audio track in SongVerse.",xp:50,button:"Open SongVerse"},
  {id:"style",icon:"✧",title:"Create your signature style",desc:"Save a visual style in BeatCraft Studio.",xp:75,button:"Open BeatCraft"},
  {id:"classical",icon:"❋",title:"Clouds of melody",desc:"Unlock Classical Clouds by completing the first three quests.",xp:100,button:"Unlock next world"},
  {id:"fusion",icon:"☯",title:"Become a music explorer",desc:"Reach the final realm and complete your first five quests.",xp:150,button:"View progress"}
];
const defaultState = {xp:0,completed:[],worlds:[],selectedWorld:0,style:"orbs",color:"#a78bfa",speed:5,particles:60};
let state = loadState();
function loadState(){try{return {...defaultState,...JSON.parse(localStorage.getItem("sonoraSave")||"{}")}}catch(e){return {...defaultState}}}
function saveState(){localStorage.setItem("sonoraSave",JSON.stringify(state));updateProgress()}
function levelFromXp(xp){if(xp>=425)return 5;if(xp>=250)return 4;if(xp>=150)return 3;if(xp>=50)return 2;return 1}
function unlockedCount(){return Math.min(5,levelFromXp(state.xp))}
function updateProgress(){
  const level=levelFromXp(state.xp),done=state.completed.length;
  $("#levelLabel").textContent="Level "+level;$("#xpLabel").textContent=state.xp+" XP";
  $("#homeXp").textContent=state.xp;$("#homeWorlds").textContent=state.worlds.length+"/5";$("#homeQuests").textContent=done+"/5";
  $("#questXp").textContent=state.xp+" XP";$("#questLevel").textContent="Level "+level;$("#questDone").textContent=done+" / 5";
  renderLevels();renderGalaxy();renderQuests();
}
function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2500)}
function navigate(page){$$(".page").forEach(p=>p.classList.toggle("active",p.id===page));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$(".main-nav").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(page==="songverse")startVisualizer();if(page==="beatcraft")startStudio()}
document.addEventListener("click",e=>{const nav=e.target.closest("[data-page]");if(nav){navigate(nav.dataset.page);return}const feature=e.target.closest(".feature-card");if(feature)navigate(feature.dataset.page)});
$("#menuToggle").addEventListener("click",()=>$(".main-nav").classList.toggle("open"));
function renderLevels(){
  const level=levelFromXp(state.xp);
  $("#levelTrack").innerHTML=worlds.map((w,i)=>`<div class="level-card" style="--glow:${["#d77acb","#80c7ff","#ff9b7b","#8e8bff","#f5c47c"][i]}"><div class="level-number">LEVEL 0${w.level}</div><div class="level-symbol">${w.icon}</div><h3>${w.name}</h3><p>${i<level?"Unlocked":"Complete quests to unlock"}</p></div>`).join("");
  $("#levelGuide").innerHTML=worlds.map((w,i)=>`<div class="guide-row ${level===w.level?"current":""}"><span class="guide-num">${i<level?"✓":w.level}</span><span><b>${w.name}</b><br><small>${w.genre} music · ${w.difficulty}</small></span><small>${i<level?"UNLOCKED":i===level?"CURRENT":"LOCKED"}</small></div>`).join("");
}
function renderGalaxy(){
  $$(".world-island").forEach((button,i)=>{const open=i<unlockedCount();button.classList.toggle("locked",!open);button.classList.toggle("unlocked",open)});
  const w=worlds[state.selectedWorld],open=state.selectedWorld<unlockedCount();
  $("#worldPanel").innerHTML=`<div class="panel-kicker">${open?"AVAILABLE DESTINATION":"LOCKED DESTINATION"}</div><div class="world-panel-icon">${w.icon}</div><h2>${w.name}</h2><p>${open?w.desc:"Complete more quests and earn XP to unlock this magical music world."}</p><div class="world-detail"><span>Genre</span><b>${w.genre}</b></div><div class="world-detail"><span>Difficulty</span><b>${w.difficulty}</b></div><div class="world-detail"><span>Reward</span><b>${w.reward} XP</b></div><button class="btn btn-primary full" id="exploreWorld" ${open?"":"disabled"}>${open?"Explore this world ↗":"🔒 Keep exploring"}</button><p class="tiny-note">${open?"Discover the island and claim its exploration reward.":"Unlock requirement: reach Level "+w.level+"."}</p>`;
  $("#exploreWorld").addEventListener("click",()=>{if(!state.worlds.includes(w.level)){state.worlds.push(w.level);state.xp+=w.reward;saveState();showToast(w.name+" explored! +"+w.reward+" XP")}else showToast("You have already explored this world!");});
}
$$(".world-island").forEach((button)=>button.addEventListener("click",()=>{state.selectedWorld=Number(button.dataset.world);renderGalaxy();}));
function renderQuests(){
  $("#questList").innerHTML=quests.map(q=>{const done=state.completed.includes(q.id);return `<div class="quest-item ${done?"completed":""}"><div class="quest-icon">${done?"✓":q.icon}</div><div class="quest-info"><h3>${q.title}</h3><p>${q.desc}</p></div><span class="quest-reward">+${q.xp} XP</span><button data-quest="${q.id}" ${done?"disabled":""}>${done?"Completed":q.button}</button></div>`}).join("");
  $$("[data-quest]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.quest;if(id==="visit"){navigate("galaxy");showToast("Choose Pop Planet to explore!")}else if(id==="song"){navigate("songverse")}else if(id==="style"){navigate("beatcraft")}else if(id==="classical"){if(state.completed.length>=3){completeQuest(id)}else showToast("Complete the first three quests first.")}else{if(state.completed.length>=4){completeQuest(id)}else showToast("Keep completing your quests!")}}));
}
function completeQuest(id){if(state.completed.includes(id))return;const q=quests.find(x=>x.id===id);state.completed.push(id);state.xp+=q.xp;saveState();showToast("Quest completed! +"+q.xp+" XP")}
$("#songQuest").addEventListener("click",()=>{if(!$("#audio").src){showToast("Upload a song and press play first.");return}completeQuest("song")});
$("#saveStyle").addEventListener("click",()=>completeQuest("style"));

// SongVerse: local audio file + Web Audio frequency analysis.
const audio=$("#audio"),visualCanvas=$("#visualizer"),vctx=visualCanvas.getContext("2d");
let audioContext=null,analyser=null,frequencyData=null,sourceNode=null,visualFrame=null;
$("#audioFile").addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;audio.src=URL.createObjectURL(file);$("#songTitle").textContent=file.name.replace(/\.[^/.]+$/,"");$("#songSubtitle").textContent="Your personal soundtrack";$("#trackName").textContent=file.name;$("#audioStatus").textContent="Ready to play ✦";showToast("Your song is ready. Press play!")});
audio.addEventListener("play",()=>{setupAudio();startVisualizer();$("#audioStatus").textContent="Sound universe active ✦"});
audio.addEventListener("pause",()=>{$("#audioStatus").textContent="Music paused"});
function setupAudio(){if(audioContext)return;try{audioContext=new(window.AudioContext||window.webkitAudioContext)();analyser=audioContext.createAnalyser();analyser.fftSize=256;frequencyData=new Uint8Array(analyser.frequencyBinCount);sourceNode=audioContext.createMediaElementSource(audio);sourceNode.connect(analyser);analyser.connect(audioContext.destination)}catch(e){$("#audioStatus").textContent="Visualizer unavailable in this browser"}}
function drawCosmic(ctx,w,h,time,data,color,style="orbs",count=60,speed=5){
  ctx.clearRect(0,0,w,h);const bg=ctx.createRadialGradient(w*.5,h*.45,10,w*.5,h*.5,w*.7);bg.addColorStop(0,"#30245f");bg.addColorStop(1,"#0b0b24");ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  const energy=data?data.reduce((a,b)=>a+b,0)/data.length/255:0.13;
  // background stars
  for(let i=0;i<75;i++){const x=(i*137.7)%w,y=(i*83.3)%h;ctx.globalAlpha=.25+.45*Math.sin(time*.001+i);ctx.fillStyle="#e8dfff";ctx.fillRect(x,y,1.5,1.5)}ctx.globalAlpha=1;
  const cx=w/2,cy=h/2;
  if(style==="rings"){for(let i=0;i<7;i++){const val=data?data[i*5]||0:0;const r=50+i*24+val*.28+Math.sin(time*.001*speed+i)*5;ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.strokeStyle=color;ctx.globalAlpha=.18+i*.075;ctx.lineWidth=2+i*.3;ctx.stroke()}}
  else if(style==="stars"){for(let i=0;i<count;i++){const angle=i*2.399+time*.0002*speed;const radius=35+((i*37+time*.025*speed)%Math.min(w,h)*.42);const x=cx+Math.cos(angle)*radius,y=cy+Math.sin(angle)*radius;const d=data?data[i%data.length]/255:energy;ctx.beginPath();ctx.arc(x,y,1.5+d*5,0,Math.PI*2);ctx.fillStyle=color;ctx.globalAlpha=.3+d*.7;ctx.fill()}}
  else{for(let i=0;i<count;i++){const angle=i*2.399+time*.00012*speed;const base=45+(i%9)*14;const d=data?data[i%data.length]/255:energy;const radius=base+d*90+Math.sin(time*.001*speed+i)*8;const x=cx+Math.cos(angle)*radius,y=cy+Math.sin(angle)*radius;const size=2+d*7;ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fillStyle=color;ctx.globalAlpha=.25+d*.65;ctx.shadowBlur=14;ctx.shadowColor=color;ctx.fill();ctx.shadowBlur=0}}
  ctx.globalAlpha=1;const pulse=1+energy*.18+Math.sin(time*.002)*.025;const core=35*pulse;const g=ctx.createRadialGradient(cx-core*.3,cy-core*.3,2,cx,cy,core*2.3);g.addColorStop(0,"#fff0ff");g.addColorStop(.25,color);g.addColorStop(1,"#6247a9");ctx.beginPath();ctx.arc(cx,cy,core,0,Math.PI*2);ctx.fillStyle=g;ctx.shadowBlur=40;ctx.shadowColor=color;ctx.fill();ctx.shadowBlur=0;
  ctx.fillStyle="#fff";ctx.font="bold 25px sans-serif";ctx.textAlign="center";ctx.fillText("♫",cx,cy+9);
}
function startVisualizer(){if(visualFrame)return;const loop=(time)=>{let data=null;if(analyser){analyser.getByteFrequencyData(frequencyData);data=frequencyData}drawCosmic(vctx,visualCanvas.width,visualCanvas.height,time,data,state.color,state.style,state.particles,state.speed);visualFrame=requestAnimationFrame(loop)};visualFrame=requestAnimationFrame(loop)}

// BeatCraft preview uses the same animation engine with adjustable settings.
const studioCanvas=$("#studioCanvas"),sctx=studioCanvas.getContext("2d");let studioFrame=null;
function startStudio(){if(studioFrame)return;const loop=(time)=>{drawCosmic(sctx,studioCanvas.width,studioCanvas.height,time,null,state.color,state.style,state.particles,state.speed);studioFrame=requestAnimationFrame(loop)};studioFrame=requestAnimationFrame(loop)}
$$(".style-choice").forEach(b=>b.addEventListener("click",()=>{$$(".style-choice").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");state.style=b.dataset.style;$("#visualModeLabel").textContent=b.textContent.trim();saveState()}));
$$(".swatch").forEach(b=>b.addEventListener("click",()=>{$$(".swatch").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");state.color=b.dataset.color;saveState()}));
$("#motionRange").addEventListener("input",e=>{state.speed=Number(e.target.value);$("#motionValue").textContent=state.speed;});
$("#particleRange").addEventListener("input",e=>{state.particles=Number(e.target.value);$("#particleValue").textContent=state.particles;});
function init(){ $("#motionRange").value=state.speed;$("#motionValue").textContent=state.speed;$("#particleRange").value=state.particles;$("#particleValue").textContent=state.particles;$$(".style-choice").forEach(b=>b.classList.toggle("selected",b.dataset.style===state.style));$$(".swatch").forEach(b=>b.classList.toggle("selected",b.dataset.color===state.color));updateProgress();startVisualizer();startStudio();}
init();
