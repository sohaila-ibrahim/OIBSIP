const form = document.querySelector('#membership-demo');
const status = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = 'Demo completed. No information was sent or saved.';
  status.hidden = false;
  form.reset();
});
