export const TEMPLATES = {
  game: {
    simple: {
      name: "Catch the Star",
      thumbnail: "⭐",
      description: "Dark theme catch game with keyboard controls",
      html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Catch the Star</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    background: #0f0f1a;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    min-height: 100vh; color: white;
    font-family: 'Segoe UI', sans-serif;
    user-select: none;
  }
  h1 { font-size: 2rem; margin-bottom: 0.5rem; color: #ffd700; letter-spacing: 2px; }
  .hud { display: flex; gap: 2.5rem; margin-bottom: 0.75rem; font-size: 0.95rem; color: #94a3b8; }
  .hud strong { color: #f1f5f9; }
  canvas { border: 1px solid #2a2a3e; border-radius: 16px; box-shadow: 0 0 40px rgba(124,58,237,0.25); display: block; }
  .hint { margin-top: 0.75rem; color: #475569; font-size: 0.8rem; }
  #playBtn {
    margin-top: 1rem; padding: 0.75rem 2.5rem;
    background: linear-gradient(135deg, #7c3aed, #4f46e5);
    color: white; border: none; border-radius: 999px;
    font-size: 1rem; font-weight: 600; cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
    letter-spacing: 0.5px;
  }
  #playBtn:hover { transform: scale(1.05); box-shadow: 0 0 20px rgba(124,58,237,0.5); }
</style>
</head>
<body>
<h1>⭐ Catch the Star</h1>
<div class="hud">
  <span>Score: <strong id="sc">0</strong></span>
  <span>Lives: <strong id="lv">❤️ ❤️ ❤️</strong></span>
  <span>Best: <strong id="best">0</strong></span>
</div>
<canvas id="c" width="480" height="380"></canvas>
<p class="hint">Use ← → arrow keys or A / D to move</p>
<button id="playBtn" onclick="startGame()">▶ Play</button>
<script>
const c = document.getElementById('c'), ctx = c.getContext('2d');
let score=0,lives=3,best=0,running=false;
let player={x:210,y:350,w:60,h:14,speed:7};
let star={x:240,y:30,r:18,vy:3};
let particles=[];
let keys={};
document.addEventListener('keydown',e=>{keys[e.key]=true;e.preventDefault();});
document.addEventListener('keyup',e=>{keys[e.key]=false;});
function ui(){
  document.getElementById('sc').textContent=score;
  document.getElementById('lv').textContent='❤️ '.repeat(lives).trim()||'💀';
  document.getElementById('best').textContent=best;
}
function startGame(){
  score=0;lives=3;star.vy=3;star.y=30;star.x=240;particles=[];running=true;
  document.getElementById('playBtn').style.display='none';
  ui();loop();
}
function burst(x,y){
  for(let i=0;i<14;i++) particles.push({x,y,vx:(Math.random()-0.5)*7,vy:(Math.random()-0.5)*7,life:1,col:'#ffd700'});
}
function loop(){
  if(!running)return;
  ctx.clearRect(0,0,480,380);
  // grid
  ctx.strokeStyle='rgba(42,42,62,0.5)';ctx.lineWidth=1;
  for(let x=0;x<480;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,380);ctx.stroke();}
  for(let y=0;y<380;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(480,y);ctx.stroke();}
  // input
  if((keys.ArrowLeft||keys.a||keys.A)&&player.x>0) player.x-=player.speed;
  if((keys.ArrowRight||keys.d||keys.D)&&player.x<420) player.x+=player.speed;
  // star
  star.y+=star.vy;
  if(star.y>400){
    lives--;ui();star.y=-30;star.x=Math.random()*440+20;
    if(lives<=0){running=false;gameOver();return;}
  }
  const hit=star.y+star.r>player.y&&star.x>player.x-8&&star.x<player.x+player.w+8;
  if(hit){
    score++;best=Math.max(best,score);
    star.vy=3+score*0.18;burst(star.x,star.y);
    star.y=-30;star.x=Math.random()*440+20;ui();
  }
  // particles
  particles=particles.filter(p=>p.life>0);
  particles.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;p.life-=0.05;
    ctx.globalAlpha=p.life;
    ctx.fillStyle=p.col;ctx.beginPath();ctx.arc(p.x,p.y,4,0,Math.PI*2);ctx.fill();
  });
  ctx.globalAlpha=1;
  // star emoji
  ctx.font='36px serif';ctx.fillText('⭐',star.x-18,star.y+12);
  // player
  const g=ctx.createLinearGradient(player.x,0,player.x+player.w,0);
  g.addColorStop(0,'#7c3aed');g.addColorStop(1,'#06b6d4');
  ctx.fillStyle=g;ctx.shadowColor='#7c3aed';ctx.shadowBlur=18;
  ctx.beginPath();ctx.roundRect(player.x,player.y,player.w,player.h,7);ctx.fill();
  ctx.shadowBlur=0;
  requestAnimationFrame(loop);
}
function gameOver(){
  ctx.fillStyle='rgba(0,0,0,0.75)';ctx.fillRect(0,0,480,380);
  ctx.fillStyle='#ffd700';ctx.font='bold 2.5rem Segoe UI';ctx.textAlign='center';
  ctx.fillText('Game Over!',240,160);
  ctx.fillStyle='#f1f5f9';ctx.font='1.2rem Segoe UI';
  ctx.fillText('Score: '+score,240,210);
  ctx.fillStyle='#94a3b8';ctx.font='1rem Segoe UI';
  ctx.fillText(score>=10?'Amazing! 🎉':score>=5?'Nice try! 🌟':'Keep going!',240,250);
  ctx.textAlign='left';
  const b=document.getElementById('playBtn');b.style.display='block';b.textContent='↺ Play Again';
}
ctx.fillStyle='rgba(124,58,237,0.08)';ctx.fillRect(0,0,480,380);
ctx.font='bold 1.4rem Segoe UI';ctx.fillStyle='#f1f5f9';ctx.textAlign='center';
ctx.fillText('Catch falling stars! ⭐',240,170);
ctx.font='1rem Segoe UI';ctx.fillStyle='#64748b';
ctx.fillText('Press Play to start',240,215);ctx.textAlign='left';
</script>
</body>
</html>`,
    },
    colorful: {
      name: "Rainbow Bounce",
      thumbnail: "",
      description: "Colorful ball-catching arcade game",
      html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Rainbow Bounce</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;}
  body{
    background:linear-gradient(135deg,#1a0533,#0d1b4a,#0a2a1a);
    display:flex;flex-direction:column;align-items:center;justify-content:center;
    min-height:100vh;color:white;font-family:'Segoe UI',sans-serif;user-select:none;
  }
  h1{font-size:2.2rem;margin-bottom:0.5rem;background:linear-gradient(135deg,#ff6b6b,#ffd700,#4facfe);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .hud{display:flex;gap:2rem;margin-bottom:1rem;font-size:1rem;}
  canvas{border-radius:16px;box-shadow:0 0 60px rgba(255,100,255,0.25);}
  #startBtn{margin-top:1rem;padding:0.8rem 2.5rem;background:linear-gradient(135deg,#ff6b6b,#ffd700);color:#1a0533;border:none;border-radius:999px;font-size:1rem;font-weight:700;cursor:pointer;transition:transform 0.15s;}
  #startBtn:hover{transform:scale(1.05);}
</style>
</head>
<body>
<h1> Rainbow Bounce</h1>
<div class="hud"><span>Score: <b id="sc">0</b></span><span>Level: <b id="lv">1</b></span><span>Best: <b id="best">0</b></span></div>
<canvas id="c" width="480" height="400"></canvas>
<button id="startBtn" onclick="startGame()">▶ Play</button>
<script>
const c=document.getElementById('c'),ctx=c.getContext('2d');
const COLS=['#ff6b6b','#ffd700','#4facfe','#00f2fe','#a855f7','#ff9f43','#2ecc71'];
let score=0,level=1,best=0,running=false,balls=[],keys={};
let player={x:210,y:370,w:80,h:14,speed:8,color:'#ffd700'};
document.addEventListener('keydown',e=>{keys[e.key]=true;e.preventDefault();});
document.addEventListener('keyup',e=>{keys[e.key]=false;});
function addBall(){
  balls.push({x:Math.random()*440+20,y:Math.random()*-100-20,r:12+Math.random()*8,vy:2+Math.random()*(level*0.5),color:COLS[Math.floor(Math.random()*COLS.length)]});
}
function startGame(){
  score=0;level=1;balls=[];for(let i=0;i<3;i++)addBall();
  running=true;document.getElementById('startBtn').style.display='none';loop();
}
function loop(){
  if(!running)return;
  ctx.clearRect(0,0,480,400);
  const bg=ctx.createLinearGradient(0,0,480,400);bg.addColorStop(0,'#1a0533');bg.addColorStop(1,'#0a2a1a');
  ctx.fillStyle=bg;ctx.fillRect(0,0,480,400);
  if((keys.ArrowLeft||keys.a)&&player.x>0)player.x-=player.speed;
  if((keys.ArrowRight||keys.d)&&player.x<480-player.w)player.x+=player.speed;
  for(let i=balls.length-1;i>=0;i--){
    const b=balls[i];b.y+=b.vy;
    if(b.y>420){balls.splice(i,1);addBall();if(--lives<=0){running=false;gameOver();return;}}
    const hit=b.y+b.r>player.y&&b.x>player.x-5&&b.x<player.x+player.w+5;
    if(hit){
      balls.splice(i,1);score++;best=Math.max(best,score);
      level=Math.floor(score/5)+1;player.color=b.color;
      document.getElementById('sc').textContent=score;
      document.getElementById('lv').textContent=level;
      document.getElementById('best').textContent=best;
      addBall();if(balls.length<2+Math.floor(level/2))addBall();
      continue;
    }
    const g=ctx.createRadialGradient(b.x-3,b.y-3,1,b.x,b.y,b.r);
    g.addColorStop(0,'white');g.addColorStop(1,b.color);
    ctx.fillStyle=g;ctx.shadowColor=b.color;ctx.shadowBlur=15;
    ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
  }
  ctx.fillStyle=player.color;ctx.shadowColor=player.color;ctx.shadowBlur=20;
  ctx.beginPath();ctx.roundRect(player.x,player.y,player.w,player.h,7);ctx.fill();ctx.shadowBlur=0;
  requestAnimationFrame(loop);
}
let lives=3;
function gameOver(){
  ctx.fillStyle='rgba(0,0,0,0.8)';ctx.fillRect(0,0,480,400);
  ctx.fillStyle='#ffd700';ctx.font='bold 2.5rem Segoe UI';ctx.textAlign='center';
  ctx.fillText('Great run! 🌟',240,160);
  ctx.fillStyle='#f1f5f9';ctx.font='1.2rem Segoe UI';
  ctx.fillText('Score: '+score+' • Level '+level,240,210);ctx.textAlign='left';
  const b=document.getElementById('startBtn');lives=3;b.style.display='block';b.textContent='↺ Play Again';
}
ctx.fillStyle='rgba(255,255,255,0.08)';ctx.font='1.4rem Segoe UI';ctx.textAlign='center';
ctx.fillText('Catch the colored balls! 🌈',240,190);ctx.textAlign='left';
</script>
</body>
</html>`,
    },
    surprise: {
      name: "Space Shooter",
      thumbnail: "🚀",
      description: "Neon space shooter with lasers",
      html: `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Space Shooter</title>
<style>
  *{margin:0;padding:0;box-sizing:border-box;}
  body{background:#050510;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;color:white;font-family:'Segoe UI',sans-serif;user-select:none;}
  h1{font-size:2rem;margin-bottom:0.5rem;color:#00ff88;text-shadow:0 0 20px #00ff88;letter-spacing:3px;}
  .hud{display:flex;gap:2rem;margin-bottom:0.75rem;font-size:0.95rem;color:#64748b;}
  canvas{border-radius:8px;border:1px solid rgba(0,255,136,0.2);box-shadow:0 0 60px rgba(0,255,136,0.15);}
  #startBtn{margin-top:1rem;padding:0.8rem 2.5rem;background:transparent;color:#00ff88;border:2px solid #00ff88;border-radius:8px;font-size:1rem;font-weight:600;cursor:pointer;letter-spacing:2px;transition:all 0.2s;text-transform:uppercase;}
  #startBtn:hover{background:#00ff88;color:#050510;box-shadow:0 0 20px #00ff88;}
</style>
</head>
<body>
<h1>◈ SPACE SHOOTER</h1>
<div class="hud"><span>SCORE: <b id="sc" style="color:#00ff88">0</b></span><span>LIVES: <b id="lv" style="color:#ff4444">3</b></span><span>WAVE: <b id="wv" style="color:#ffd700">1</b></span></div>
<canvas id="c" width="480" height="400"></canvas>
<button id="startBtn" onclick="startGame()">◈ LAUNCH</button>
<script>
const c=document.getElementById('c'),ctx=c.getContext('2d');
let score=0,lives=3,wave=1,running=false,gameStarted=false;
let player={x:215,y:340,w:50,h:40,speed:6};
let bullets=[],enemies=[],stars=[];
let keys={};
let shootCooldown=0;
for(let i=0;i<80;i++) stars.push({x:Math.random()*480,y:Math.random()*400,r:Math.random()*1.5,speed:0.5+Math.random()*1.5});
document.addEventListener('keydown',e=>{keys[e.key]=true;e.preventDefault();});
document.addEventListener('keyup',e=>{keys[e.key]=false;});
function spawnWave(){
  for(let i=0;i<3+wave;i++)
    enemies.push({x:40+i*(480/(3+wave)),y:-30-i*20,w:32,h:24,vy:1+wave*0.3,hp:1});
}
function startGame(){
  score=0;lives=3;wave=1;bullets=[];enemies=[];
  player.x=215;gameStarted=true;running=true;spawnWave();
  document.getElementById('startBtn').style.display='none';
  document.getElementById('sc').textContent=0;document.getElementById('lv').textContent=3;document.getElementById('wv').textContent=1;
  loop();
}
function shoot(){
  if(shootCooldown>0)return;
  bullets.push({x:player.x+25,y:player.y,vy:-9});
  shootCooldown=12;
}
function loop(){
  if(!running)return;
  ctx.clearRect(0,0,480,400);
  ctx.fillStyle='#050510';ctx.fillRect(0,0,480,400);
  // stars
  ctx.fillStyle='white';
  stars.forEach(s=>{s.y+=s.speed;if(s.y>400)s.y=0;ctx.globalAlpha=0.6;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();});
  ctx.globalAlpha=1;
  // input
  if((keys.ArrowLeft||keys.a)&&player.x>0)player.x-=player.speed;
  if((keys.ArrowRight||keys.d)&&player.x<430)player.x+=player.speed;
  if(keys[' ']||keys.ArrowUp)shoot();
  if(shootCooldown>0)shootCooldown--;
  // bullets
  for(let i=bullets.length-1;i>=0;i--){
    const b=bullets[i];b.y+=b.vy;
    if(b.y<-10){bullets.splice(i,1);continue;}
    ctx.fillStyle='#00ff88';ctx.shadowColor='#00ff88';ctx.shadowBlur=10;
    ctx.fillRect(b.x-2,b.y,4,14);ctx.shadowBlur=0;
    for(let j=enemies.length-1;j>=0;j--){
      const e=enemies[j];
      if(b.x>e.x&&b.x<e.x+e.w&&b.y>e.y&&b.y<e.y+e.h){
        enemies.splice(j,1);bullets.splice(i,1);score++;
        document.getElementById('sc').textContent=score;
        if(enemies.length===0){wave++;document.getElementById('wv').textContent=wave;spawnWave();}
        break;
      }
    }
  }
  // enemies
  for(let i=enemies.length-1;i>=0;i--){
    const e=enemies[i];e.y+=e.vy;
    if(e.y>420){lives--;document.getElementById('lv').textContent=lives;enemies.splice(i,1);spawnWave();if(lives<=0){running=false;gameOver();return;}continue;}
    // draw enemy ship
    ctx.fillStyle='#ff4444';ctx.shadowColor='#ff4444';ctx.shadowBlur=12;
    ctx.beginPath();ctx.moveTo(e.x+16,e.y);ctx.lineTo(e.x+32,e.y+24);ctx.lineTo(e.x,e.y+24);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
  }
  // player ship
  ctx.fillStyle='#00ff88';ctx.shadowColor='#00ff88';ctx.shadowBlur=15;
  ctx.beginPath();ctx.moveTo(player.x+25,player.y);ctx.lineTo(player.x+50,player.y+40);ctx.lineTo(player.x,player.y+40);ctx.closePath();ctx.fill();
  ctx.fillStyle='#7c3aed';ctx.fillRect(player.x+18,player.y+15,14,20);ctx.shadowBlur=0;
  requestAnimationFrame(loop);
}
function gameOver(){
  ctx.fillStyle='rgba(0,0,0,0.85)';ctx.fillRect(0,0,480,400);
  ctx.fillStyle='#ff4444';ctx.font='bold 2.5rem Segoe UI';ctx.textAlign='center';ctx.shadowColor='#ff4444';ctx.shadowBlur=20;
  ctx.fillText('GAME OVER',240,170);ctx.shadowBlur=0;
  ctx.fillStyle='#f1f5f9';ctx.font='1.2rem Segoe UI';ctx.fillText('Score: '+score,240,220);ctx.textAlign='left';
  const b=document.getElementById('startBtn');b.style.display='block';b.textContent='↺ RETRY';
}
ctx.fillStyle='rgba(0,255,136,0.1)';ctx.fillRect(0,0,480,400);
ctx.fillStyle='#00ff88';ctx.shadowColor='#00ff88';ctx.shadowBlur=10;ctx.font='1.3rem Segoe UI';ctx.textAlign='center';
ctx.fillText('◈ SPACE SHOOTER ◈',240,180);ctx.shadowBlur=0;
ctx.fillStyle='rgba(255,255,255,0.4)';ctx.font='0.9rem Segoe UI';
ctx.fillText('← → to move  |  Space to shoot',240,225);ctx.textAlign='left';
</script>
</body>
</html>`,
    },
  },

  website: {
    simple: {
      name: "About Me",
      thumbnail: "👤",
      description: "Clean personal profile page",
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>About Me</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', sans-serif;
      background: #f0f4ff;
      color: #1a1a2e;
    }

    .hero {
      background: #667eea;
      color: white;
      text-align: center;
      padding: 5rem 2rem 7rem;
    }

    .avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.25);
      margin: 0 auto 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3rem;
      border: 3px solid rgba(255, 255, 255, 0.4);
    }

    .hero h1 {
      font-size: 2.8rem;
      font-weight: 800;
    }

    .hero p {
      opacity: 0.9;
      margin-top: 0.5rem;
      font-size: 1.1rem;
    }

    .container {
      max-width: 800px;
      margin: -3rem auto 0;
      padding: 0 1.5rem;
      position: relative;
      z-index: 1;
    }

    .card {
      background: white;
      border-radius: 20px;
      padding: 2rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 4px 20px rgba(102, 126, 234, 0.1);
      border: 1px solid rgba(102, 126, 234, 0.1);
    }

    .card h2 {
      color: #667eea;
      margin-bottom: 1rem;
      font-size: 1.2rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .card p {
      color: #555;
      line-height: 1.7;
    }

    .skills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin-top: 0.5rem;
    }

    .skill {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 0.35rem 1rem;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 500;
    }

    .hobbies {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-top: 0.5rem;
    }

    .hobby {
      text-align: center;
      padding: 1.5rem 1rem;
      border-radius: 16px;
      background: #f8f9ff;
      border: 1px solid rgba(102, 126, 234, 0.15);
      transition: transform 0.2s;
    }

    .hobby:hover {
      transform: translateY(-4px);
    }

    .hobby .icon {
      font-size: 2rem;
    }

    .hobby p {
      font-size: 0.8rem;
      color: #888;
      margin-top: 0.4rem;
    }

    footer {
      text-align: center;
      padding: 2rem;
      color: #aaa;
      font-size: 0.85rem;
    }
  </style>
</head>

<body>
  <div class="hero">
    <div class="avatar">👤</div>
    <h1>Hi, I'm Alex!</h1>
    <p>I'm 12 years old — I love coding, gaming, and being creative</p>
  </div>

  <div class="container">
    <div class="card">
      <h2>👋 About Me</h2>
      <p>
        Hey there! I built this website with HelloBuildIt. I'm learning to code
        and I think it's the coolest superpower. I want to build games, apps,
        and maybe even robots someday!
      </p>
    </div>

    <div class="card">
      <h2>⚡ My Skills</h2>
      <div class="skills">
        <span class="skill">🎨 Drawing</span>
        <span class="skill">🎮 Gaming</span>
        <span class="skill">💻 Coding</span>
        <span class="skill">📚 Reading</span>
        <span class="skill">🎵 Music</span>
        <span class="skill">🔭 Science</span>
      </div>
    </div>

    <div class="card">
      <h2>🌟 My Hobbies</h2>
      <div class="hobbies">
        <div class="hobby">
          <div class="icon">🎮</div>
          <p>Gaming</p>
        </div>
        <div class="hobby">
          <div class="icon">🎨</div>
          <p>Drawing</p>
        </div>
        <div class="hobby">
          <div class="icon">🚀</div>
          <p>Space</p>
        </div>
        <div class="hobby">
          <div class="icon">🐱</div>
          <p>Cats</p>
        </div>
        <div class="hobby">
          <div class="icon">🎵</div>
          <p>Music</p>
        </div>
        <div class="hobby">
          <div class="icon">📖</div>
          <p>Reading</p>
        </div>
      </div>
    </div>
  </div>

  <footer>Made with ❤️ using HelloBuildIt</footer>
</body>
</html>`,
    },
    colorful: {
      name: "Colorful Portfolio",
      thumbnail: "🎨",
      description: "Vibrant multi-color portfolio site",
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Colorful Portfolio</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', sans-serif;
      background: #fff;
      overflow-x: hidden;
    }

    .hero {
      background: linear-gradient(135deg, #ff6b6b, #ffd700, #4facfe, #00f2fe);
      background-size: 300% 300%;
      animation: gradient 5s ease infinite;
      color: white;
      text-align: center;
      padding: 5rem 2rem;
    }

    @keyframes gradient {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .avatar {
      width: 110px;
      height: 110px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.3);
      margin: 0 auto 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3.5rem;
      border: 4px solid white;
      box-shadow: 0 0 30px rgba(255, 255, 255, 0.5);
    }

    .hero h1 {
      font-size: 3rem;
      font-weight: 900;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
    }

    .hero p {
      font-size: 1.1rem;
      opacity: 0.95;
      margin-top: 0.5rem;
    }

    section {
      padding: 3rem 2rem;
      max-width: 900px;
      margin: 0 auto;
    }

    h2 {
      font-size: 2rem;
      font-weight: 800;
      margin-bottom: 1.5rem;
      text-align: center;
    }

    .projects {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }

    .project {
      border-radius: 20px;
      padding: 2rem;
      color: white;
      font-weight: 600;
      font-size: 1.1rem;
      min-height: 120px;
      display: flex;
      align-items: flex-end;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .project:hover {
      transform: scale(1.03);
    }

    .p1 { background: linear-gradient(135deg, #ff6b6b, #ee5a24); }
    .p2 { background: linear-gradient(135deg, #a855f7, #6c5ce7); }
    .p3 { background: linear-gradient(135deg, #00b894, #00cec9); }
    .p4 { background: linear-gradient(135deg, #fdcb6e, #e17055); }

    .facts {
      display: flex;
      justify-content: center;
      gap: 3rem;
      text-align: center;
    }

    .fact .num {
      font-size: 3rem;
      font-weight: 900;
      background: linear-gradient(135deg, #ff6b6b, #a855f7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .fact .label {
      color: #666;
      font-size: 0.9rem;
      margin-top: 0.25rem;
    }

    footer {
      background: #1a1a2e;
      color: white;
      text-align: center;
      padding: 2rem;
    }
  </style>
</head>

<body>
  <div class="hero">
    <div class="avatar">🌟</div>
    <h1>Hey, I'm John!</h1>
    <p>Creator • Coder • Dreamer</p>
  </div>

  <section>
    <h2 style="background: linear-gradient(135deg, #ff6b6b, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
      My Projects
    </h2>

    <div class="projects">
      <div class="project p1">
        🎮 Catch the Star<br>
        <small style="font-weight: 400; opacity: 0.8;">My first game!</small>
      </div>

      <div class="project p2">
        🌐 This Website<br>
        <small style="font-weight: 400; opacity: 0.8;">Built with code</small>
      </div>

      <div class="project p3">
        🎨 Drawing App<br>
        <small style="font-weight: 400; opacity: 0.8;">For creative days</small>
      </div>

      <div class="project p4">
        🚀 Coming Soon<br>
        <small style="font-weight: 400; opacity: 0.8;">Next big thing</small>
      </div>
    </div>
  </section>

  <section>
    <h2>Fun Facts</h2>

    <div class="facts">
      <div class="fact">
        <div class="num">42</div>
        <div class="label">Projects built</div>
      </div>

      <div class="fact">
        <div class="num">5</div>
        <div class="label">Fav languages</div>
      </div>

      <div class="fact">
        <div class="num">∞</div>
        <div class="label">Ideas in head</div>
      </div>
    </div>
  </section>

  <footer>Made with ❤️ using HelloBuildIt</footer>
</body>
</html>`,
    },
    surprise: {
      name: "Neon Profile",
      thumbnail: "⚡",
      description: "Glowing neon dark-mode site",
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Neon Profile</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', sans-serif;
      background: #050510;
      color: white;
      min-height: 100vh;
    }

    .hero {
      text-align: center;
      padding: 5rem 2rem;
      position: relative;
      overflow: hidden;
    }

    .hero::before {
      content: '';
      position: absolute;
      top: -50%;
      left: -50%;
      width: 200%;
      height: 200%;
      background: radial-gradient(
        ellipse at center,
        rgba(124, 58, 237, 0.15) 0%,
        transparent 70%
      );
      animation: pulse 4s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.1); }
    }

    .avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: linear-gradient(135deg, #7c3aed, #06b6d4);
      margin: 0 auto 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3.5rem;
      box-shadow:
        0 0 40px rgba(124, 58, 237, 0.6),
        0 0 80px rgba(124, 58, 237, 0.3);
      position: relative;
      z-index: 1;
    }

    h1 {
      font-size: 3rem;
      font-weight: 900;
      background: linear-gradient(135deg, #7c3aed, #06b6d4);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      position: relative;
      z-index: 1;
    }

    .tagline {
      color: #64748b;
      margin-top: 0.5rem;
      font-size: 1.1rem;
      letter-spacing: 2px;
      text-transform: uppercase;
      position: relative;
      z-index: 1;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
      max-width: 900px;
      margin: 3rem auto;
      padding: 0 2rem;
    }

    .card {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 20px;
      padding: 2rem;
      text-align: center;
      transition: all 0.3s;
      cursor: default;
    }

    .card:hover {
      background: rgba(124, 58, 237, 0.1);
      border-color: rgba(124, 58, 237, 0.4);
      transform: translateY(-4px);
      box-shadow: 0 0 30px rgba(124, 58, 237, 0.2);
    }

    .card .icon {
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .card h3 {
      font-size: 1rem;
      font-weight: 600;
      color: #a855f7;
    }

    .card p {
      font-size: 0.85rem;
      color: #64748b;
      margin-top: 0.4rem;
    }

    .neon-bar {
      height: 2px;
      background: linear-gradient(135deg, #7c3aed, #06b6d4);
      margin: 3rem 0;
    }

    .bio {
      max-width: 600px;
      margin: 0 auto;
      padding: 0 2rem 3rem;
      text-align: center;
      color: #94a3b8;
      line-height: 1.8;
      font-size: 1.05rem;
    }

    footer {
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      padding: 1.5rem;
      text-align: center;
      color: #475569;
      font-size: 0.85rem;
    }
  </style>
</head>

<body>
  <div class="hero">
    <div class="avatar">⚡</div>
    <h1>ALEX NOVA</h1>
    <p class="tagline">Builder • Thinker • Creator</p>
  </div>

  <div class="neon-bar"></div>

  <div class="bio">
    I build things that didn't exist before. From games to websites, I'm always
    creating something new. Currently learning to code and absolutely loving it.
  </div>

  <div class="grid">
    <div class="card"><div class="icon">🎮</div><h3>Game Dev</h3><p>Building fun stuff people can play</p></div>
    <div class="card"><div class="icon">🎨</div><h3>Design</h3><p>Making things look amazing</p></div>
    <div class="card"><div class="icon">💻</div><h3>Coding</h3><p>Turning ideas into reality</p></div>
    <div class="card"><div class="icon">🚀</div><h3>Dreamer</h3><p>Always thinking bigger</p></div>
    <div class="card"><div class="icon">🎵</div><h3>Music</h3><p>Creative fuel for the brain</p></div>
    <div class="card"><div class="icon">🔭</div><h3>Explorer</h3><p>Learning something new daily</p></div>
  </div>

  <footer>Built with HelloBuildIt ✨</footer>
</body>
</html>`,
    },
  },
};

export function getTemplate(type, style) {
  return TEMPLATES[type]?.[style] || TEMPLATES.game.simple;
}

export function getAllTemplates() {
  return [
    TEMPLATES.game.simple,
    TEMPLATES.game.colorful,
    TEMPLATES.game.surprise,
    TEMPLATES.website.simple,
    TEMPLATES.website.colorful,
    TEMPLATES.website.surprise,
  ];
}
