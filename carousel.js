const gallery = document.querySelector('#work-gallery');
const cards = Array.from(gallery.querySelectorAll('.project'));
const controls = document.querySelector('.controls');
const counter = controls.querySelector('.counter');
let currentIndex = 0;

function showCard(index) {
  currentIndex = (index + cards.length) % cards.length;
  cards.forEach((card, cardIndex) => {
    card.hidden = cardIndex !== currentIndex;
  });
  counter.textContent = `${currentIndex + 1} из ${cards.length}`;
}

if (cards.length > 1) {
  controls.querySelectorAll('button[data-step]').forEach((button) => {
    button.addEventListener('click', () => {
      cards[currentIndex].querySelector('video')?.pause();
      showCard(currentIndex + Number(button.dataset.step));
    });
  });
  showCard(0);
  controls.hidden = false;
}
