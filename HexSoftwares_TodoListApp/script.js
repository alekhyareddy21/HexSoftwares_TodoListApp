const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const filterButtons = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('themeToggle');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks(filter = 'all') {

    taskList.innerHTML = '';

    let filteredTasks = tasks.filter(task => {

        if (filter === 'completed') return task.completed;
        if (filter === 'pending') return !task.completed;

        return true;
    });

    filteredTasks.forEach((task, index) => {

        const li = document.createElement('li');
        li.classList.add('task-item');

        if (task.completed) {
            li.classList.add('completed');
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="task-buttons">
                <button class="complete-btn">
                    ${task.completed ? 'Undo' : 'Done'}
                </button>

                <button class="delete-btn">Delete</button>
            </div>
        `;

        li.querySelector('.complete-btn').addEventListener('click', () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks(filter);
        });

        li.querySelector('.delete-btn').addEventListener('click', () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks(filter);
        });

        taskList.appendChild(li);
    });
}

addBtn.addEventListener('click', () => {

    const text = taskInput.value.trim();

    if (text === '') {
        alert('Please enter a task');
        return;
    }

    tasks.push({
        text,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = '';
});

filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        document.querySelector('.filter-btn.active')
            .classList.remove('active');

        button.classList.add('active');

        renderTasks(button.dataset.filter);
    });
});

themeToggle.addEventListener('click', () => {

    document.body.classList.toggle('dark-mode');

    themeToggle.textContent =
        document.body.classList.contains('dark-mode')
        ? '☀️'
        : '🌙';
});

renderTasks();
