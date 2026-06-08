const clearStorageBtn = document.querySelector('#reset')
const input = document.querySelector('#input')
const taskList = document.querySelector('#list')
const addBtn = document.querySelector('#set')

let tasks = JSON.parse(localStorage.getItem('myDailyTasks')) || []

function renderTasks() {
    taskList.innerHTML = ''

    tasks.forEach(task => {
        const li = document.createElement('li')

        const span = document.createElement('span')
        span.textContent = task.title
        if (task.done) span.classList.add('completed')
        li.appendChild(span)

        const doneBtn = document.createElement('button')
        doneBtn.className = 'btn-done'
        doneBtn.textContent = task.done ? 'Отменить' : 'Выполнить'
        doneBtn.addEventListener('click', () => toggleDone(task.id))
        li.appendChild(doneBtn)

        const delBtn = document.createElement('button')
        delBtn.className = 'btn-delete'
        delBtn.textContent = 'Удалить'
        delBtn.addEventListener('click', () => deleteTask(task.id))
        li.appendChild(delBtn)

        const btnGroup = document.createElement('div')
        btnGroup.className = 'btn-group'

        btnGroup.appendChild(doneBtn)
        btnGroup.appendChild(delBtn)
        li.appendChild(btnGroup)

        taskList.appendChild(li)
    });
}

function addTask() {
    const title = input.value.trim()
    if (title === "") {
        alert('Пожалуйста, введите название дела!')
        return
    }

    const newTask = {
        id: crypto.randomUUID(), 
        title: title,
        done: false
    };
    tasks.push(newTask)
    saveAndRender()
    input.value = ''
    input.focus()
}

function toggleDone(id) {
    tasks = tasks.map(task => 
        task.id === id ? { ...task, done: !task.done } : task
    )
    saveAndRender()
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id)
    saveAndRender()
}

function clearAllTasks() {
    localStorage.removeItem('myDailyTasks')
    tasks = []
    renderTasks()
    alert('Все дела удалены, хранилище очищено!')
}

function saveAndRender() {
    localStorage.setItem('myDailyTasks', JSON.stringify(tasks))
    renderTasks()
}

addBtn.addEventListener('click', addTask)
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask()
    }
})
clearStorageBtn.addEventListener('click', clearAllTasks)

renderTasks()