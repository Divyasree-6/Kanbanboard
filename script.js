const tasks = [
    { id: 1, title: 'Develop Homepage', desc: 'Seisetse /ipsow', date: 'Due 13. 39 Piar', time: '20 hund', status: 'todo', color: 'blue' },
    { id: 2, title: 'Firgnttiende', desc: 'Seisetse /ipsow', date: 'Due 13. 37 Ziar', time: '20 hund', status: 'todo', color: 'orange' },
    { id: 3, title: 'Indxcleite Auxhietsup', desc: 'Seisetse /ipsow', date: 'Due 13. 33 Siar', time: '20 hund', status: 'todo', color: 'blue' },
    { id: 4, title: 'Cogits\'nade', desc: 'Seisetse /ipsow', date: 'Due 13. 33 Ziar', time: '20 hund', status: 'todo', color: 'blue' },
    { id: 5, title: 'Srgiafy', desc: 'Seisetse /ipsow', date: 'Due 13. 39 Ziar', time: '20 hund', status: 'todo', color: 'orange' },
    { id: 6, title: 'Pelierrity', desc: 'Seisetse /ipsow', date: 'Due 13. 39 Piar', time: '20 hund', status: 'todo', color: 'blue' },
    { id: 7, title: 'Hovierdit', desc: 'Seisetse /ipsow', date: 'Due 13. 37 Piar', time: '20 hund', status: 'todo', color: 'blue' },
    { id: 8, title: 'Navesm Pdxdpa', desc: 'Seisetse /ipsow', date: 'Due 13. 37 Piar', time: '20 hund', status: 'todo', color: 'blue' },
    
    { id: 9, title: 'Implement User', desc: 'Seisetse /ipsow', date: 'Due 13. 32 Siar', time: '20 hund', status: 'progress', color: 'green' },
    { id: 10, title: 'Implement Authentication', desc: 'Seisetse /ipsow', date: 'Due 13. 33 Ziar', time: '23 hund', status: 'progress', color: 'green' },
    { id: 11, title: 'Replacemoir User', desc: 'Seisetse /ipsow', date: 'Due 13. 39 Ziar', time: '20 hund', status: 'progress', color: 'green' },
    { id: 12, title: 'Selruxnd', desc: 'Seisetse /ipsow', date: 'Due 13. 19 Piar', time: '20 hund', status: 'progress', color: 'green' },
    { id: 13, title: 'Write Blog Post on', desc: 'Seisetse /ipsow', date: 'Due 13. 30 Piar', time: '23 hund', status: 'progress', color: 'yellow' },
    { id: 14, title: 'Rostler lity', desc: 'Seisetse /ipsow', date: 'Due 13. 49 Piar', time: '20 hund', status: 'progress', color: 'yellow' },
    { id: 15, title: 'Ooi UX RDan Gateway', desc: 'Seisetse /ipsow', date: 'Due 13. 35 Piar', time: '20 hund', status: 'progress', color: 'yellow' },
    { id: 16, title: 'Reactlify', desc: 'Seisetse /ipsow', date: 'Due 13. 35 Piar', time: '20 hund', status: 'progress', color: 'green' },
    
    { id: 17, title: 'FraetGivius', desc: 'Seisetse /ipsow', date: 'Due 13. 33 Ziar', time: '20 hund', status: 'review', color: 'purple' },
    { id: 18, title: 'Rogute Pinter', desc: 'Seisetse /ipsow', date: 'Due 13. 22 Siar', time: '20 hund', status: 'review', color: 'blue' },
    { id: 19, title: 'Roaleg Fer Hisilee', desc: 'Seisetse /ipsow', date: 'Due 13. 34 Siar', time: '20 hund', status: 'review', color: 'purple' },
    { id: 20, title: 'Repi\'Con Fielen', desc: 'Seisetse /ipsow', date: 'Due 13. 34 Ziar', time: '20 hund', status: 'review', color: 'purple' },
    { id: 21, title: 'Vioeite:iterio lir Cialé', desc: 'Seisetse /ipsow', date: 'Due 13. 37 Ziar', time: '20 hund', status: 'review', color: 'purple' },
    { id: 22, title: 'Finalize its Payment', desc: 'Seisetse /ipsow', date: 'Due 13. 39 Piar', time: '23 hund', status: 'review', color: 'purple' },
    
    { id: 23, title: 'Reslop Horypair', desc: 'Seisetse /ipsow', date: 'Due 13. 37 Piar', time: '20 hund', status: 'done', color: 'blue' },
    { id: 24, title: 'Write Blog Post on', desc: 'Seisetse /ipsow', date: 'Due 13. 33 Piar', time: '20 hund', status: 'done', color: 'green' },
    { id: 25, title: 'Yrite:chrbn UAUA Xé-dp', desc: 'Seisetse /ipsow', date: 'Due 13. 19 Piar', time: '20 hund', status: 'done', color: 'yellow' },
    { id: 26, title: 'Ultionts sn Diundaen', desc: 'Seisetse /ipsow', date: 'Due 13. 19 Piar', time: '20 hund', status: 'done', color: 'green' },
    { id: 27, title: 'Finalize Payment Gateway', desc: 'Seisetse /ipsow', date: 'Due 12. 33 Piar', time: '23 hund', status: 'done', color: 'purple' },
    { id: 28, title: 'Renpt Roder', desc: 'Seisetse /ipsow', date: 'Due 13. 33 Piar', time: '20 hund', status: 'done', color: 'red' },
    { id: 29, title: 'Snnkbke', desc: 'Seisetse /ipsow', date: 'Due 13. 39 Piar', time: '20 hund', status: 'done', color: 'yellow' }
];

let draggedTask = null;

document.addEventListener('DOMContentLoaded', () => {
    renderAllTasks();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('newTaskBtn').addEventListener('click', openModal);
    document.getElementById('saveTaskBtn').addEventListener('click', saveTask);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('addColumnBtn').addEventListener('click', addColumn);
    document.getElementById('filterBtn').addEventListener('click', filterTasks);
    document.getElementById('archiveBtn').addEventListener('click', viewArchive);
    
    document.getElementById('taskModal').addEventListener('click', (e) => {
        if (e.target.id === 'taskModal') closeModal();
    });
}

function renderAllTasks() {
    document.getElementById('todoTasks').innerHTML = '';
    document.getElementById('progressTasks').innerHTML = '';
    document.getElementById('reviewTasks').innerHTML = '';
    document.getElementById('doneTasks').innerHTML = '';
    
    tasks.forEach(task => renderTask(task));
    setupDragAndDrop();
}

function renderTask(task) {
    const taskCard = document.createElement('div');
    taskCard.className = 'task-card';
    taskCard.draggable = true;
    taskCard.dataset.id = task.id;
    taskCard.dataset.color = task.color;
    
    taskCard.innerHTML = `
        <div class="task-header">
            <div class="task-title">
                <div class="task-icon"></div>
                ${task.title}
            </div>
            <span class="task-badge">Wante</span>
        </div>
        <div class="task-desc">${task.desc}</div>
        <div class="task-footer">
            <div class="task-meta">
                <div class="task-avatar"></div>
                <span class="task-date">${task.date}</span>
            </div>
            <span class="task-time">${task.time}</span>
        </div>
    `;
    
    // Add double-click to delete
    taskCard.addEventListener('dblclick', () => deleteTask(task.id));
    
    const container = document.getElementById(`${task.status}Tasks`);
    if (container) container.appendChild(taskCard);
}

function setupDragAndDrop() {
    const taskCards = document.querySelectorAll('.task-card');
    const containers = document.querySelectorAll('.tasks-container');
    
    taskCards.forEach(card => {
        card.addEventListener('dragstart', handleDragStart);
        card.addEventListener('dragend', handleDragEnd);
    });
    
    containers.forEach(container => {
        container.addEventListener('dragover', handleDragOver);
        container.addEventListener('drop', handleDrop);
        container.addEventListener('dragenter', handleDragEnter);
        container.addEventListener('dragleave', handleDragLeave);
    });
}

function handleDragStart(e) {
    draggedTask = this;
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function handleDragEnd(e) {
    this.classList.remove('dragging');
}

function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function handleDragEnter(e) {
    if (e.target.classList.contains('tasks-container')) {
        e.target.style.background = '#e5e7eb';
    }
}

function handleDragLeave(e) {
    if (e.target.classList.contains('tasks-container')) {
        e.target.style.background = '';
    }
}

function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.target.classList.contains('tasks-container')) {
        e.target.style.background = '';
        const taskId = parseInt(draggedTask.dataset.id);
        const newStatus = e.target.id.replace('Tasks', '');
        
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.status = newStatus;
            renderAllTasks();
        }
    } else if (e.target.closest('.tasks-container')) {
        const container = e.target.closest('.tasks-container');
        container.style.background = '';
        const taskId = parseInt(draggedTask.dataset.id);
        const newStatus = container.id.replace('Tasks', '');
        
        const task = tasks.find(t => t.id === taskId);
        if (task) {
            task.status = newStatus;
            renderAllTasks();
        }
    }
}

function openModal() {
    document.getElementById('taskModal').classList.add('active');
}

function closeModal() {
    document.getElementById('taskModal').classList.remove('active');
    document.getElementById('taskTitle').value = '';
    document.getElementById('taskDesc').value = '';
}

function saveTask() {
    const title = document.getElementById('taskTitle').value;
    const desc = document.getElementById('taskDesc').value;
    const status = document.getElementById('taskStatus').value;
    
    if (!title) {
        alert('Please enter a task title');
        return;
    }
    
    const colors = ['blue', 'green', 'purple', 'orange', 'yellow', 'red'];
    const newTask = {
        id: Date.now(),
        title,
        desc: desc || 'Seisetse /ipsow',
        date: `Due ${new Date().toLocaleDateString('en-GB').substring(0, 5)} Piar`,
        time: '20 hund',
        status,
        color: colors[Math.floor(Math.random() * colors.length)]
    };
    
    tasks.push(newTask);
    renderAllTasks();
    closeModal();
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const taskCards = document.querySelectorAll('.task-card');
    
    taskCards.forEach(card => {
        const title = card.querySelector('.task-title').textContent.toLowerCase();
        if (title.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function addColumn() {
    const columnName = prompt('Enter column name:');
    if (!columnName) return;
    
    const board = document.getElementById('kanbanBoard');
    const newColumn = document.createElement('div');
    newColumn.className = 'column';
    newColumn.dataset.status = columnName.toLowerCase().replace(/\s+/g, '');
    
    newColumn.innerHTML = `
        <div class="column-header">
            <h3>${columnName}</h3>
        </div>
        <div class="tasks-container" id="${columnName.toLowerCase().replace(/\s+/g, '')}Tasks"></div>
    `;
    
    board.appendChild(newColumn);
    setupDragAndDrop();
}

function filterTasks() {
    const filter = prompt('Filter by color (blue, green, purple, orange, yellow, red):');
    if (!filter) return;
    
    const taskCards = document.querySelectorAll('.task-card');
    taskCards.forEach(card => {
        if (card.dataset.color === filter.toLowerCase()) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function viewArchive() {
    alert('Archive feature - showing completed tasks from previous sprints');
}

function deleteTask(taskId) {
    if (confirm('Delete this task?')) {
        const index = tasks.findIndex(t => t.id === taskId);
        if (index > -1) {
            tasks.splice(index, 1);
            renderAllTasks();
        }
    }
}
