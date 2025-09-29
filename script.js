const form = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const filterCategory = document.getElementById('filter-category');
const sortBy = document.getElementById('sort-by');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  taskList.innerHTML = '';
  let filteredTasks = [...tasks];

  if (filterCategory.value !== 'All') {
    filteredTasks = filteredTasks.filter(task => task.category === filterCategory.value);
  }

  if (sortBy.value === 'dueDate') {
    filteredTasks.sort((a,b) => new Date(a.dueDate) - new Date(b.dueDate));
  } else if (sortBy.value === 'priority') {
    const order = {High: 1, Medium: 2, Low: 3};
    filteredTasks.sort((a,b) => order[a.priority] - order[b.priority]);
  }

  filteredTasks.forEach((task, index) => {
    const taskEl = document.createElement('div');
    taskEl.className = 'task';

    taskEl.innerHTML = `
      <div class="task-header">
        <strong>${task.title}</strong>
        <div class="task-actions">
          <button onclick="editTask(${index})">Edit</button>
          <button class="delete" onclick="deleteTask(${index})">Delete</button>
        </div>
      </div>
      <p>${task.description}</p>
      <small>Due: ${task.dueDate} | Priority: ${task.priority} | Category: ${task.category}</small>
    `;
    taskList.appendChild(taskEl);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const newTask = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    dueDate: document.getElementById('due-date').value,
    priority: document.getElementById('priority').value,
    category: document.getElementById('category').value
  };
  tasks.push(newTask);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  form.reset();
  renderTasks();
});

function editTask(index) {
  const task = tasks[index];
  document.getElementById('title').value = task.title;
  document.getElementById('description').value = task.description;
  document.getElementById('due-date').value = task.dueDate;
  document.getElementById('priority').value = task.priority;
  document.getElementById('category').value = task.category;
  tasks.splice(index, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

filterCategory.addEventListener('change', renderTasks);
sortBy.addEventListener('change', renderTasks);

renderTasks();