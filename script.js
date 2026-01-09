// View switching functionality
document.getElementById('view-todo').addEventListener('click', function() {
    switchView('todo');
});

document.getElementById('view-groceries').addEventListener('click', function() {
    switchView('groceries');
});

document.getElementById('view-projects').addEventListener('click', function() {
    switchView('projects');
});

function switchView(view) {
    // Update active button
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`view-${view}`).classList.add('active');

    // Show/hide views
    document.getElementById('todo-view').style.display = view === 'todo' ? 'grid' : 'none';
    document.getElementById('groceries-view').style.display = view === 'groceries' ? 'block' : 'none';
    document.getElementById('projects-view').style.display = view === 'projects' ? 'block' : 'none';
}

// Task completion functionality
document.querySelectorAll('.task-checkbox, .grocery-checkbox, .kanban-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const label = this.nextElementSibling;
        if (this.checked) {
            label.classList.add('completed');
        } else {
            label.classList.remove('completed');
        }
        
        // Update task counts
        updateTaskCounts();
    });
});

// Add new todo task
document.getElementById('add-todo-btn').addEventListener('click', function() {
    addNewTodo();
});

document.getElementById('new-todo').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addNewTodo();
    }
});

function addNewTodo() {
    const input = document.getElementById('new-todo');
    const taskText = input.value.trim();
    
    if (taskText) {
        const todoContainer = document.querySelector('.task-item').parentElement;
        const newTask = document.createElement('div');
        newTask.className = 'task-item';
        newTask.innerHTML = `
            <input type="checkbox" class="task-checkbox" id="task-${Date.now()}">
            <label for="task-${Date.now()}" class="task-label">${taskText}</label>
            <span class="task-category-tag">OTHERS</span>
        `;
        
        // Insert before the add-task section
        todoContainer.insertBefore(newTask, document.querySelector('.add-task'));
        
        // Add event listener to new checkbox
        newTask.querySelector('.task-checkbox').addEventListener('change', function() {
            const label = this.nextElementSibling;
            if (this.checked) {
                label.classList.add('completed');
            } else {
                label.classList.remove('completed');
            }
            updateTaskCounts();
        });
        
        input.value = '';
        updateTaskCounts();
    }
}

// Add new grocery item
document.getElementById('add-grocery-btn').addEventListener('click', function() {
    addNewGrocery();
});

document.getElementById('new-grocery').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addNewGrocery();
    }
});

function addNewGrocery() {
    const input = document.getElementById('new-grocery');
    const groceryText = input.value.trim();
    
    if (groceryText) {
        const groceryContainer = document.querySelector('.grocery-list > div:first-child');
        const newGrocery = document.createElement('div');
        newGrocery.className = 'grocery-item';
        newGrocery.innerHTML = `
            <input type="checkbox" class="grocery-checkbox" id="grocery-${Date.now()}">
            <label for="grocery-${Date.now()}">${groceryText}</label>
        `;
        
        groceryContainer.appendChild(newGrocery);
        
        // Add event listener to new checkbox
        newGrocery.querySelector('.grocery-checkbox').addEventListener('change', function() {
            const label = this.nextElementSibling;
            if (this.checked) {
                label.classList.add('completed');
            } else {
                label.classList.remove('completed');
            }
        });
        
        input.value = '';
    }
}

// Update task counts based on completion
function updateTaskCounts() {
    const totalTasks = document.querySelectorAll('.task-checkbox').length;
    const completedTasks = document.querySelectorAll('.task-checkbox:checked').length;
    const remainingTasks = totalTasks - completedTasks;
    
    // Update the "Others" count (simplified version)
    document.querySelector('.others .task-count').textContent = remainingTasks;
}

// Initialize with some completed tasks for demo
document.addEventListener('DOMContentLoaded', function() {
    // Mark some tasks as completed for demo
    setTimeout(() => {
        document.getElementById('water').checked = true;
        document.getElementById('water').nextElementSibling.classList.add('completed');
        
        document.getElementById('honey').checked = true;
        document.getElementById('honey').nextElementSibling.classList.add('completed');
        
        document.getElementById('butter').checked = true;
        document.getElementById('butter').nextElementSibling.classList.add('completed');
        
        document.getElementById('table').checked = true;
        document.getElementById('table').nextElementSibling.classList.add('completed');
        
        updateTaskCounts();
    }, 500);
});