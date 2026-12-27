# The Imperial Coffee House — 公式ホームページ（静的サイト）

英会話ポッドキャスト「The Imperial Coffee House」の舞台となる、洗足池の小さなサイフォン喫茶店の公式ホームページです。
HTML / CSS / JS のみで構成しており、ビルド不要でそのまま GitHub Pages に公開できます。

## ファイル構成

```text
imperial-coffee-house-site/
├── index.html   # メインページ（トップ／お品書き／お店と人のこと／場所・ご案内／店内ラジオ＆放送後記）
├── style.css    # スタイルシート（写真・イラスト不使用、生成り・深茶・黒板風、レスポンシブ）
├── main.js      # posts.json の読み込みと記事・今週の黒板の自動描画
├── posts.json   # 毎週日曜の放送後記データ（ここだけ編集すれば画面に自動反映）
├── .nojekyll    # GitHub Pages 静的配信用
└── README.md    # 運用・公開手順（このファイル）
```

## 公開前の差し替え箇所

1. `index.html` 内の `【ここにYouTubeチャンネルURL】` を実際のチャンネル URL に差し替えてください（2箇所：`href` 属性と表示テキスト）。
2. `index.html` の「今日のお知らせ」（`（仮）` 表記）を必要に応じて書き換えてください。
3. `posts.json` のサンプル記事（`（仮）` 表記）を、最初の実記事へ差し替えてください。

## 毎週日曜のブログ更新手順（HTML 編集不要）

`posts.json` の `"posts"` 配列の先頭に、以下の形式で 1 件追記してコミット・プッシュするだけです。

```json
{
  "date": "2027-01-03",
  "episode": "ラジオ第2回",
  "title": "回次のタイトル",
  "body": [
    "Leoの放送後記1行目。",
    "2行目。",
    "3行目。"
  ],
  "youtubeUrl": "https://www.youtube.com/watch?v=...",
  "youtubeLabel": "YouTubeでこの回を聴く",
  "chalkboard": "（任意）今週のゆるい二択"
}
```

- 日付（`date`）の降順で自動的に新しい記事が上に表示されます。
- 最新記事に `chalkboard` を入れておくと、ページ内の「今週の黒板」枠も自動で更新されます（不要な回は `""` または項目自体を省略可能）。

## GitHub Pages での公開手順

1. GitHub で新しいリポジトリを作成します（例: `imperial-coffee-house`）。
2. このフォルダの中身をすべてリポジトリのルートへプッシュ（またはブラウザからアップロード）します。
3. リポジトリの **Settings → Pages** を開き、**Source** を `Deploy from a branch`、**Branch** を `main` / `/ (root)` に設定して保存します。
4. 数十秒〜数分で `https://<ユーザー名>.github.io/<リポジトリ名>/` にて公開されます。
