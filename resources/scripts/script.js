const form = document.getElementById('taskForm');
const nameInput = document.getElementById('nameInput');
const tableTarget = document.getElementById('nameData');
const tableTargetTwo = document.getElementById('descData');
const taskDesc = document.getElementById('taskDesc');
const currentDate = new Date().toLocaleDateString();
const tableTargetThree = document.getElementById('dateData');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const taskRename = nameInput.value;
  const taskRedesc = taskDesc.value;
  tableTarget.textContent = `${taskRename}`;
  tableTargetTwo.textContent = `${taskRedesc}`;
  tableTargetThree.textContent = `${currentDate}`;
  form.reset();
});