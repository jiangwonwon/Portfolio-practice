const text = document.querySelectorAll(".thePaths");

for (let i = 0; i < text.length; i++) {
  console.log(`text number ${i} length is: ${text[i].getTotalLength()}`);
}

const lastWorld = document.querySelector("#twelfth");
const animaion = document.querySelector("div.animation");
lastWorld.addEventListener("animationend", () => {
  animaion.style =
    "transition: all 1s ease-in-out; opacity: 0;pointer-events:none;";
});
