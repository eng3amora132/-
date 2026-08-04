const cover = document.getElementById("cover");
const letter = document.getElementById("letter");
const openBtn = document.getElementById("openBtn");
const music = document.getElementById("music");

// فتح الرسالة
openBtn.onclick = () => {

    // تشغيل الأغنية
    music.play().catch(()=>{});

    // إخفاء الظرف
    cover.style.opacity = "0";

    setTimeout(() => {

        cover.style.display = "none";
        letter.style.display = "block";

        showText();

    },800);

};

// ظهور الرسالة بالتدريج
function showText(){

    const p = document.querySelectorAll("#content p");

    let i = 0;

    function next(){

        if(i >= p.length){

            createFinalHearts();

            return;

        }

        p[i].classList.add("show");

        p[i].scrollIntoView({

            behavior:"smooth",
            block:"center"

        });

        i++;

        setTimeout(next,2200);

    }

    next();

}

// قلوب في الخلفية
function heart(){

    const h = document.createElement("div");

    h.className = "floatingHeart";

    h.innerHTML = ["❤️","💖","💕","💗"][Math.floor(Math.random()*4)];

    h.style.left = Math.random()*100+"vw";

    h.style.animationDuration = (5+Math.random()*3)+"s";

    document.body.appendChild(h);

    setTimeout(()=>{

        h.remove();

    },8000);

}

setInterval(heart,600);

// قلوب كثيرة في النهاية
function createFinalHearts(){

    for(let i=0;i<80;i++){

        setTimeout(heart,i*80);

    }

}