// Блокировка прокрутки до открытия
document.body.classList.add("lock");

function enterSite(){
document.getElementById("startPopup").style.display="none";
document.body.classList.remove("lock");
document.querySelector(".wrapper").classList.add("show");

// Воспроизвести музыку
let music = document.getElementById("bgMusic");
music.play();
}

// ТАЙМЕР
const wedding = new Date("2026-05-29").getTime();

setInterval(()=>{
let now = new Date().getTime();
let d = wedding - now;

let days = Math.floor(d/(1000*60*60*24));
let h = Math.floor(d/(1000*60*60)%24);
let m = Math.floor(d/(1000*60)%60);
let s = Math.floor(d/(1000)%60);
document.getElementById("countdown").innerHTML =
`${days} дней ${h} часов ${m} минут ${s} секунд`;
},1000);


// POPUP ГАЛЕРЕЯ
function openPopup(img){
document.getElementById("popup").style.display="flex";
document.getElementById("popup-img").src = img.src;
}

function closePopup(){
document.getElementById("popup").style.display="none";
}




// TELEGRAM
document.getElementById("rsvp").onsubmit = e =>{
e.preventDefault();

let name = document.getElementById("name").value;
let come = document.getElementById("come").value;
let partner = document.getElementById("partner").value;
let drink = document.getElementById("drink").value;
let song = document.getElementById("song").value;

let text = `
💌 Новая анкета:

👤 Имя: ${name}
✅ Присутствие: ${come}
❤️ Партнёр: ${partner}
🍷 Напиток: ${drink}
🎵 Песня: ${song}
`;

fetch("https://api.telegram.org/botТОКЕН/sendMessage",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
chat_id:"АЙДИ",
text:text
})
});

alert("Спасибо! Анкета отправлена ❤️");
}


document.getElementById('rsvp').addEventListener('submit', function(e) {
  e.preventDefault(); // чтобы не перезагружалась страница

  // тут может быть отправка данных

  document.getElementById('thanksPopup').style.display = 'flex';
});

document.getElementById('closeThanks').addEventListener('click', function() {
  document.getElementById('thanksPopup').style.display = 'none';
});

// Анимация при скролле
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2
});

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});
