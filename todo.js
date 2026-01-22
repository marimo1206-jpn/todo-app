'use strict';

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function createTodo(title) {
  var trimmedTitle = title.trim();
  if (!trimmedTitle) {
    throw new Error(MESSAGES.EMPTY_TITLE);
  }
  if (trimmedTitle.length > CONFIG.MAX_TITLE_LENGTH) {
    throw new Error(MESSAGES.TITLE_TOO_LONG);
  }

  var now = new Date().toISOString();
  return {
    id: generateId(),
    title: trimmedTitle,
    completed: false,
    createdAt: now,
    updatedAt: now
  };
}

function getAllTodos(todos) {
  return todos.slice();
}

function getTodoById(todos, id) {
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id === id) {
      return todos[i];
    }
  }
  return null;
}

function updateTodo(todos, id, updates) {
  var newTodos = [];
  var found = false;

  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id === id) {
      found = true;
      var updated = {};
      for (var key in todos[i]) {
        updated[key] = todos[i][key];
      }
      for (var updateKey in updates) {
        if (updateKey !== 'id' && updateKey !== 'createdAt') {
          updated[updateKey] = updates[updateKey];
        }
      }
      updated.updatedAt = new Date().toISOString();
      newTodos.push(updated);
    } else {
      newTodos.push(todos[i]);
    }
  }

  if (!found) {
    throw new Error('指定されたTODOが見つかりません');
  }

  return newTodos;
}

function deleteTodo(todos, id) {
  var newTodos = [];
  var found = false;

  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id === id) {
      found = true;
    } else {
      newTodos.push(todos[i]);
    }
  }

  if (!found) {
    throw new Error('指定されたTODOが見つかりません');
  }

  return newTodos;
}

function toggleComplete(todos, id) {
  var todo = getTodoById(todos, id);
  if (!todo) {
    throw new Error('指定されたTODOが見つかりません');
  }
  return updateTodo(todos, id, { completed: !todo.completed });
}

function filterByStatus(todos, completed) {
  var filtered = [];
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].completed === completed) {
      filtered.push(todos[i]);
    }
  }
  return filtered;
}
