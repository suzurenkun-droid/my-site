# 写真・絵画・文章のホームページ

管理画面（Pages CMS）から、文章・写真・絵画を追加できるサイトです。

## 最初の公開（1回だけ）

### 1. GitHub にファイルを置く
1. https://github.com でアカウントを作る（無料）
2. 右上の「＋」→「New repository」→ 名前（例：my-site）を入れて「Create repository」
3. 「uploading an existing file」をクリックし、このフォルダの中身をすべてドラッグして「Commit changes」
4. 一覧に `.pages.yml` があるか確認する。
   Mac では名前が「.」で始まるファイルが隠れていて、アップロードされないことがあります。
   ない場合は「Add file」→「Create new file」で名前を `.pages.yml` にし、
   このフォルダの `.pages.yml` の中身を貼り付けて保存してください。

### 2. Cloudflare Pages で公開する
1. https://dash.cloudflare.com でアカウントを作る（無料）
2. 「Workers & Pages」→「作成」→「Pages」→「Git に接続」→ GitHub の my-site を選ぶ
3. フレームワーク プリセット：Astro
   ビルドコマンド：npm run build
   出力ディレクトリ：dist
4. 「保存してデプロイ」。数分で `my-site.pages.dev` のようなアドレスで公開されます

### 3. 管理画面を使えるようにする
1. https://app.pagescms.org を開き、GitHub でログイン
2. 案内に従って my-site へのアクセスを許可する
3. my-site を開くと「文章」「写真」「絵画」「サイトの設定」が表示されます

## ふだんの更新
- 管理画面で追加・編集して保存するだけです。1〜2分でサイトに反映されます
- まず「サイトの設定」で、名前・紹介文・プロフィールを入力してください
- 「（サンプル）」と付いた項目は、自分の作品を入れたら削除してください
- 記事を「下書き」にすると、サイトには表示されません

## あとから独自ドメインにしたいとき
Cloudflare のプロジェクト画面 →「カスタムドメイン」から設定できます。
