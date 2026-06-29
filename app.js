const STORAGE_KEY = 'todos_v1';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');

    let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

    function save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    }

    function render() {
        list.innerHTML = '';
        if (todos.length === 0) {
            const li = document.createElement('li');
            li.className = 'empty';
            li.textContent = 'No tasks yet.';
            list.appendChild(li);
            return;
        }

        todos.forEach((task, index) => {
            const li = document.createElement('li');
            li.dataset.index = index;

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = !!task.completed;
            checkbox.className = 'toggle';

            const span = document.createElement('span');
            span.textContent = task.text;
            if (task.completed) span.classList.add('completed');

            const del = document.createElement('button');
            del.className = 'delete';
            del.type = 'button';
            del.textContent = 'Delete';

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(del);
            list.appendChild(li);
        });
    }

    function addTask(text) {
        const trimmed = (text || '').trim();
        if (!trimmed) return;
        todos.push({ text: trimmed, completed: false });
        save();
        render();
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        addTask(input.value);
        input.value = '';
        input.focus();
    });

    list.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete')) {
            const li = e.target.closest('li');
            const idx = Number(li.dataset.index);
            todos.splice(idx, 1);
            save();
            render();
        }
    });

    list.addEventListener('change', (e) => {
        if (e.target.classList.contains('toggle')) {
            const li = e.target.closest('li');
            const idx = Number(li.dataset.index);
            todos[idx].completed = e.target.checked;
            save();
            render();
        }
    });

    render();
});