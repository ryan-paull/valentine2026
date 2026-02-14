// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-wrapper");
const yesBtn = document.querySelector(".yes-wrapper");

const title = document.getElementById("letter-title");
const currImg = document.getElementById("curr-img");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");
const noMessage = document.getElementById("no-message");
let noClickCount = 0;
const preloadYes = new Image();
preloadYes.src = "images/rm-val.jpeg";


// Click Envelope

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
});


// YES is clicked

yesBtn.addEventListener("click", () => {
    noMessage.style.display = "none";
  
    const win = document.querySelector(".letter-window");
  
    win.classList.remove("open");
  
    currImg.style.opacity = "0";
  
    setTimeout(() => {
      title.textContent = "Happy Valentine's Day!";
      currImg.src = "images/rm-val.jpeg";
      currImg.classList.add("bigger");
      buttons.style.display = "none";
      win.classList.add("taller");
  
      // reopen + fade in
      win.classList.add("open");
      currImg.style.opacity = "1";
    }, 800);
  });

noBtn.addEventListener("click", () => {

    noClickCount++;

    // Fade image out
    currImg.style.opacity = "0";

    setTimeout(() => {

        if (noClickCount === 1) {
            currImg.src = "images/m-really.jpeg";
            noMessage.textContent = "Let's be so for real";
        } else {
            currImg.src = "images/m-cry.jpeg";
            noMessage.textContent = "PLEASE??";
        }

        noMessage.style.display = "block";
        currImg.style.opacity = "1";

    }, 300);
});