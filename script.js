document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const list = document.getElementById('todo-list');

    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    const render = () => {
        list.innerHTML = '';
        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.style.display = 'flex';
            li.style.justifyContent = 'space-between';
            li.style.alignItems = 'center';
            li.style.padding = '12px 16px';
            li.style.background = 'rgba(15, 23, 42, 0.4)';
            li.style.border = '1px solid var(--panel-border)';
            li.style.borderRadius = '12px';
            li.style.color = todo.completed ? 'var(--text-muted)' : 'var(--text-main)';
            li.style.textDecoration = todo.completed ? 'line-through' : 'none';

            const textSpan = document.createElement('span');
            textSpan.textContent = todo.text;
            textSpan.style.cursor = 'pointer';
            textSpan.onclick = () => toggleTodo(index);

            const delBtn = document.createElement('button');
            delBtn.innerHTML = '×';
            delBtn.style.background = 'transparent';
            delBtn.style.border = 'none';
            delBtn.style.color = 'var(--danger)';
            delBtn.style.fontSize = '1.5rem';
            delBtn.style.cursor = 'pointer';
            delBtn.onclick = () => deleteTodo(index);

            li.appendChild(textSpan);
            li.appendChild(delBtn);
            list.appendChild(li);
        });
        save();
    };

    const addTodo = () => {
        const text = input.value.trim();
        if (text) {
            todos.push({ text, completed: false });
            input.value = '';
            render();
        }
    };

    const toggleTodo = (index) => {
        todos[index].completed = !todos[index].completed;
        render();
    };

    const deleteTodo = (index) => {
        todos.splice(index, 1);
        render();
    };

    const save = () => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    addBtn.addEventListener('click', addTodo);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    render();
});
