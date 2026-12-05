import { todoKeys } from "./constants.js";
import { createTodo, completeTodoById, deleteTodoById } from "./services.js";
import { setTodosToLocalStorage } from "./storage.js";

const formElement = document.querySelector(".form");
const inputElement = document.querySelector(".input");
const todosElement = document.querySelector(".todos");

function createTodoElement(todo) {
  const todoItem = document.createElement("li");
  todoItem.classList.add("todo");
  todoItem.dataset.id = todo[todoKeys.id];
  const todoText = document.createElement("div");
  todoText.classList.add("todo-text");
  todoText.textContent = todo[todoKeys.text];
  const todoActions = document.createElement("div");
  todoActions.classList.add("todo-actions");
  const buttonComplete = document.createElement("div");
  buttonComplete.classList.add("button-complete", "button");
  buttonComplete.innerHTML = "&#10004;";
  const buttonDelete = document.createElement("div");
  buttonDelete.classList.add("button-delete", "button");
  buttonDelete.innerHTML = "&#10006;";

  todoItem.insertAdjacentElement("afterbegin", todoText);
  todoItem.insertAdjacentElement("beforeend", todoActions);
  todoActions.insertAdjacentElement("afterbegin", buttonComplete);
  todoActions.insertAdjacentElement("beforeend", buttonDelete);
  return todoItem;
}

export const renderTodos = todos => {
  todosElement.innerHTML = "";
  todos.forEach((todo) => {
    const todoItem = createTodoElement(todo);
    if (todo[todoKeys.is_completed]) {
      todoItem.classList.add("completed");
    }
    todosElement.prepend(todoItem);
  });
};

function handleCreateTodo(todos, text) {
  const todo = createTodo(todos, text);
  const todoElement = createTodoElement(todo);
  setTodosToLocalStorage(todos);
  todosElement.prepend(todoElement);
}

export const initTodoHandlers = (todos) => {
  formElement.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = inputElement.value.trim();
    if (text == "") return;

    handleCreateTodo(todos, text);
    inputElement.value = "";
  });

  todosElement.addEventListener("click", ({ target }) => {
    const todo = target.closest(".todo");
    if (!todo) return;

    const todoId = Number(todo.dataset.id);

    if (target.classList.contains("button-complete")) {
      completeTodoById(todos, todoId);
      setTodosToLocalStorage(todos);
      todo.classList.toggle("completed");
    }

    if (target.classList.contains("button-delete")) {
      deleteTodoById(todos, todoId);
      setTodosToLocalStorage(todos);
      todo.remove();
    }
  });
};
