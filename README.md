# TODO App

CLIとブラウザ両対応のシンプルなTODOアプリです。

## デモ

https://marimo1206-jpn.github.io/todo-app/

## ファイル構成

```
todo-app/
├── src/                  # CLI版ソースコード
│   ├── index.js          # CLIエントリーポイント・コマンド処理
│   └── todo.js           # コアロジック（CRUD操作）
├── docs/                 # ブラウザ版（GitHub Pages用）
│   ├── index.html        # メインUI・HTML/CSS
│   ├── todo.js           # ブラウザ用TODOロジック
│   ├── storage.js        # localStorage管理
│   └── config.js         # 設定・定数
├── test/
│   └── todo.test.js      # テスト（Node.js assert使用）
├── package.json          # プロジェクト設定
└── CLAUDE.md             # Claude Code用設定
```

## 依存関係図

### CLI版

```mermaid
flowchart TB
    subgraph CLI["CLI (Node.js)"]
        CLI_INDEX[src/index.js<br/>エントリーポイント]
        CLI_TODO[src/todo.js<br/>コアロジック]
        JSON[(todos.json<br/>データ保存)]
    end

    subgraph TEST["テスト"]
        TEST_FILE[test/todo.test.js]
    end

    USER[ユーザー] -->|npm start| CLI_INDEX
    CLI_INDEX -->|require| CLI_TODO
    CLI_INDEX -->|読み書き| JSON
    TEST_FILE -->|require| CLI_TODO
```

### ブラウザ版

```mermaid
flowchart TB
    subgraph BROWSER["ブラウザ (docs/)"]
        HTML[index.html<br/>UI・イベント処理]
        CONFIG[config.js<br/>設定・定数]
        STORAGE[storage.js<br/>localStorage管理]
        TODO[todo.js<br/>TODOロジック]
        LS[(localStorage<br/>データ保存)]
    end

    USER[ユーザー] -->|ブラウザでアクセス| HTML
    HTML -->|script読み込み| CONFIG
    HTML -->|script読み込み| STORAGE
    HTML -->|script読み込み| TODO
    TODO -->|参照| CONFIG
    STORAGE -->|参照| CONFIG
    STORAGE -->|読み書き| LS
```

### 処理の流れ（タスク追加の例）

```mermaid
sequenceDiagram
    participant U as ユーザー
    participant HTML as index.html
    participant TODO as todo.js
    participant STORAGE as storage.js
    participant LS as localStorage

    U->>HTML: タスク入力 + 追加ボタン
    HTML->>TODO: createTodo(title)
    TODO-->>HTML: 新しいTODOオブジェクト
    HTML->>STORAGE: save(todos)
    STORAGE->>LS: setItem()
    HTML->>HTML: 画面を再描画
```

## 各ファイルの説明

### CLI版 (`src/`)

| ファイル | 説明 |
|---------|------|
| `index.js` | CLIのエントリーポイント。コマンドライン引数を解析し、add/list/done/delete/clear/statsの各コマンドを実行。データは`todos.json`に保存。 |
| `todo.js` | TODOのコアロジック。作成・取得・更新・削除・完了切替・フィルタリングの純粋関数を提供。CLI版とテストで共用。 |

### ブラウザ版 (`docs/`)

| ファイル | 説明 |
|---------|------|
| `index.html` | メインUI。HTML構造とCSS（埋め込み）を含む。統計表示、入力フォーム、フィルターボタン、タスクリストを表示。 |
| `todo.js` | ブラウザ用のTODOロジック。UIイベント処理、DOM操作、タスクのCRUD操作を担当。 |
| `storage.js` | localStorageのラッパー。データの読み書きとJSON変換を管理。 |
| `config.js` | 設定値と定数。localStorageのキー名、最大文字数などを定義。 |

### その他

| ファイル | 説明 |
|---------|------|
| `test/todo.test.js` | `src/todo.js`のユニットテスト。Node.js組み込みのassertモジュールを使用。 |
| `todos.json` | CLI版のデータ保存ファイル（実行時に自動生成）。 |

## データ構造

```javascript
{
  id: string,        // ユニークID（タイムスタンプ+ランダム文字列）
  title: string,     // タスク名（最大100文字）
  completed: boolean, // 完了状態
  createdAt: string, // 作成日時（ISO形式）
  updatedAt: string  // 更新日時（ISO形式）
}
```

## 使い方

### CLI版

```bash
npm start add "タスク名"      # タスク追加
npm start list [all|done|pending]  # 一覧表示
npm start done <ID>           # 完了切替
npm start delete <ID>         # 削除
npm start clear               # 全削除
npm start stats               # 統計表示
```

### ブラウザ版（開発）

```bash
npm run dev                   # ローカルサーバー起動（自動リロード付き）
```

### テスト

```bash
npm test
```

## 技術スタック

- **CLI**: Node.js（外部依存なし）
- **ブラウザ**: Vanilla JavaScript（フレームワークなし）
- **データ保存**: CLI→JSONファイル、ブラウザ→localStorage
