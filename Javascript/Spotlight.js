const Items = document.querySelectorAll('.Spotlight');

let ticking = false;

function UpdateFocus() {
    const ScreenCenter = window.innerHeight / 2;

    let ClosestItem = null;
    let ClosestDistance = Infinity;

    Items.forEach(Item => {
        const Rect = Item.getBoundingClientRect();

        if (Rect.bottom < 0 || Rect.top > window.innerHeight) return;

        const ItemCenter = Rect.top + Rect.height / 2;
        const Distance = Math.abs(ScreenCenter - ItemCenter);

        if (Distance < ClosestDistance) {
            ClosestDistance = Distance;
            ClosestItem = Item;
        }
    });

    Items.forEach(Item => {
        Item.classList.toggle('active', Item === ClosestItem);
    });

    ticking = false;
}

function RequestUpdate() {
    if (!ticking) {
        requestAnimationFrame(UpdateFocus);
        ticking = true;
    }
}

window.addEventListener('scroll', RequestUpdate);
window.addEventListener('resize', RequestUpdate);

UpdateFocus();


//Blick function
const typingElement = document.getElementById("typing");

const words = [
  "Software Developer",
  "Game Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent = currentWord.substring(0, charIndex);

  let speed = deleting ? 50 : 100;

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    speed = 1500; // Wait before deleting
  } 
  else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 500; // Wait before typing next word
  }

  setTimeout(typeEffect, speed);
}

typeEffect();