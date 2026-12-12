# tzz.dev

フルスタックエンジニア Tzz の個人サイト [tzz.dev](https://tzz.dev) のソースです。紹介ページ (ホーム・プロジェクト・プロフィール・お問い合わせ) とブログで構成されています。日本語・中文・English の 3 言語に対応し、日本語がデフォルトです。

SvelteKit 3 (Svelte 5) · Tailwind CSS 4 · [ui-sdk](https://ui-sdk.dev) · mdsvex · Paraglide · Shiki · Vercel

## 開発

Node.js 26 と pnpm が必要です。

```sh
pnpm install
pnpm dev          # 開発サーバー
pnpm check        # 型チェック
pnpm lint         # Prettier + ESLint
pnpm build        # 本番ビルド (全ページをプリレンダリング)
```

## 紹介ページ

ホーム・プロジェクト・プロフィール・お問い合わせの文言は `src/lib/content.ts` にあります。お問い合わせフォームは Supabase に内容を保存し、Resend でメールを送ります（テーブルは supabase/migrations にあります）。環境変数は `src/env.ts` を参照してください。

## 記事の書き方

記事は `src/content/posts/` に Markdown で置きます。フォルダ構成がそのまま URL になります。

```
src/content/posts/tool/hugo/hugo-start.ja.md   →  /tool/hugo/hugo-start
                                  .zh-CN.md    →  /zh/tool/hugo/hugo-start
                                  .en.md       →  /en/tool/hugo/hugo-start
```

ファイル名の末尾 (`.ja` / `.zh-CN` / `.en`) が言語です。翻訳がない言語では、その記事は表示されません。

```md
---
title: 記事のタイトル
description: 一覧や検索結果に出る説明 (任意)
tags: [hugo, 日本語化]
date: 2022-04-20 # 任意。省略すると git の最初のコミット日
updated: 2022-05-01 # 任意。date を書いたときだけ有効
image: /my-card.png # 任意。省略するとタイトル入りの共有画像を自動生成
draft: true # 任意。本番ビルドでは非公開
---
```

- **日付**: `date` がなければ git の最初のコミット日、更新日は最後のコミット日になります。
- **共有画像**: Open Graph / X カードはビルド時に記事ごとに生成されます (`/og/<slug>/image.png`)。
- **コードブロック**: Shiki (monokai)。言語は bash / css / diff / go / html / ini / js / json / md / php / sql / svelte / toml / ts / yaml に対応。それ以外は色なしで表示されます。
- **フォルダ名の表示名**: `src/lib/sections.ts` で定義しています。

## 多言語

- 言語は URL で決まります: `/` (ja)、`/zh`、`/en`。設定は `vite.config.ts` の Paraglide プラグインにあります。
- UI の文言は `messages/{ja,zh-CN,en}.json` にあります。
- フォントは `src/routes/layout.css` で言語ごとに指定しています。日本語のページだけ Google Fonts を読み込みます。

## 計測と広告

`src/lib/site.ts` に Google タグ マネージャー (`GTM_ID`) と AdSense (`ADSENSE_ID`) の ID があります。どちらも本番ビルドでのみ読み込まれます。`static/ads.txt` は AdSense 用です。

## デプロイ

`main` ブランチへ push すると Vercel が自動でビルド・公開します。`sitemap.xml` と `rss.xml` (各言語) はビルド時に生成されるため、記事を追加したら push するだけで更新されます。`vercel.json` に `/index.xml` → `/rss.xml` のリダイレクトと共有画像のキャッシュ設定があります。

## ライセンス

[MIT](LICENSE)
