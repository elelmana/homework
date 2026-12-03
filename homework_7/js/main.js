"use strict";

const todoKeys = {
  id: "id",
  text: "text",
  is_completed: "is_completed",
};

let todos = [];
const errTodoNotFound = (todoId) => `Todo with id ${todoId} not found`;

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
    console.error(errTodoNotFound(todoId));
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
    console.error(errTodoNotFound(todoId));
    return todos;
  }
  todos.splice(todoIndex, 1);
  console.log(`Задача с id "${id}" удалена`);
  return todos;
};
