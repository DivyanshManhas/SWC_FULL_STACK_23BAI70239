const task = document.getElementById('task-input');

const add_button = document.getElementById('add-button');

const task_list = document.getElementById('task-list');

const filter = document.getElementById('filter-input');

add_button.addEventListener('click', () => {
    
    const li = document.createElement('li');

    const check = document.createElement('input');

    const del_btn = document.createElement('button');

    const task_text = document.createElement('span');
    task_text.textContent = task.value;

    check.addEventListener('change', () => {
        if (check.checked) {
            task_text.classList.add('completed');
        } else {
            task_text.classList.remove('completed');
        }
    });

    del_btn.addEventListener('click', () => {
        li.remove();
    });

    check.type = 'checkbox';
    del_btn.textContent = "delete";

    li.appendChild(check);
    li.appendChild(task_text);
    li.appendChild(del_btn);

    task_list.appendChild(li);

    task.value = "";
});

filter.addEventListener('', () => {
    let value = filter.value;

    let all_items = task_list.childNodes;

    
});