/* NONO Stage Actor の効果音の割り当て（NONO GAMES 標準 nono-sfx v1、2026-12-07）
   素材は Kenney の CC0 パック（nono-games-docs の nono-sfx/）から、使う分だけを sfx/ に写したもの。
   再生の仕組みは js/nono-sfx.js（共通部品）に任せ、ここでは「名前 → ファイル」の対応だけを持つ。
   合わない場面（足音・扉・拍手など、このアプリに無い動き）には当てていない。 */
SFX_FILES.ui = ['click_002.mp3'];            // ボタン等の操作音
SFX_FILES.openCat = ['open_002.mp3'];        // カテゴリを開く
SFX_FILES.closeCat = ['close_002.mp3'];      // カテゴリを閉じる
SFX_FILES.bell = ['impactBell_heavy_001.mp3']; // 開演のベル
SFX_FILES.curtainOpen = ['cloth2.mp3', 'cloth3.mp3'];  // 幕が開く（布の擦れ）
SFX_FILES.curtainClose = ['cloth1.mp3', 'cloth4.mp3']; // 幕が引く・終演（布の擦れ）
SFX_FILES.page = ['bookFlip1.mp3', 'bookFlip2.mp3', 'bookFlip3.mp3']; // 台詞送り（台本のページ）
SFX_FILES.back = ['back_002.mp3'];           // 戻る
SFX_FILES.choose = ['confirmation_002.mp3']; // 選択肢を決める
