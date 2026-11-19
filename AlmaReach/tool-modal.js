// Tool cards open a dialog with the detail text held (hidden) inside each card.

const modal = document.getElementById('toolModal');
const modalBody = document.getElementById('toolModalBody');
const closeButton = document.querySelector('.tool-modal-close');
let lastCard = null;

function openModal(card) {
  modalBody.innerHTML = card.querySelector('.tool-detail').innerHTML;
  const heading = modalBody.querySelector('h3');
  if (heading) heading.id = 'toolModalTitle';
  lastCard = card;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  closeButton.focus();
}

function closeModal() {
  if (!modal.classList.contains('active')) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastCard) lastCard.focus();
}

document.querySelectorAll('.tool-card').forEach(card => {
  card.addEventListener('click', () => openModal(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal(card);
    }
  });
});

closeButton.addEventListener('click', closeModal);
document.querySelector('.tool-modal-overlay').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
