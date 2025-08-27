# ポモドーロタイマーWebアプリケーション アーキテクチャ案

## 1. 技術構成
- バックエンド: Flask (Python)
- フロントエンド: HTML/CSS/JavaScript
- テンプレートエンジン: Jinja2 (Flask標準)
- 静的ファイル: CSS/JS/画像 (staticディレクトリ)
- テンプレート: HTML (templatesディレクトリ)

## 2. ディレクトリ構成例
```
/project-root
  /static
    /css
      style.css
    /js
      timer.js
    pomodoro.png
  /templates
    index.html
  /tests
    test_timer.py
    test_api.py
    test_models.py
  app.py
  timer.py
  models.py
  README.md
  architecture.md
```

## 3. 機能分割
- タイマー制御: JavaScriptで実装（開始・停止・リセット・残り時間表示）
- UI表示: HTML＋CSS（UIモックに準拠）
- バックエンドAPI: 履歴保存や設定変更など必要に応じて追加
- ページ遷移: 基本はシングルページ（index.html）

## 4. ユニットテスト容易化のための設計ポイント
- Flaskルート/ビュー関数からロジックを分離し、独立したPythonクラス・関数として実装
- RESTfulなAPI設計で入出力をシンプルに
- テンプレートは表示専用、ロジックはPython側で完結
- JavaScriptのタイマー機能は関数化し、Jest等で単体テスト可能な構造に
- 履歴や設定保存はDBアクセス層を分離して実装
- Flaskのテストクライアント(app.test_client())を活用
- テスト用DBや設定ファイルを用意し、本番環境と分離
- 依存関係の注入（DI）を意識し、テスト時に依存先を差し替えやすく

## 5. 実装の流れ
1. UIモックを元にHTML/CSSで画面作成
2. JavaScriptでタイマー機能実装
3. FlaskでWebサーバー構築・テンプレート連携
4. 必要に応じてAPI追加
5. ユニットテストの自動化

## 6. 拡張性
- 履歴管理やユーザー認証、設定画面、通知機能などもFlask＋JSで拡張可能

---
このアーキテクチャにより、UI/ロジック/サーバーが分離され、保守性・拡張性・テスト容易性が高いWebアプリケーションを実現できます。
