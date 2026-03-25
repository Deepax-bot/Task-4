document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('taskForm');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');
    const taskSearch = document.getElementById('taskSearch');
    const taskFilter = document.getElementById('taskFilter');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Initialize Dashboard
    renderTasks();

    // Add Task
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value.trim();
        if (text) {
            tasks.push({ id: Date.now(), text, completed: false });
            saveAndRender();
            taskInput.value = '';
        }
    });

    // Handle Task Actions (Complete, Edit, Delete)
    taskList.addEventListener('click', (e) => {
        const item = e.target.closest('.task-item');
        if (!item) return;
        const id = Number(item.dataset.id);

        if (e.target.closest('.complete-btn')) {
            const task = tasks.find(t => t.id === id);
            if (task) task.completed = !task.completed;
            saveAndRender();
        } else if (e.target.closest('.delete-btn')) {
            tasks = tasks.filter(t => t.id !== id);
            saveAndRender();
        } else if (e.target.closest('.edit-btn')) {
            const task = tasks.find(t => t.id === id);
            if (task) {
                const newText = prompt('Edit task:', task.text);
                if (newText !== null && newText.trim() !== '') {
                    task.text = newText.trim();
                    saveAndRender();
                }
            }
        }
    });

    // Search and Filter
    taskSearch.addEventListener('input', renderTasks);
    taskFilter.addEventListener('change', renderTasks);

    function saveAndRender() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }

    function renderTasks() {
        const searchText = taskSearch.value.toLowerCase();
        const filterState = taskFilter.value;

        const filteredTasks = tasks.filter(task => {
            const matchesSearch = task.text.toLowerCase().includes(searchText);
            const matchesFilter = filterState === 'all' || 
                                  (filterState === 'completed' && task.completed) || 
                                  (filterState === 'pending' && !task.completed);
            return matchesSearch && matchesFilter;
        });

        taskList.innerHTML = '';

        if (filteredTasks.length === 0) {
            taskList.innerHTML = `<p style="text-align: center; color: #6b7280; padding: 20px;">No tasks found.</p>`;
            return;
        }

        filteredTasks.forEach(task => {
            const div = document.createElement('div');
            div.className = `task-item ${task.completed ? 'completed' : ''}`;
            div.dataset.id = task.id;
            
            // Re-render plain text safely
            const textSpan = document.createElement('span');
            textSpan.className = 'task-text';
            textSpan.textContent = task.text;
            
            div.appendChild(textSpan);
            
            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'task-actions';
            actionsDiv.innerHTML = `
                <button class="task-btn complete-btn" title="Mark Complete"><i class="fas fa-check-circle"></i></button>
                <button class="task-btn edit-btn" title="Edit"><i class="fas fa-edit"></i></button>
                <button class="task-btn delete-btn" title="Delete"><i class="fas fa-trash"></i></button>
            `;
            
            div.appendChild(actionsDiv);
            taskList.appendChild(div);
        });
    }
});
