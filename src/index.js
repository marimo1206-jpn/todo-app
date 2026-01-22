'use strict';

const fs = require('fs');
const path = require('path');
const {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  toggleComplete,
  filterByStatus
} = require('./todo');

const DATA_FILE = path.join(__dirname, '..', 'todos.json');

function loadTodos() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('データの読み込みに失敗しました:', error.message);
  }
  return [];
}

function saveTodos(todos) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2), 'utf8');
  } catch (error) {
    console.error('データの保存に失敗しました:', error.message);
  }
}

function formatTodo(todo) {
  const status = todo.completed ? '[✓]' : '[ ]';
  return `${status} ${todo.id}: ${todo.title}`;
}

function showHelp() {
  console.log(`
TODO アプリ - 使い方

コマンド:
  add <タイトル>           タスクを追加
  list [all|done|pending]  タスク一覧を表示
  done <ID>                完了状態を切り替え
  delete <ID>              タスクを削除
  clear                    全てのタスクを削除
  stats                    統計を表示
  help                     このヘルプを表示

例:
  npm start add "買い物に行く"
  npm start list
  npm start done abc123
  npm start list done
`);
}

function handleAdd(args) {
  const title = args.join(' ');
  if (!title) {
    console.error('エラー: タイトルを指定してください');
    console.log('使い方: npm start add "タスク名"');
    return;
  }

  try {
    const todos = loadTodos();
    const newTodo = createTodo(title);
    todos.push(newTodo);
    saveTodos(todos);
    console.log('追加しました:', formatTodo(newTodo));
  } catch (error) {
    console.error('エラー:', error.message);
  }
}

function handleList(filter) {
  const todos = loadTodos();
  let filtered;

  switch (filter) {
    case 'done':
      filtered = filterByStatus(todos, true);
      console.log('\n=== 完了したタスク ===');
      break;
    case 'pending':
      filtered = filterByStatus(todos, false);
      console.log('\n=== 未完了のタスク ===');
      break;
    default:
      filtered = getAllTodos(todos);
      console.log('\n=== 全てのタスク ===');
  }

  if (filtered.length === 0) {
    console.log('タスクがありません');
  } else {
    filtered.forEach(todo => console.log(formatTodo(todo)));
  }
  console.log('');
}

function handleDone(id) {
  if (!id) {
    console.error('エラー: IDを指定してください');
    console.log('使い方: npm start done <ID>');
    return;
  }

  try {
    let todos = loadTodos();
    const todo = getTodoById(todos, id);
    if (!todo) {
      console.error('エラー: 指定されたIDのタスクが見つかりません');
      return;
    }

    todos = toggleComplete(todos, id);
    saveTodos(todos);

    const updated = getTodoById(todos, id);
    const action = updated.completed ? '完了にしました' : '未完了に戻しました';
    console.log(`${action}:`, formatTodo(updated));
  } catch (error) {
    console.error('エラー:', error.message);
  }
}

function handleDelete(id) {
  if (!id) {
    console.error('エラー: IDを指定してください');
    console.log('使い方: npm start delete <ID>');
    return;
  }

  try {
    let todos = loadTodos();
    const todo = getTodoById(todos, id);
    if (!todo) {
      console.error('エラー: 指定されたIDのタスクが見つかりません');
      return;
    }

    todos = deleteTodo(todos, id);
    saveTodos(todos);
    console.log('削除しました:', formatTodo(todo));
  } catch (error) {
    console.error('エラー:', error.message);
  }
}

function handleClear() {
  const todos = loadTodos();
  if (todos.length === 0) {
    console.log('削除するタスクがありません');
    return;
  }

  saveTodos([]);
  console.log(`${todos.length} 件のタスクを削除しました`);
}

function handleStats() {
  const todos = loadTodos();
  const completed = filterByStatus(todos, true).length;
  const pending = filterByStatus(todos, false).length;
  const total = todos.length;

  console.log('\n=== 統計 ===');
  console.log(`全タスク:   ${total} 件`);
  console.log(`完了:       ${completed} 件`);
  console.log(`未完了:     ${pending} 件`);
  if (total > 0) {
    const percentage = Math.round((completed / total) * 100);
    console.log(`完了率:     ${percentage}%`);
  }
  console.log('');
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  const commandArgs = args.slice(1);

  switch (command) {
    case 'add':
      handleAdd(commandArgs);
      break;
    case 'list':
      handleList(commandArgs[0]);
      break;
    case 'done':
      handleDone(commandArgs[0]);
      break;
    case 'delete':
      handleDelete(commandArgs[0]);
      break;
    case 'clear':
      handleClear();
      break;
    case 'stats':
      handleStats();
      break;
    case 'help':
    case undefined:
      showHelp();
      break;
    default:
      console.error(`不明なコマンド: ${command}`);
      showHelp();
  }
}

main();
