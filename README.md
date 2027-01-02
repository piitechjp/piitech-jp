# piitech-jp

株式会社ぴいてっくのコーポレートサイト（https://www.piitech.jp/ ）です。[Astro](https://astro.build/) で作った静的サイトを、Cloudflare Workers で配信します。現在構築中です。

## 開発

Node.js 24 を使います。

```sh
npm ci
npm run dev
```

| コマンド         | 内容                                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `npm run format` | コードを整形する                                                                                                         |
| `npm run lint`   | 整形の確認と ESLint                                                                                                      |
| `npm run check`  | 型チェック                                                                                                               |
| `npm run build`  | `dist/` に書き出す                                                                                                       |
| `npm test`       | `dist/` を配信して Playwright で確かめる。先に `npm run build` で作り直す（初回は `npx playwright install chromium` も） |

## 公開

Cloudflare の Git 連携（Workers Builds）で公開します。設定は `cloudflare.config.ts` にあります。

| 項目               | 値                              |
| ------------------ | ------------------------------- |
| ビルド             | `npm run build`                 |
| 公開（main）       | `npx cf deploy ./dist`          |
| プレビュー（ほか） | `npx cf previews deploy ./dist` |
