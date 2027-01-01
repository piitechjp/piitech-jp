# piitech-jp

コマンドと公開の設定は [README.md](./README.md) にある。

## 公開リポジトリとしての注意

- プレビューは誰でも開ける。本人の了承前の文章・写真は push しない
- 自宅の番地、取引先の名前、環境変数の値を、コード・コミット・Issue・PR に書かない

## この構成で守ること

- `cf build` は使わない。アダプターなしの Astro では出力を見つけられず失敗する。`astro build` のあとに `./dist` を渡す
- Cloudflare にしかない機能は使わない。ほかの置き場所に移せるようにしておくため
- https://www.piitech.jp/ のアドレスと、旧サイトから引き継ぐ URL（/contact、/privacy-policy）は変えない
- ページを足したら `tests/site.spec.ts` の一覧にも足す
- TypeScript は6系のままにする。`@astrojs/check` が7系に対応したら上げる
