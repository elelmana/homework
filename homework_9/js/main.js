"use strict";

const todoKeys = {
  id: "id",
  text: "text",
  is_completed: "is_completed",
};

let todos = [];

const errTodoNotFound = (id) => `Todo with id ${id} not found`;

const getNewTodoId = (todos) =>
  todos.reduce((maxId, todo) => Math.max(maxId, todo[todoKeys.id]), 0) + 1;

const createTodo = (todos, text) => {
  const newTodo = {
    [todoKeys.id]: getNewTodoId(todos),
    [todoKeys.text]: text,
    [todoKeys.is_completed]: false,
  };
  todos.push(newTodo);
  return newTodo;
};

const completeTodoById = (todos, id) => {
  const todo = todos.find((item) => item[todoKeys.id] === id);
  if (todo === undefined) {
    console.error(errTodoNotFound(id));
    return null;
  }
  if (todo[todoKeys.is_completed] === false) {
    todo[todoKeys.is_completed] = true;
  } else {
    todo[todoKeys.is_completed] = false;
  }
  return todo;
  // todo.is_completed = !todo.iscompleted;
  // return todo
};

const deleteTodoById = (todos, id) => {
  const todoIndex = todos.findIndex((item) => item[todoKeys.id] === id);
  if (todoIndex === -1) {
    console.error(errTodoNotFound(id));
    return todos;
  }
  todos.splice(todoIndex, 1);
  console.log(`Задача с id "${id}" удалена`);
  return todos;
};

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

function handleCreateTodo(todos, text) {
  const todo = createTodo(todos, text);
  const todoElement = createTodoElement(todo);
  todosElement.prepend(todoElement);
}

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
    todo.classList.toggle("completed");
  }

  if (target.classList.contains("button-delete")) {
    deleteTodoById(todos, todoId);
    todo.remove();
  }
});
