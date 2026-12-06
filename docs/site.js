'use strict';

const books = {
  garden: {
    title: 'The Secret Garden', author: 'Frances Hodgson Burnett', year: 1911,
    category: 'Adventure', installments: 28,
    description: 'A lonely girl discovers an overgrown garden and a reason to care for the people around her.',
  },
  austen: {
    title: 'Pride and Prejudice', author: 'Jane Austen', year: 1813,
    category: 'Romance', installments: 45,
    description: 'Elizabeth Bennet and Mr Darcy misread each other in a world of manners, money, and marriage.',
  },
  shelley: {
    title: 'Frankenstein', author: 'Mary Shelley', year: 1818,
    category: 'Gothic', installments: 26,
    description: 'A young scientist makes a living being and must face what follows.',
  },
  holmes: {
    title: 'The Adventures of Sherlock Holmes', author: 'Arthur Conan Doyle', year: 1892,
    category: 'Mystery', installments: 37,
    description: 'Twelve cases take Holmes and Watson from Baker Street into the stranger corners of London.',
  },
};

const bookDialog = document.querySelector('#book-dialog');
const shotDialog = document.querySelector('#shot-dialog');

for (const button of document.querySelectorAll('[data-book]')) {
  button.addEventListener('click', () => {
    const book = books[button.dataset.book];
    document.querySelector('#book-category').textContent = book.category + ' · ' + book.year;
    document.querySelector('#book-title').textContent = book.title;
    document.querySelector('#book-byline').textContent = book.author;
    document.querySelector('#book-description').textContent = book.description;
    document.querySelector('#book-installments').textContent = book.installments + ' installments in Read Ritual';
    bookDialog.showModal();
  });
}

for (const button of document.querySelectorAll('[data-shot]')) {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    const fullShot = document.querySelector('#full-shot');
    fullShot.src = image.currentSrc || image.src;
    fullShot.alt = image.alt;
    shotDialog.showModal();
  });
}

for (const dialog of [bookDialog, shotDialog]) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
}

const shelf = document.querySelector('.shelf-room');
const motion = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
shelf.addEventListener('pointermove', (event) => {
  if (!motion.matches) return;
  const bounds = shelf.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
  const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * -8;
  shelf.style.setProperty('--tilt-x', x.toFixed(2) + 'deg');
  shelf.style.setProperty('--tilt-y', y.toFixed(2) + 'deg');
});
shelf.addEventListener('pointerleave', () => {
  shelf.style.removeProperty('--tilt-x');
  shelf.style.removeProperty('--tilt-y');
});
