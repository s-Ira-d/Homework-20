document.addEventListener("DOMContentLoaded", function () {
  const gallery = document.querySelector(".gallery");
  const images = gallery.querySelectorAll("img");
  let currentIndex = 0;
  function scrollToImage(index) {
    if (index < 0 || index >= images.length) return;

    const image = images[index];
    const left = image.offsetLeft;
    gallery.scrollTo({
      left: left,
      behavior: "smooth",
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
      if (currentIndex < images.length - 1) {
        currentIndex++;
        scrollToImage(currentIndex);
      }
    } else if (event.key === "ArrowLeft") {
      if (currentIndex > 0) {
        currentIndex--;
        scrollToImage(currentIndex);
      }
    }
  });
});

const input = document.querySelector("#controls input");
const createBtn = document.querySelector('[data-action="render"]');
const destroyBtn = document.querySelector('[data-action="destroy"]');
const boxesContainer = document.getElementById("boxes");
createBtn.addEventListener("click", () => {
  const amount = parseInt(input.value, 10);
  if (!isNaN(amount) && amount > 0) {
    createBoxes(amount);
  }
});
destroyBtn.addEventListener("click", destroyBoxes);
function createBoxes(amount) {
  destroyBoxes();
  const boxes = [];
  let size = 30;
  for (let i = 0; i < amount; i++) {
    const box = document.createElement("div");
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = getRandomColor();
    boxes.push(box);
    size += 10;
  }
  boxesContainer.append(...boxes);
}
function destroyBoxes() {
  boxesContainer.innerHTML = "";
}
function getRandomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}
