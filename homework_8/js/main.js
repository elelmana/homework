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

// При помощи метода querySelector получаем элементы .form, .input и .todos
// Создаем функцию createTodoElement(text), которая будет создавать todo в виде разметки
// Создаем функцию handleCreateTodo(todos, text), которая будет вызывать createTodo и createTodoElement

const form = document.querySelector(".form");
const input = document.querySelector(".input");
const todosList = document.querySelector(".todos");

function createTodoElement(text) {
  const todoItem = document.createElement("li");
  todoItem.classList.add("todo");
  const todoText = document.createElement("div");
  todoText.classList.add("todo-text");
  todoText.textContent = text;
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
  return todoItem
}

function handleCreateTodo(todos, text) {
  const todo = createTodo(todos,text)
  const todoElement = createTodoElement(text)
  todosElement.prepend(todoElement)
}
