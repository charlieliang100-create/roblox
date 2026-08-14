const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
reveals.forEach((element) => observer.observe(element));

const form = document.querySelector('#signup-form');
const signup = document.querySelector('#signup');
const successName = document.querySelector('#success-name');
const resetButton = document.querySelector('#reset-form');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  successName.textContent = data.get('name').trim() || 'Creator';
  signup.classList.add('submitted');
  document.querySelector('#success-card').focus?.();
});

resetButton.addEventListener('click', () => {
  form.reset();
  signup.classList.remove('submitted');
  document.querySelector('#builder-name').focus();
});

const projectForm = document.querySelector('#project-form');
const submitZone = document.querySelector('#submit');
const sentGameName = document.querySelector('#sent-game-name');
const resetProject = document.querySelector('#reset-project');

projectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(projectForm);
  sentGameName.textContent = data.get('projectName').trim();
  submitZone.classList.add('project-submitted');
  document.querySelector('#project-success').focus();
});

resetProject.addEventListener('click', () => {
  projectForm.reset();
  submitZone.classList.remove('project-submitted');
  document.querySelector('#project-name').focus();
});
