'use strict';

const MAX_TITLE_LENGTH = 100;

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function createTodo(title) {
  if (!title || typeof title !== 'string' || title.trim() === '') {
    throw new Error('タイトルは必須です');
  }

  const trimmedTitle = title.trim();
  if (trimmedTitle.length > MAX_TITLE_LENGTH) {
    throw new Error(`タイトルは${MAX_TITLE_LENGTH}文字以内にしてください`);
  }

  const now = new Date().toISOString();
  return {
    id: generateId(),
    title: trimmedTitle,
    completed: false,
    createdAt: now,
    updatedAt: now
  };
}

function getAllTodos(todos) {
  return [...todos];
}

function getTodoById(todos, id) {
  return todos.find(todo => todo.id === id) || null;
}

function updateTodo(todos, id, updates) {
  const index = todos.findIndex(todo => todo.id === id);
  if (index === -1) {
    throw new Error('指定されたTODOが見つかりません');
  }

  const todo = todos[index];
  const updatedTodo = {
    ...todo,
    ...updates,
    id: todo.id,
    createdAt: todo.createdAt,
    updatedAt: new Date().toISOString()
  };

  if (updates.title !== undefined) {
    if (!updates.title || updates.title.trim() === '') {
      throw new Error('タイトルは必須です');
    }
    if (updates.title.trim().length > MAX_TITLE_LENGTH) {
      throw new Error(`タイトルは${MAX_TITLE_LENGTH}文字以内にしてください`);
    }
    updatedTodo.title = updates.title.trim();
  }

  const newTodos = [...todos];
  newTodos[index] = updatedTodo;
  return newTodos;
}

function deleteTodo(todos, id) {
  const index = todos.findIndex(todo => todo.id === id);
  if (index === -1) {
    throw new Error('指定されたTODOが見つかりません');
  }
  return todos.filter(todo => todo.id !== id);
}

function toggleComplete(todos, id) {
  const todo = getTodoById(todos, id);
  if (!todo) {
    throw new Error('指定されたTODOが見つかりません');
  }
  return updateTodo(todos, id, { completed: !todo.completed });
}

function filterByStatus(todos, completed) {
  return todos.filter(todo => todo.completed === completed);
}

module.exports = {
  MAX_TITLE_LENGTH,
  generateId,
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  toggleComplete,
  filterByStatus
};
