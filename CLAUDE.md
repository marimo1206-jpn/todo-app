# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 言語設定
常に日本語で回答してください。質問や確認も日本語で行ってください。

## Commands

```bash
# Run the application (CLI)
npm start <command> [args]

# Available commands:
npm start add "タスク名"     # タスク追加
npm start list [all|done|pending]  # 一覧表示
npm start done <ID>          # 完了切替
npm start delete <ID>        # 削除
npm start clear              # 全削除
npm start stats              # 統計表示

# Run tests
npm test
```

## Architecture

シンプルなTODOアプリ。CLIとブラウザの両方で動作。

### CLI (Node.js)
- `src/todo.js` - コアロジック（CRUD操作）
- `src/index.js` - CLIエントリーポイント
- `test/todo.test.js` - テスト（Node.js assert使用）

### Browser
- `public/index.html` - メインUI
- `public/todo.js` - ブラウザ用ロジック
- `public/storage.js` - localStorage管理
- `public/config.js` - 設定・定数

## Data Structure

```javascript
{
  id: string,        // ユニークID
  title: string,     // タスク名
  completed: boolean, // 完了状態
  createdAt: string, // 作成日時（ISO形式）
  updatedAt: string  // 更新日時（ISO形式）
}
```
