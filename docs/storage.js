'use strict';

var Storage = {
  load: function() {
    try {
      var data = localStorage.getItem(CONFIG.STORAGE_KEY);
      if (data) {
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('データの読み込みに失敗しました:', error);
    }
    return [];
  },

  save: function(todos) {
    try {
      localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(todos));
      return true;
    } catch (error) {
      console.error('データの保存に失敗しました:', error);
      return false;
    }
  },

  clear: function() {
    try {
      localStorage.removeItem(CONFIG.STORAGE_KEY);
      return true;
    } catch (error) {
      console.error('データの削除に失敗しました:', error);
      return false;
    }
  }
};
