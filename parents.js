const classForm = document.querySelector('#class-form');
const classSection = document.querySelector('#class-signup');
const resetClass = document.querySelector('#reset-class');

classForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(classForm);
  document.querySelector('#class-teacher').textContent = data.get('teacherName').trim();
  document.querySelector('#class-school').textContent = data.get('schoolName').trim();
  classSection.classList.add('registered');
  document.querySelector('#class-success').focus();
});

resetClass.addEventListener('click', () => {
  classForm.reset();
  classSection.classList.remove('registered');
  document.querySelector('#teacher-name').focus();
});
