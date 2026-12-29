

var typed = new Typed(".typing", {
    strings: ["", "desenvolvedora front-end júnior", "suporte técnico", "atendimento ao cliente", "Inteligência Artificial"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});


const nav = document.querySelector(".nav"),
    navList = nav.querySelectorAll("li"),
    totalNavList = navList.length,
    allSection = document.querySelectorAll(".section"),
    totalSection = allSection.length;

for (let i = 0; i < totalNavList; i++) {
    navList[i].addEventListener("click", function (event) {
        event.preventDefault();
        const target = this.querySelector("a").getAttribute("href").split("#")[1];
        showSection(target);
        updateNav(target);
        removeBackSection();
        addBackSection(target);
        if (window.innerWidth < 1200 && aside.classList.contains("open")) {
            asideSectionTogglerBtn();
        }
    });
}

function removeBackSection() {
    for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.remove("back-section");
    }
}

function addBackSection(num) {
    allSection[num].classList.add("back-section");
}

function showSection(sectionId) {
    for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.remove("active");
    }
    document.getElementById(sectionId).classList.add("active");
}

function updateNav(target) {
    for (let i = 0; i < totalNavList; i++) {
        navList[i].querySelector("a").classList.remove("active");
        const href = navList[i].querySelector("a").getAttribute("href").split("#")[1];
        if (target === href) {
            navList[i].querySelector("a").classList.add("active");
        }
    }
}

document.querySelector(".hire-me").addEventListener("click", function () {
    const sectionIndex = this.getAttribute("data-section-index");
    showSection(sectionIndex);
    updateNav(sectionIndex);
    removeBackSection();
    addBackSection(sectionIndex);
});

const navTogglerBtn = document.querySelector(".nav-toggler"),
    aside = document.querySelector(".aside");

navTogglerBtn.addEventListener("click", () => {
    asideSectionTogglerBtn();
});

function asideSectionTogglerBtn() {
    aside.classList.toggle("open");
    navTogglerBtn.classList.toggle("open");
    for (let i = 0; i < totalSection; i++) {
        allSection[i].classList.toggle("open");
    }
}

var audioPlayer = document.getElementById("audio-player");


if (audioPlayer) {
    audioPlayer.addEventListener("ended", function () {
        audioPlayer.currentTime = 0;
    });
}





document.getElementById('sendEmailButton').addEventListener('click', function () {
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const objective = document.getElementById('objectiveInput').value.trim();
    const message = document.getElementById('messageInput').value.trim();


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !objective || !message) {
        alert('Por favor, preencha todos os campos.');
        return;
    }

    if (!emailPattern.test(email)) {
        alert('Por favor, insira um endereço de e-mail válido.');
        return;
    }

    window.location.href = "mailto:pattywebdesigner@gmail.com?subject=" + encodeURIComponent(objective) + "&body=" + encodeURIComponent(message);
});

// Pac-Man de entrada
(function(){
 const intro=document.getElementById('pac-intro'); if(!intro) return;
 const canvas=document.getElementById('pac-canvas'), ctx=canvas.getContext('2d'), scoreEl=document.getElementById('pac-score');
 const tile=30, cols=14, rows=14;
 const walls=new Set(['1,1','2,1','3,1','5,1','6,1','8,1','9,1','11,1','12,1','1,3','3,3','4,3','6,3','7,3','9,3','10,3','12,3','1,5','2,5','4,5','5,5','8,5','9,5','11,5','12,5','3,7','4,7','6,7','7,7','9,7','10,7','1,9','3,9','5,9','6,9','8,9','10,9','12,9','1,11','2,11','4,11','6,11','7,11','9,11','11,11','12,11']);
 let dots=new Set(), pac={x:1,y:12,dx:1,dy:0,nextDx:1,nextDy:0}, ghosts=[{x:12,y:1,c:'#ff4d6d'},{x:12,y:12,c:'#38bdf8'}], score=0, timer=null, mouth=0;
 function reset(){dots=new Set(); for(let y=0;y<rows;y++) for(let x=0;x<cols;x++){const k=x+','+y; if(!walls.has(k)&&!(x===pac.x&&y===pac.y)) dots.add(k);} score=0; updateScore();}
 function updateScore(){scoreEl.textContent='Cristais: '+score+' / '+(score+dots.size);}
 function enter(){clearInterval(timer); intro.classList.add('hidden');}
 function can(x,y){return x>=0&&y>=0&&x<cols&&y<rows&&!walls.has(x+','+y);}
 function draw(){ctx.clearRect(0,0,420,420); ctx.fillStyle='#09041d'; ctx.fillRect(0,0,420,420);
  walls.forEach(k=>{const [x,y]=k.split(',').map(Number); ctx.fillStyle='#4c1d95'; ctx.beginPath(); ctx.roundRect(x*tile+3,y*tile+3,tile-6,tile-6,8); ctx.fill(); ctx.strokeStyle='#a855f7'; ctx.stroke();});
  dots.forEach(k=>{const [x,y]=k.split(',').map(Number); ctx.fillStyle='#ffd43b'; ctx.beginPath(); ctx.arc(x*tile+15,y*tile+15,4,0,Math.PI*2); ctx.fill();});
  ghosts.forEach(g=>{ctx.fillStyle=g.c; ctx.beginPath(); ctx.arc(g.x*tile+15,g.y*tile+14,12,Math.PI,0); ctx.lineTo(g.x*tile+27,g.y*tile+27); ctx.lineTo(g.x*tile+3,g.y*tile+27); ctx.closePath(); ctx.fill(); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(g.x*tile+10,g.y*tile+13,3,0,Math.PI*2); ctx.arc(g.x*tile+20,g.y*tile+13,3,0,Math.PI*2); ctx.fill();});
  mouth=(mouth+1)%2; const a=mouth?0.28:0.08; ctx.fillStyle='#ffd43b'; ctx.beginPath(); ctx.moveTo(pac.x*tile+15,pac.y*tile+15); ctx.arc(pac.x*tile+15,pac.y*tile+15,13,a*Math.PI,(2-a)*Math.PI); ctx.closePath(); ctx.fill();
 }
 function step(){ if(can(pac.x+pac.nextDx,pac.y+pac.nextDy)){pac.dx=pac.nextDx;pac.dy=pac.nextDy;} if(can(pac.x+pac.dx,pac.y+pac.dy)){pac.x+=pac.dx;pac.y+=pac.dy;}
  const k=pac.x+','+pac.y; if(dots.has(k)){dots.delete(k);score++;updateScore();}
  ghosts.forEach(g=>{const opts=[[1,0],[-1,0],[0,1],[0,-1]].filter(d=>can(g.x+d[0],g.y+d[1])); const d=opts[Math.floor(Math.random()*opts.length)]; if(d){g.x+=d[0];g.y+=d[1];}});
  if(ghosts.some(g=>g.x===pac.x&&g.y===pac.y)){pac.x=1;pac.y=12;}
  draw(); if(dots.size===0){scoreEl.textContent='Você entrou! Abrindo portfólio...'; setTimeout(enter,700);} }
 function setDir(dir){const map={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}; if(map[dir]){pac.nextDx=map[dir][0];pac.nextDy=map[dir][1];}}
 document.getElementById('pac-start').addEventListener('click',()=>{reset();draw();clearInterval(timer);timer=setInterval(step,220);});
 document.getElementById('pac-skip').addEventListener('click',enter);
 document.querySelectorAll('.pac-controls button').forEach(b=>b.addEventListener('click',()=>setDir(b.dataset.dir)));
 document.addEventListener('keydown',e=>{const map={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'}; if(map[e.code]&&!intro.classList.contains('hidden')){e.preventDefault();setDir(map[e.code]);}});
 reset(); draw();
})();
