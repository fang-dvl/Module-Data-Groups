function populateTodoList(todos) {
  let list = document.getElementById("todo-list");
  // Write your code to create todo list elements with completed and delete buttons here, all todos should display inside the "todo-list" element.
  list.innerHTML = "";
  todos.forEach(todo => {
    const li = document.createElement("li");
    const todoText = document.createElement("p");
    todoText.textContent = todo.task;
    const completedIcon = document.createElement("i");
    completedIcon.className = "fa-check"; 
    completedIcon.textContent = "✔";
    const deleteIcon = document.createElement("i");
    deleteIcon.className = "fa-trash";      
    deleteIcon.textContent = "🗑";
    li.append(todoText,completedIcon,deleteIcon);
    list.append(li);
    completedIcon.addEventListener('click',()=>{
      todo.completed=!todo.completed;
      if (todo.completed) {li.style.textDecoration = "line-through";}
      else {li.style.textDecoration='none';}
       });
    deleteIcon.addEventListener('click',()=>{
      li.remove();
      const index = todos.indexOf(todo);
      todos.splice(index, 1);})
  });
}
// These are the same todos that currently display in the HTML
// You will want to remove the ones in the current HTML after you have created them using JavaScript
let todos = [
  { task: "Wash the dishes", completed: false },
  { task: "Do the shopping", completed: false },
];

populateTodoList(todos);
const newTodo = document.querySelector("#todoInput");
const submit = document.querySelector("#submit");
submit.addEventListener("click", addNewTodo);
// This function will take the value of the input field and add it as a new todo to the bottom of the todo list. These new todos will need the completed and delete buttons adding like normal.
function addNewTodo(event) {
  // The code below prevents the page from refreshing when we click the 'Add Todo' button.
  event.preventDefault();
  // Write your code here... and remember to reset the input field to be blank after creating a todo!
  todos.push({task: newTodo.value, completed: false });
  populateTodoList(todos);
  newTodo.value = "";
};


// Advanced challenge: Write a fucntion that checks the todos in the todo list and deletes the completed ones (we can check which ones are completed by seeing if they have the line-through styling applied or not).
function deleteAllCompletedTodos() {
  // Write your code here...
  const lis=document.querySelectorAll('li');
  for (let i=todos.length-1;i>-1;i--) {
    if (todos[i].completed) {
      lis[i].remove();
      todos.splice(i, 1)
    }
  }
}
const removeAll=document.querySelector('#remove-all-completed');
removeAll.addEventListener('click',deleteAllCompletedTodos);

