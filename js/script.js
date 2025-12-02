

let todoList = document.querySelector('#todoList')
let todoInput = document.querySelector('.todoInput')
let taskNumberDisplay = document.querySelector('span.totalTasks')
let doneTaskDisplay = document.querySelector('span.doneTaskNumber')
let totalTasks = 0;
let doneTasks = 0;


let addTasks = ()=>{
    totalTasks++
    taskNumberDisplay.innerHTML = totalTasks;
    // Creating necessary Elements
    let todoItems = document.createElement('div')
    let todoTask = document.createElement('input')
    let todoButtons = document.createElement('div')
    let editButton = document.createElement('button')
    let deleteButton = document.createElement('button')
    let doneButton = document.createElement('button')

    // Appending Childs into elements according to HTML structure

    todoList.appendChild(todoItems)
    todoItems.appendChild(todoTask)
    todoItems.appendChild(todoButtons)
    todoButtons.appendChild(editButton)
    todoButtons.appendChild(deleteButton)
    todoButtons.appendChild(doneButton)

    // Adding necessary classes for our styling

    todoItems.classList.add('todoItems')
    todoTask.classList.add('todoTask')
    todoButtons.classList.add('todoButtons')
    editButton.classList.add('editButton')
    deleteButton.classList.add('deleteButton')
    doneButton.classList.add('doneButton')

    // Adding HTML contents

    editButton.innerHTML = '<i class="fa-solid fa-pencil"></i>'
    deleteButton.innerHTML = '<i class="fa-solid fa-trash-can"></i>'
    doneButton.innerHTML = '<i class="fa-solid fa-check"></i>'

    //Input

    todoTask.value = todoInput.value
    todoTask.setAttribute('readonly', 'readonly')

    // Edit Button
    editButton.addEventListener('click', ()=>{
        if(editButton.innerHTML == '<i class="fa-solid fa-pencil"></i>'){
            todoTask.removeAttribute('readonly')
            editButton.innerHTML = '<i class="fa-solid fa-floppy-disk"></i>'
        }
        else{
            todoTask.setAttribute('readonly', 'readonly')
            editButton.innerHTML = '<i class="fa-solid fa-pencil"></i>'
        }
    })
    doneButton.addEventListener('click', ()=>{
        console.log('Done Button is working')
        todoItems.classList.add('doneTasks')
        doneTasks++
        doneButton.remove()
        editButton.remove()
        doneTaskDisplay.innerHTML = doneTasks
        console.log(todoItems.className)
    })
    deleteButton.addEventListener('click', ()=>{
        if(todoItems.className == 'todoItems doneTasks'){
            doneTasks--
            doneTaskDisplay.innerHTML = doneTasks
        }
        totalTasks--
        taskNumberDisplay.innerHTML = totalTasks;
        todoItems.remove()
    })
}