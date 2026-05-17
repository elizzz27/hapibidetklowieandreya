// ELEMENTS

const wrapper = document.getElementById("wrapper");

let countdownFinished = false;


// COUNTDOWN TIMER
// May 18, 2026 — 12:00 AM Philippine Time

const birthday = new Date("May 18, 2026 00:00:00 GMT+0800").getTime();

function updateCountdown(){

  const now = new Date().getTime();

  const distance = birthday - now;

  // COUNTDOWN FINISHED

  if(distance <= 0){

    countdownFinished = true;

    document.getElementById("days").innerHTML = "00";
    document.getElementById("hours").innerHTML = "00";
    document.getElementById("minutes").innerHTML = "00";
    document.getElementById("seconds").innerHTML = "00";

    document.querySelector(".tap").innerHTML =
    "the letter is ready 💌";

    return;
  }

  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24))
    / (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60))
    / (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60))
    / 1000
  );

  document.getElementById("days").innerHTML =
  String(days).padStart(2, "0");

  document.getElementById("hours").innerHTML =
  String(hours).padStart(2, "0");

  document.getElementById("minutes").innerHTML =
  String(minutes).padStart(2, "0");

  document.getElementById("seconds").innerHTML =
  String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


// ENVELOPE OPEN

wrapper.addEventListener("click", () => {

  if(countdownFinished){

    wrapper.classList.toggle("open");

  } else {

    alert("only open me when the countdown ends 🙄");

  }

});


// TYPING TEXT

const text =
"hi klowi ko, happy birthday! i hope you like this little surprise i made for you. i know it's not much but i just wanted to do something special for you on your big day. i hope this year brings you lots of happiness, love, and success. enjoy your day to the fullest!";

let index = 0;

function typeText(){

  if(index < text.length){

    document.getElementById("typing").innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText, 60);

  }

}

typeText();


// FLOATING HEARTS

function createHeart(){

  const heart = document.createElement("div");

  heart.classList.add("heart");

  const emojis = ["💙","☁️","✨"];

  heart.innerHTML =
  emojis[Math.floor(Math.random() * emojis.length)];

  heart.style.left =
  Math.random() * 100 + "vw";

  heart.style.fontSize =
  Math.random() * 15 + 15 + "px";

  heart.style.animationDuration =
  Math.random() * 3 + 4 + "s";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);

}

setInterval(createHeart, 450);