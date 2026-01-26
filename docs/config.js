'use strict';

var CONFIG = {
  STORAGE_KEY: 'todos',
  MAX_TITLE_LENGTH: 100
};

var MESSAGES = {
  EMPTY_TITLE: 'タイトルを入力してください',
  TITLE_TOO_LONG: 'タイトルは' + CONFIG.MAX_TITLE_LENGTH + '文字以内にしてください',
  NO_TODOS: 'タスクがありません',
  CONFIRM_CLEAR: '全てのタスクを削除しますか？',
  CONFIRM_DELETE: 'このタスクを削除しますか？'
};
