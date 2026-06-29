// O'yinlar Ma'lumotlar Bazasi (20 ta Tinchlantiruvchi O'yin)
const gamesData = [
    { id: 1, name: "1. Pop It (Pufakchalar)", desc: "Pufakchalarni bosib yoring va dam oling." },
    { id: 2, name: "2. Rangli Sharlar", desc: "Ekranga teging va rang-barang kengayuvchi sharlar yarating." },
    { id: 3, name: "3. Zen Chizgich", desc: "Barmog'ingiz bilan ekranda chiroyli rangli chiziqlar chizing." },
    { id: 4, name: "4. Fidget Spinner", desc: "Ekranni siljitish (swipe) orqali spinnerni aylantiring." },
    { id: 5, name: "5. Yomg'ir Simulyatori", desc: "Ekranga urilayotgan yomg'ir tomchilarini tomosha qiling." },
    { id: 6, name: "6. Gravitatsiya Qumu", desc: "Ekranni bosib turing va oqayotgan rangli qumlarni hosil qiling." },
    { id: 7, name: "7. Suv To'lqini", desc: "Suv yuzasiga teging va to'lqinlar hosil qiling." },
    { id: 8, name: "8. Nafas Mashqi", desc: "Kengayib-torayuvchi doira bilan birga nafas oling va chiqaring." },
    { id: 9, name: "9. Musiqa Bloklari", desc: "Har bir bosgan blokingiz yoqimli ovoz/vizual ohang beradi." },
    { id: 10, name: "10. Kosmik Yulduzlar", desc: "Cheksiz kosmos bo'ylab uchayotgan yulduzlar oqimi." },
    { id: 11, name: "11. Rangli Slayder", desc: "Slayderlarni surib ekranning tinchlantiruvchi ranglarini o'zgartiring." },
    { id: 12, name: "12. Neor Chiziqlar", desc: "Teging va qorong'ulikda chiroyli neon nurlarini chaqnab ketishini ko'ring." },
    { id: 13, name: "13. Bloklarni Surish", desc: "Kvadratlarni maydonda erkin va maqsadsiz surib yuring." },
    { id: 14, name: "14. Fireworks (Mushakbozlik)", desc: "Ekranga har safar teginganda sokin mushaklar otiladi." },
    { id: 15, name: "15. Magnit Sharchalar", desc: "Barmog'ingiz ortidan ergashuvchi sharchalar to'plami." },
    { id: 16, name: "16. Oddiy Kliker", desc: "Sokin hisoblagich, shunchaki bosing va raqamlar ortishini kuzating." },
    { id: 17, name: "17. Kaleidoskop", desc: "Chizgan chizig'ingiz simmetrik tarzda ko'payib go'zal naqsh hosil qiladi." },
    { id: 18, name: "18. Sekin Qor yog'ishi", desc: "Sokin va sokin yog'ayotgan qor parchalari muhiti." },
    { id: 19, name: "19. Stress To'pi", desc: "Ekrondagi yumshoq to'pni bosib uni siqing va u yana o'z holiga qaytadi." },
    { id: 20, name: "20. Cheksiz Mandala", desc: "Doimiy ravishda o'zgarib turuvchi geometrik tinchlantiruvchi shakllar." }
];

// Asosiy o'zgaruvchilar
const htmlRoot = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle');
const sidebar = document.getElementById('sidebar');
const menuTrigger = document.getElementById('menu-trigger');
const gamesListContainer = document.getElementById('games-list');
const gameTitleDisplay = document.getElementById('game-title-display');
const gameInstruction = document.getElementById('game-instruction');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const htmlUi = document.getElementById('html-game-ui');

let currentGameId = 1;
let animationFrameId = null;
let gameObjects = []; // Har bir o'yin obyektlari uchun
let customVariables = {}; // Spinner tezligi, nafas o'lchami va h.k.

// Canvas o'lchamini moslashtirish funksiyasi
function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// --- Dark / Light Mode Tizimi ---
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlRoot.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        htmlRoot.setAttribute('data-theme', 'light');
        themeToggleBtn.textContent = "🌙 Dark Mode";
    } else {
        htmlRoot.setAttribute('data-theme', 'dark');
        themeToggleBtn.textContent = "☀️ Light Mode";
    }
    // Rang o'zgarganda o'yin elementlari qayta ranglanishi uchun joriy o'yinni yangilaymiz
    loadGame(currentGameId);
});

// --- Mobil Menyu ochib-yopish ---
menuTrigger.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

// --- Menyuni dinamik yaratish ---
function initMenu() {
    gamesData.forEach(game => {
        const li = document.createElement('li');
        li.textContent = game.name;
        li.dataset.id = game.id;
        if(game.id === 1) li.classList.add('active');
        
        li.addEventListener('click', () => {
            document.querySelectorAll('#games-list li').forEach(el => el.classList.remove('active'));
            li.classList.add('active');
            sidebar.classList.remove('open'); // Mobil menyuni yopish
            loadGame(game.id);
        });
        gamesListContainer.appendChild(li);
    });
}

// --- O'YINLAR MOTORINI BOSHQARISH ---
function loadGame(id) {
    currentGameId = id;
    const game = gamesData.find(g => g.id === id);
    gameTitleDisplay.textContent = game.name;
    gameInstruction.textContent = game.desc;

    // Oldingi o'yin animatsiyasini to'xtatish va tozalash
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    htmlUi.innerHTML = "";
    htmlUi.style.display = "none";
    canvas.style.display = "block";
    gameObjects = [];
    customVariables = {};

    // Yangi o'yinni yuklash switch orqali
    switch(id) {
        case 1: initPopIt(); break;
        case 2: initColorBubbles(); break;
        case 3: initZenDrawer(); break;
        case 4: initFidgetSpinner(); break;
        case 5: initRainSimulator(); break;
        case 6: initSandGravity(); break;
        case 7: initWaterRipple(); break;
        case 8: initBreathing(); break;
        case 9: initMusicBlocks(); break;
        case 10: initCosmosStars(); break;
        case 11: initColorSlider(); break;
        case 12: initNeonLines(); break;
        case 13: initPushBlocks(); break;
        case 14: initFireworks(); break;
        case 15: initMagneticBalls(); break;
        case 16: initSimpleClicker(); break;
        case 17: initKaleidoscope(); break;
        case 18: initSnowfall(); break;
        case 19: initStressBall(); break;
        case 20: initMandala(); break;
    }
}

// --- SICHQONCHA VA TOUCH (TEGINISH) KOORDINATALARI ---
function getEventPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
        x: clientX - rect.left,
        y: clientY - rect.top
    };
}

// ==========================================
// 20 TA O'YINNING INDIVIDUAL KODLARI
// ==========================================

// 1. Pop It Game
function initPopIt() {
    canvas.style.display = "none";
    htmlUi.style.display = "flex";
    for (let i = 0; i < 24; i++) {
        const btn = document.createElement('button');
        btn.className = "pop-button";
        btn.addEventListener('click', () => {
            btn.classList.toggle('popped');
            // Qayta tiklanish effekti miltillab turishi uchun
            setTimeout(() => { if(btn.classList.contains('popped')) btn.classList.remove('popped'); }, 2000);
        });
        htmlUi.appendChild(btn);
    }
}

// 2. Color Bubbles
function initColorBubbles() {
    function handleAction(e) {
        const pos = getEventPos(e);
        gameObjects.push({ x: pos.x, y: pos.y, r: 5, maxR: 40 + Math.random() * 40, c: `hsl(${Math.random() * 360}, 70%, 60%)`, alpha: 1 });
    }
    canvas.onclick = handleAction;
    canvas.ontouchstart = handleAction;

    function draw() {
        ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--panel-bg');
        ctx.fillRect(0,0,canvas.width,canvas.height);
        gameObjects.forEach((b, i) => {
            b.r += 1.5;
            b.alpha -= 0.015;
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r, 0, Math.PI*2);
            ctx.fillStyle = b.c;
            ctx.globalAlpha = Math.max(0, b.alpha);
            ctx.fill();
            if(b.alpha <= 0) gameObjects.splice(i, 1);
        });
        ctx.globalAlpha = 1;
        animationFrameId = requestAnimationFrame(draw);
    }
    draw();
}

// 3. Zen Drawer
function initZenDrawer() {
    let drawing = false;
    function start(e) { drawing = true; drawTrack(e); }
    function stop() { drawing = false; ctx.beginPath(); }
    function drawTrack(e) {
        if(!drawing) return;
        const pos = getEventPos(e);
        ctx.lineWidth = 10;
        ctx.lineCap = "round";
        ctx.strokeStyle = `hsl(${(Date.now()/20)%360}, 80%, 50%)`;
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
    }
    canvas.onmousedown = start; canvas.onmouseup = stop; canvas.onmousemove = drawTrack;
    canvas.ontouchstart = start; canvas.ontouchend = stop; canvas.ontouchmove = drawTrack;
}

// 4. Fidget Spinner
function initFidgetSpinner() {
    canvas.style.display = "none";
    htmlUi.style.display = "flex";
    const spinner = document.createElement('div');
    spinner.className = "fidget-spinner";
    htmlUi.appendChild(spinner);
    customVariables.angle = 0;
    customVariables.speed = 10;
    
    function spinLoop() {
        customVariables.angle += customVariables.speed;
        spinner.style.transform = `rotate(${customVariables.angle}deg)`;
        customVariables.speed *= 0.98; // Sekinlashuv
        if(customVariables.speed < 0.2) customVariables.speed = 0;
        animationFrameId = requestAnimationFrame(spinLoop);
    }
    spinLoop();

    htmlUi.ontouchmove = () => { customVariables.speed += 2; };
    htmlUi.onmousemove = () => { customVariables.speed += 0.5; };
}

// 5. Rain Simulator
function initRainSimulator() {
    for(let i=0; i<60; i++) {
        gameObjects.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, len: 10+Math.random()*15, speed: 4+Math.random()*5 });
    }
    function draw() {
        ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--panel-bg');
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.strokeStyle = getComputedStyle(htmlRoot).getPropertyValue('--accent-color');
        ctx.lineWidth = 1.5;
        gameObjects.forEach(p => {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x, p.y + p.len);
            ctx.stroke();
            p.y += p.speed;
            if(p.y > canvas.height) { p.y = -20; p.x = Math.random()*canvas.width; }
        });
        animationFrameId = requestAnimationFrame(draw);
    }
    draw();
}

// 6. Sand Gravity
function initSandGravity() {
    let active = false;
    let pos = {x:0, y:0};
    function start(e) { active = true; updatePos(e); }
    function stop() { active = false; }
    function updatePos(e) { const p = getEventPos(e); pos.x = p.x; pos.y = p.y; }
    
    canvas.onmousedown = start; canvas.onmouseup = stop; canvas.onmousemove = updatePos;
    canvas.ontouchstart = start; canvas.ontouchend = stop; canvas.ontouchmove = updatePos;

    function loop() {
        ctx.fillStyle = "rgba(0,0,0,0.02)"; // Qoldiq iz qoldirish effekti
        ctx.fillRect(0,0,canvas.width,canvas.height);
        if(active) {
            for(let i=0; i<3; i++) {
                gameObjects.push({
                    x: pos.x + (Math.random()*20 - 10),
                    y: pos.y,
                    vy: 2 + Math.random()*3,
                    c: `hsl(${(Date.now()/10)%360}, 100%, 50%)`
                });
            }
        }
        gameObjects.forEach((s, idx) => {
            s.y += s.vy;
            ctx.fillStyle = s.c;
            ctx.fillRect(s.x, s.y, 4, 4);
            if(s.y > canvas.height) gameObjects.splice(idx, 1);
        });
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// 7. Water Ripple
function initWaterRipple() {
    function ripple(e) {
        const p = getEventPos(e);
        gameObjects.push({ x: p.x, y: p.y, r: 0, max: 150 });
    }
    canvas.onclick = ripple; canvas.ontouchstart = ripple;
    function loop() {
        ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--panel-bg');
        ctx.fillRect(0,0,canvas.width,canvas.height);
        gameObjects.forEach((r, i) => {
            r.r += 3;
            ctx.beginPath();
            ctx.arc(r.x, r.y, r.r, 0, Math.PI*2);
            ctx.strokeStyle = `rgba(74, 144, 226, ${1 - r.r/r.max})`;
            ctx.lineWidth = 3;
            ctx.stroke();
            if(r.r >= r.max) gameObjects.splice(i, 1);
        });
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// 8. Breathing Exercise
function initBreathing() {
    customVariables.r = 50;
    customVariables.growing = true;
    function loop() {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        if(customVariables.growing) {
            customVariables.r += 0.4;
            if(customVariables.r > 120) customVariables.growing = false;
        } else {
            customVariables.r -= 0.4;
            if(customVariables.r < 50) customVariables.growing = true;
        }
        ctx.beginPath();
        ctx.arc(canvas.width/2, canvas.height/2, customVariables.r, 0, Math.PI*2);
        ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--accent-color');
        ctx.fill();
        
        ctx.fillStyle = "#ffffff";
        ctx.font = "16px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(customVariables.growing ? "Nafas oling..." : "Nafas chiqaring...", canvas.width/2, canvas.height/2 + 5);
        
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// 9. Music Blocks
function initMusicBlocks() {
    for(let i=0; i<4; i++) {
        gameObjects.push({x: i*(canvas.width/4), y: 0, w: canvas.width/4, h: canvas.height, alpha: 0});
    }
    function tap(e) {
        const p = getEventPos(e);
        const idx = Math.floor(p.x / (canvas.width/4));
        if(gameObjects[idx]) gameObjects[idx].alpha = 1;
    }
    canvas.onclick = tap; canvas.ontouchstart = tap;
    function loop() {
        ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--panel-bg');
        ctx.fillRect(0,0,canvas.width,canvas.height);
        gameObjects.forEach(b => {
            ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--accent-color');
            ctx.globalAlpha = b.alpha;
            ctx.fillRect(b.x, b.y, b.w, b.h);
            b.alpha = Math.max(0, b.alpha - 0.05);
        });
        ctx.globalAlpha = 1;
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// 10. Cosmos Stars
function initCosmosStars() {
    for(let i=0; i<80; i++) {
        gameObjects.push({x: Math.random()*canvas.width, y: Math.random()*canvas.height, r: Math.random()*2, s: 0.5+Math.random()*1.5});
    }
    function loop() {
        ctx.fillStyle = "#000000";
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.fillStyle = "#ffffff";
        gameObjects.forEach(s => {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
            ctx.fill();
            s.x -= s.s;
            if(s.x < 0) s.x = canvas.width;
        });
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// 11. Color Slider
function initColorSlider() {
    canvas.style.display = "none";
    htmlUi.style.display = "flex";
    const slider = document.createElement('input');
    slider.type = "range";
    slider.className = "relax-slider";
    slider.min = 0; slider.max = 360; slider.value = 180;
    htmlUi.appendChild(slider);
    
    function updateBg() {
        htmlUi.style.backgroundColor = `hsl(${slider.value}, 60%, 70%)`;
    }
    slider.oninput = updateBg;
    updateBg();
}

// 12. Neon Lines
function initNeonLines() {
    function tap(e) {
        const p = getEventPos(e);
        gameObjects.push({x: p.x, y: p.y, life: 30});
    }
    canvas.onclick = tap; canvas.ontouchstart = tap;
    function loop() {
        ctx.fillStyle = "#111111";
        ctx.fillRect(0,0,canvas.width,canvas.height);
        gameObjects.forEach((n, i) => {
            ctx.strokeStyle = `hsl(${n.life*12}, 100%, 50%)`;
            ctx.lineWidth = n.life/2;
            ctx.beginPath();
            ctx.arc(n.x, n.y, (30-n.life)*3, 0, Math.PI*2);
            ctx.stroke();
            n.life--;
            if(n.life<=0) gameObjects.splice(i,1);
        });
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// 13. Push Blocks
function initPushBlocks() {
    for(let i=0; i<6; i++) {
        gameObjects.push({x: 50+Math.random()*200, y: 50+Math.random()*200, size: 50, c: `hsl(${i*60}, 70%, 60%)`});
    }
    let dragObj = null;
    function start(e) {
        const p = getEventPos(e);
        dragObj = gameObjects.find(o => p.x > o.x && p.x < o.x+o.size && p.y > o.y && p.y < o.y+o.size);
    }
    function move(e) {
        if(!dragObj) return;
        const p = getEventPos(e);
        dragObj.x = p.x - dragObj.size/2;
        dragObj.y = p.y - dragObj.size/2;
    }
    canvas.onmousedown = start; canvas.onmousemove = move; window.onmouseup = () => dragObj = null;
    canvas.ontouchstart = start; canvas.ontouchmove = move; window.ontouchend = () => dragObj = null;

    function loop() {
        ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--panel-bg');
        ctx.fillRect(0,0,canvas.width,canvas.height);
        gameObjects.forEach(o => {
            ctx.fillStyle = o.c;
            ctx.fillRect(o.x, o.y, o.size, o.size);
        });
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// 14. Fireworks
function initFireworks() {
    function launch(e) {
        const p = getEventPos(e);
        for(let i=0; i<20; i++) {
            const angle = Math.random()*Math.PI*2;
            const speed = 1+Math.random()*3;
            gameObjects.push({x: p.x, y: p.y, dx: Math.cos(angle)*speed, dy: Math.sin(angle)*speed, life: 40});
        }
    }
    canvas.onclick = launch; canvas.ontouchstart = launch;
    function loop() {
        ctx.fillStyle = "rgba(0,0,0,0.1)";
        ctx.fillRect(0,0,canvas.width,canvas.height);
        gameObjects.forEach((p, i) => {
            p.x += p.dx; p.y += p.dy;
            ctx.fillStyle = `hsl(${p.life*10}, 100%, 60%)`;
            ctx.fillRect(p.x, p.y, 3, 3);
            p.life--;
            if(p.life<=0) gameObjects.splice(i, 1);
        });
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// 15. Magnetic Balls
function initMagneticBalls() {
    for(let i=0; i<30; i++) {
        gameObjects.push({x: Math.random()*canvas.width, y: Math.random()*canvas.height, tx: Math.random()*canvas.width, ty: Math.random()*canvas.height});
    }
    function track(e) {
        const p = getEventPos(e);
        gameObjects.forEach(b => { b.tx = p.x; b.ty = p.y; });
    }
    canvas.onmousemove = track; canvas.ontouchmove = track;
    function loop() {
        ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--panel-bg');
        ctx.fillRect(0,0,canvas.width,canvas.height);
        gameObjects.forEach(b => {
            b.x += (b.tx - b.x)*0.05;
            b.y += (b.ty - b.y)*0.05;
            ctx.beginPath();
            ctx.arc(b.x, b.y, 6, 0, Math.PI*2);
            ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--accent-color');
            ctx.fill();
        });
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// 16. Simple Clicker
function initSimpleClicker() {
    canvas.style.display = "none";
    htmlUi.style.display = "flex";
    customVariables.count = 0;
    const btn = document.createElement('button');
    btn.className = "pop-button";
    btn.style.width = "120px"; btn.style.height = "120px";
    btn.textContent = "0";
    btn.style.color = "white"; btn.style.fontSize = "24px";
    btn.onclick = () => { customVariables.count++; btn.textContent = customVariables.count; };
    htmlUi.appendChild(btn);
}

// 17. Kaleidoscope
function initKaleidoscope() {
    let active = false;
    function draw(e) {
        if(!active) return;
        const p = getEventPos(e);
        const cx = canvas.width/2; const cy = canvas.height/2;
        const x = p.x - cx; const y = p.y - cy;
        
        ctx.fillStyle = `hsl(${(Date.now()/5)%360}, 100%, 50%)`;
        for(let i=0; i<8; i++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate((Math.PI/4)*i);
            ctx.fillRect(x, y, 6, 6);
            ctx.restore();
        }
    }
    canvas.onmousedown = () => active = true; canvas.onmouseup = () => active = false; canvas.onmousemove = draw;
    canvas.ontouchstart = () => active = true; canvas.ontouchend = () => active = false; canvas.ontouchmove = draw;
}

// 18. Snowfall
function initSnowfall() {
    for(let i=0; i<50; i++) {
        gameObjects.push({x: Math.random()*canvas.width, y: Math.random()*canvas.height, r: 1+Math.random()*3, d: 0.2+Math.random()*0.5});
    }
    function loop() {
        ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--panel-bg');
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.fillStyle = getComputedStyle(htmlRoot).getPropertyValue('--text-color');
        ctx.globalAlpha = 0.3;
        gameObjects.forEach(s => {
            ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill();
            s.y += s.d;
            if(s.y > canvas.height) s.y = -10;
        });
        ctx.globalAlpha = 1;
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// 19. Stress Ball
function initStressBall() {
    customVariables.scale = 1;
    function loop() {
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.save();
        ctx.translate(canvas.width/2, canvas.height/2);
        ctx.scale(customVariables.scale, 1/customVariables.scale);
        ctx.beginPath(); ctx.arc(0,0, 60, 0, Math.PI*2);
        ctx.fillStyle = "tomato"; ctx.fill();
        ctx.restore();
        if(customVariables.scale > 1) customVariables.scale -= 0.02;
        animationFrameId = requestAnimationFrame(loop);
    }
    canvas.onmousedown = () => customVariables.scale = 1.4;
    canvas.ontouchstart = () => customVariables.scale = 1.4;
    loop();
}

// 20. Mandala
function initMandala() {
    customVariables.angle = 0;
    function loop() {
        ctx.fillStyle = "rgba(0,0,0,0.01)";
        ctx.fillRect(0,0,canvas.width,canvas.height);
        ctx.save();
        ctx.translate(canvas.width/2, canvas.height/2);
        ctx.rotate(customVariables.angle);
        ctx.strokeStyle = `hsl(${(customVariables.angle*180/Math.PI)%360}, 100%, 60%)`;
        ctx.strokeRect(-50, -50, 100, 100);
        ctx.restore();
        customVariables.angle += 0.01;
        animationFrameId = requestAnimationFrame(loop);
    }
    loop();
}

// Dasturni dastlabki ishga tushirish
initMenu();
loadGame(1);