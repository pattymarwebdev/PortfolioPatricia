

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

// Mini jogo de entrada
(function(){
    const intro=document.getElementById('game-intro');
    if(!intro) return;
    const player=document.getElementById('game-player');
    const bar=document.getElementById('game-progress-bar');
    let step=0;
    function enter(){ intro.classList.add('hidden'); }
    function jump(){
        if(intro.classList.contains('hidden')) return;
        player.classList.add('jump');
        setTimeout(()=>player.classList.remove('jump'),300);
        step=Math.min(step+1,4);
        player.style.left=(7+step*18)+'%';
        bar.style.width=(step*25)+'%';
        if(step>=4) setTimeout(enter,650);
    }
    document.getElementById('game-jump').addEventListener('click',function(e){e.stopPropagation();jump();});
    document.getElementById('game-skip').addEventListener('click',function(e){e.stopPropagation();enter();});
    intro.addEventListener('click',jump);
    document.addEventListener('keydown',function(e){
        if(['Space','ArrowUp','ArrowRight'].includes(e.code)){ e.preventDefault(); jump(); }
        if(e.code==='Enter') enter();
    });
    setTimeout(function(){ if(step===0) bar.style.width='8%'; },1200);
})();
