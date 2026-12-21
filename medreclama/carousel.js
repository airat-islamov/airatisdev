const specialistList = document.querySelector('#specialist-list');

for (const button of document.querySelectorAll('.carousel button')) {
  button.disabled = false;
  button.addEventListener('click', () => {
    if (button.dataset.direction === 'next') {
      specialistList.append(specialistList.firstElementChild);
    } else {
      specialistList.prepend(specialistList.lastElementChild);
    }
  });
}
