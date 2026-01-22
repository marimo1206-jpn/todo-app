'use strict';

const assert = require('assert');
const {
  MAX_TITLE_LENGTH,
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo,
  toggleComplete,
  filterByStatus
} = require('../src/todo');

let testCount = 0;
let passCount = 0;

function test(name, fn) {
  testCount++;
  try {
    fn();
    passCount++;
    console.log(`  ✓ ${name}`);
  } catch (error) {
    console.log(`  ✗ ${name}`);
    console.log(`    ${error.message}`);
  }
}

console.log('\n=== createTodo テスト ===');

test('正常にTODOを作成できる', () => {
  const todo = createTodo('テストタスク');
  assert.strictEqual(todo.title, 'テストタスク');
  assert.strictEqual(todo.completed, false);
  assert.ok(todo.id);
  assert.ok(todo.createdAt);
  assert.ok(todo.updatedAt);
});

test('タイトルの前後の空白が除去される', () => {
  const todo = createTodo('  トリムテスト  ');
  assert.strictEqual(todo.title, 'トリムテスト');
});

test('空のタイトルでエラーになる', () => {
  assert.throws(() => createTodo(''), /タイトルは必須です/);
});

test('空白のみのタイトルでエラーになる', () => {
  assert.throws(() => createTodo('   '), /タイトルは必須です/);
});

test('nullのタイトルでエラーになる', () => {
  assert.throws(() => createTodo(null), /タイトルは必須です/);
});

test('長すぎるタイトルでエラーになる', () => {
  const longTitle = 'a'.repeat(MAX_TITLE_LENGTH + 1);
  assert.throws(() => createTodo(longTitle), /文字以内にしてください/);
});

console.log('\n=== getTodoById テスト ===');

test('存在するIDでTODOを取得できる', () => {
  const todo = createTodo('検索テスト');
  const todos = [todo];
  const found = getTodoById(todos, todo.id);
  assert.strictEqual(found.title, '検索テスト');
});

test('存在しないIDでnullを返す', () => {
  const todos = [createTodo('テスト')];
  const found = getTodoById(todos, 'nonexistent');
  assert.strictEqual(found, null);
});

console.log('\n=== getAllTodos テスト ===');

test('全てのTODOを取得できる', () => {
  const todos = [createTodo('タスク1'), createTodo('タスク2')];
  const all = getAllTodos(todos);
  assert.strictEqual(all.length, 2);
});

test('元の配列のコピーを返す', () => {
  const todos = [createTodo('テスト')];
  const all = getAllTodos(todos);
  assert.notStrictEqual(all, todos);
});

console.log('\n=== updateTodo テスト ===');

test('タイトルを更新できる', () => {
  const todo = createTodo('元のタイトル');
  const todos = [todo];
  const updated = updateTodo(todos, todo.id, { title: '新しいタイトル' });
  assert.strictEqual(updated[0].title, '新しいタイトル');
});

test('更新時にupdatedAtが変更される', () => {
  const todo = createTodo('テスト');
  const originalUpdatedAt = todo.updatedAt;
  const todos = [todo];

  // 少し待ってから更新
  const updated = updateTodo(todos, todo.id, { title: '更新' });
  assert.ok(updated[0].updatedAt >= originalUpdatedAt);
});

test('存在しないIDで更新するとエラーになる', () => {
  const todos = [createTodo('テスト')];
  assert.throws(() => updateTodo(todos, 'nonexistent', { title: '更新' }), /見つかりません/);
});

test('空のタイトルで更新するとエラーになる', () => {
  const todo = createTodo('テスト');
  const todos = [todo];
  assert.throws(() => updateTodo(todos, todo.id, { title: '' }), /タイトルは必須です/);
});

console.log('\n=== deleteTodo テスト ===');

test('TODOを削除できる', () => {
  const todo = createTodo('削除テスト');
  const todos = [todo];
  const remaining = deleteTodo(todos, todo.id);
  assert.strictEqual(remaining.length, 0);
});

test('存在しないIDで削除するとエラーになる', () => {
  const todos = [createTodo('テスト')];
  assert.throws(() => deleteTodo(todos, 'nonexistent'), /見つかりません/);
});

console.log('\n=== toggleComplete テスト ===');

test('false から true に切り替えられる', () => {
  const todo = createTodo('切り替えテスト');
  const todos = [todo];
  const toggled = toggleComplete(todos, todo.id);
  assert.strictEqual(toggled[0].completed, true);
});

test('true から false に切り替えられる', () => {
  const todo = createTodo('切り替えテスト');
  todo.completed = true;
  const todos = [todo];
  const toggled = toggleComplete(todos, todo.id);
  assert.strictEqual(toggled[0].completed, false);
});

test('存在しないIDで切り替えるとエラーになる', () => {
  const todos = [createTodo('テスト')];
  assert.throws(() => toggleComplete(todos, 'nonexistent'), /見つかりません/);
});

console.log('\n=== filterByStatus テスト ===');

test('完了したTODOのみフィルタできる', () => {
  const todo1 = createTodo('完了タスク');
  todo1.completed = true;
  const todo2 = createTodo('未完了タスク');
  const todos = [todo1, todo2];

  const completed = filterByStatus(todos, true);
  assert.strictEqual(completed.length, 1);
  assert.strictEqual(completed[0].title, '完了タスク');
});

test('未完了のTODOのみフィルタできる', () => {
  const todo1 = createTodo('完了タスク');
  todo1.completed = true;
  const todo2 = createTodo('未完了タスク');
  const todos = [todo1, todo2];

  const pending = filterByStatus(todos, false);
  assert.strictEqual(pending.length, 1);
  assert.strictEqual(pending[0].title, '未完了タスク');
});

console.log('\n========================');
console.log(`テスト結果: ${passCount}/${testCount} 成功`);

if (passCount === testCount) {
  console.log('全てのテストが成功しました！\n');
  process.exit(0);
} else {
  console.log(`${testCount - passCount} 件のテストが失敗しました\n`);
  process.exit(1);
}
