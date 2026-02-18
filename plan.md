# 実装方針: Next.js + Playwright 連携

## 1. 技術スタック
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Automation**: Playwright (Node.js版)
- **Language**: TypeScript

## 2. フォルダ構成案
- `app/` : メインのUI（入力フォーム、実行ボタン）
- `app/api/automate/route.ts` : Playwrightを実行するためのAPIエンドポイント
- `lib/automation.ts` : Playwrightの自動操作ロジック本体（関数化）

## 3. 実装状況
- [x] Next.js プロジェクトのセットアップ
- [x] Playwright のインストール (`npm install playwright`)
- [x] `lib/automation.ts` の実装 (Playwright ロジック)
  - [x] ブラウザ起動 (`headless: false`, `slowMo: 1000`)
  - [x] Sauce Demo へのアクセス・ログイン
  - [x] 商品カート追加
  - [x] チェックアウトフォーム入力
  - [x] 完了確認
- [x] `app/api/automate/route.ts` の実装 (API エンドポイント)
- [x] `app/page.tsx` の実装 (フロントエンドUI)
  - [x] 入力フォーム (UserID, Password, Name, Postal Code, Item)
  - [x] 実行ボタンとステータス表示

## 4. 注意事項
- ローカル環境 (localhost:3000) での動作を前提としています。
- 環境変数は使用せず、デモ用にハードコードまたはフォーム入力を利用しています。
