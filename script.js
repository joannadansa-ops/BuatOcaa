// ===============================
// ELEMENT
// ===============================

const startBtn = document.getElementById("startBtn");
const opening = document.getElementById("opening");
const hero = document.getElementById("hero");

const nextStory = document.getElementById("nextStory");
const openLetter = document.getElementById("openLetter");

const letterSection = document.getElementById("letter-section");
const typingText = document.getElementById("typingText");

const music = document.getElementById("bgMusic");

// ===============================
// SURAT
// ===============================

const message = `Hai Ocaa ❤️

Selamat ulang tahun ya...

Hari ini adalah hari yang spesial.

Aku ingin mengucapkan terima kasih karena tanpa sadar kamu sudah menjadi salah satu alasan mengapa hari-hariku terasa jauh lebih berwarna.

Terima kasih sudah hadir.

Terima kasih sudah menjadi dirimu sendiri.

Semoga di umurmu yang baru...

Semoga selalu sehat.

Semoga selalu bahagia.

Semoga semua impianmu perlahan menjadi kenyataan.

Aku memang belum menjadi seseorang yang spesial di hidupmu.

Tapi...

Kalau suatu hari nanti aku diberi kesempatan...

Aku ingin menjadi seseorang yang selalu menemanimu.

Yang selalu mendukungmu.

Dan selalu membuatmu tersenyum.

Happy Birthday Ocaa ❤️

— Dari seseorang yang selalu mencintaimu.`;

// ===============================
// MULAI
// ===============================

startBtn.addEventListener("click", () => {

    opening.style.display = "none";

    hero.classList.remove("hidden");

    hero.scrollIntoView({
        behavior: "smooth"
    });

    music.play().catch(() => {});

});

// ===============================
// HERO -> SURAT
// ===============================

nextStory.addEventListener("click", () => {

    document.getElementById("letter-intro").scrollIntoView({
        behavior: "smooth"
    });

});

// ===============================
// BUKA SURAT
// ===============================

let sudahMengetik = false;

openLetter.addEventListener("click", () => {

    if (sudahMengetik) return;

    sudahMengetik = true;

    letterSection.classList.remove("hidden");

    letterSection.scrollIntoView({
        behavior: "smooth"
    });

    ketikSurat();

});

// ===============================
// EFEK MENGETIK
// ===============================

function ketikSurat() {

    typingText.innerHTML = "";

    let i = 0;

    function ketik() {

        if (i < message.length) {

            if (message.charAt(i) === "\n") {

                typingText.innerHTML += "<br>";

            } else {

                typingText.innerHTML += message.charAt(i);

            }

            i++;

            setTimeout(ketik, 35);

        } else {

            tampilkanTombol();

        }

    }

    ketik();

}

// ===============================
// TOMBOL LANJUT
// ===============================

function tampilkanTombol() {

    if (document.getElementById("nextBtn")) return;

    const btn = document.createElement("button");

    btn.id = "nextBtn";

    btn.innerHTML = "📸 Lanjut ke Kenangan";

    btn.style.marginTop = "40px";

    btn.onclick = () => {

        document.getElementById("timeline").scrollIntoView({
            behavior: "smooth"
        });

    };

    document.querySelector(".letter-card").appendChild(btn);

}

// ===============================
// ANIMASI CARD
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".card, .gallery-grid img").forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(50px)";
    item.style.transition = ".8s";

    observer.observe(item);

});// ===============================
// PARTICLES
// ===============================

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const particles = [];

for(let i = 0; i < 80; i++){

    particles.push({

        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,

        r:Math.random()*2+1,

        dx:(Math.random()-0.5)*0.3,

        dy:Math.random()*0.8+0.2

    });

}

function animateParticles(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="rgba(255,255,255,0.8)";

    particles.forEach(p=>{

        ctx.beginPath();

        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

        ctx.fill();

        p.x+=p.dx;
        p.y+=p.dy;

        if(p.y>canvas.height){

            p.y=-10;
            p.x=Math.random()*canvas.width;

        }

    });

    requestAnimationFrame(animateParticles);

}

animateParticles();// ===============================
// LIGHTBOX
// ===============================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".gallery-grid img").forEach(img=>{

    img.addEventListener("click",()=>{

        lightbox.style.display="flex";

        lightboxImg.src=img.src;

    });

});

closeLightbox.onclick=()=>{

    lightbox.style.display="none";

};

lightbox.onclick=(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

};

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        lightbox.style.display="none";

    }

});// ===============================
// NAVIGASI ANTAR SECTION
// ===============================

const toGallery = document.getElementById("toGallery");
const toEnding = document.getElementById("toEnding");

if (toGallery) {
    toGallery.onclick = () => {
        document.getElementById("gallery").scrollIntoView({
            behavior: "smooth"
        });
    };
}

if (toEnding) {
    toEnding.onclick = () => {
        document.getElementById("ending").scrollIntoView({
            behavior: "smooth"
        });
    };
}// ===============================
// HEART EFFECT
// ===============================

function createHeart(x,y){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    heart.style.left=x+"px";

    heart.style.top=y+"px";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },1800);

}

document.querySelectorAll("button").forEach(btn=>{

    btn.addEventListener("click",(e)=>{

        createHeart(

            e.clientX,

            e.clientY

        );

    });

});// ===============================
// CONFETTI
// ===============================

function confetti(){

    for(let i=0;i<120;i++){

        const c=document.createElement("div");

        c.style.position="fixed";

        c.style.left=Math.random()*100+"vw";

        c.style.top="-20px";

        c.style.width="8px";

        c.style.height="8px";

        c.style.background=`hsl(${Math.random()*360},100%,70%)`;

        c.style.pointerEvents="none";

        c.style.zIndex="999999";

        c.style.borderRadius="50%";

        c.style.transition="3s linear";

        document.body.appendChild(c);

        requestAnimationFrame(()=>{

            c.style.transform=`translateY(${window.innerHeight+80}px) rotate(720deg)`;

        });

        setTimeout(()=>{

            c.remove();

        },3000);

    }

}

const ending=document.getElementById("ending");

const endingObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

confetti();

endingObserver.disconnect();

}

});

},{threshold:.7});

endingObserver.observe(ending);
// ===============================

// ===============================
