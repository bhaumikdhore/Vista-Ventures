function openModal(id) {
  document.getElementById(id).classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
  document.body.style.overflow = "auto";
}

function switchModal(fromId, toId) {
  closeModal(fromId);
  openModal(toId);
}

//
const cards = document.querySelectorAll(".testimonial-card");
let current = 0;

function showNextCard() {
  cards[current].classList.remove("active");
  current = (current + 1) % cards.length;
  cards[current].classList.add("active");
}

setInterval(showNextCard, 7000);
