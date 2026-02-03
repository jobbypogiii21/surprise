const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const question = document.getElementById("question");
const result = document.getElementById("result");

let scale = 1;

// Change No button text on hover
const noButtonTexts = [
  "Really sure?",
  "Why?",
  "Don't you love me?",
  "Stop??",
  "Please say yes...",
  "I'm begging you!",
  "Don't do this to me!",
  "I thought we had something special...",
  "Is this how you treat me?",
  "Fine... break my heart..."
];

let textIndex = 0;

function changeNoButtonText() {
  textIndex = (textIndex + 1) % noButtonTexts.length;
  noBtn.textContent = noButtonTexts[textIndex];
}

// Add hover event listener to No button
noBtn.addEventListener("mouseenter", changeNoButtonText);

// When user tries to click / hover "No"
noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("click", moveNo);

function moveNo() {
  // Move "No" randomly
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 100 - 50;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  // Make "Yes" bigger
  scale += 0.2;
  yesBtn.style.transform = `scale(${scale})`;

  // Move "Yes" toward center
  yesBtn.style.left = "50%";
  yesBtn.style.top = "20px";
  yesBtn.style.transform += " translateX(-50%)";
}

// When clicking "Yes"
yesBtn.addEventListener("click", () => {
  question.style.display = "none";
  document.querySelector(".buttons").style.display = "none";
  
  // Change the GIF to hugging bear
  const artImg = document.querySelector(".art");
  artImg.src = "Hugging Hug GIF.gif";
  
  result.style.display = "block";
});
