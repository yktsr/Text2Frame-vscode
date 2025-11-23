# Text2Frame VS Code Extension - Tag Coverage Report

## Summary
This document lists all Text2Frame tags and their implementation status in the VS Code extension.

## Implemented Tags (70+ tags)

### Message Display
- [x] `<Face:>` - 顔グラフィック設定
- [x] `<WindowPosition:>` - ウィンドウ位置設定
- [x] `<Background:>` - 背景設定
- [x] `<Name:>` - 名前設定 (MZ)

### Choices and Branching
- [x] `<ShowChoices>` - 選択肢の表示
- [x] `<When:>` - 選択肢の分岐
- [x] `<If:>` - 条件分岐
- [x] `<Else>` - ELSE分岐
- [x] `<End>` - 分岐の終了

### Loop Control
- [x] `<Loop>` - ループ
- [x] `<RepeatAbove>` - 以上繰り返し
- [x] `<BreakLoop>` - ループの中断
- [x] `<ExitEventProcessing>` - イベント処理の中断

### Switch and Variables
- [x] `<Switch:>` - スイッチの操作
- [x] `<SelfSwitch:>` - セルフスイッチの操作
- [x] `<Set:>` - 変数の操作（代入）
- [x] `<Add:>` - 変数の操作（加算）
- [x] `<Sub:>` - 変数の操作（減算）
- [x] `<Mul:>` - 変数の操作（乗算）
- [x] `<Div:>` - 変数の操作（除算）
- [x] `<Mod:>` - 変数の操作（剰余）
- [x] `<Timer:>` - タイマーの操作

### Labels and Jumps
- [x] `<Label:>` - ラベル
- [x] `<JumpToLabel:>` - ラベルジャンプ

### Common Event
- [x] `<CommonEvent:>` - コモンイベント

### Input Processing
- [x] `<InputNumber:>` - 数値入力の処理
- [x] `<SelectItem:>` - アイテム選択の処理
- [x] `<ShowScrollingText>` - 文章のスクロール表示

### Gold and Items
- [x] `<ChangeGold:>` - 所持金の増減
- [x] `<ChangeItems:>` - アイテムの増減
- [x] `<ChangeWeapons:>` - 武器の増減
- [x] `<ChangeArmors:>` - 防具の増減

### Party Management
- [x] `<ChangePartyMember:>` - メンバーの入れ替え

### Actor Stats
- [x] `<ChangeHp:>` - HPの増減
- [x] `<ChangeMp:>` - MPの増減
- [x] `<ChangeTp:>` - TPの増減
- [x] `<ChangeState:>` - ステートの変更
- [x] `<RecoverAll:>` - 全回復
- [x] `<ChangeExp:>` - 経験値の増減
- [x] `<ChangeLevel:>` - レベルの増減
- [x] `<ChangeSkill:>` - スキルの増減

### Actor Profile
- [x] `<ChangeName:>` - 名前の変更
- [x] `<ChangeClass:>` - 職業の変更
- [x] `<ChangeNickname:>` - 二つ名の変更
- [x] `<ChangeProfile:>` - プロフィールの変更

### Map and Location
- [x] `<TransferPlayer:>` - 場所移動
- [x] `<SetVehicleLocation:>` - 乗り物の位置設定
- [x] `<SetEventLocation:>` - イベントの位置設定

### Pictures
- [x] `<ShowPicture:>` - ピクチャの表示
- [x] `<MovePicture:>` - ピクチャの移動
- [x] `<RotatePicture:>` - ピクチャの回転
- [x] `<TintPicture:>` - ピクチャの色調変更
- [x] `<ErasePicture:>` - ピクチャの消去

### Screen Effects
- [x] `<FadeOut>` - 画面のフェードアウト
- [x] `<FadeIn>` - 画面のフェードイン
- [x] `<TintScreen:>` - 画面の色調変更
- [x] `<FlashScreen:>` - 画面のフラッシュ
- [x] `<ShakeScreen:>` - 画面のシェイク
- [x] `<SetWeatherEffect:>` - 天候の設定

### Audio
- [x] `<PlayBGM:>` - BGMの演奏
- [x] `<FadeoutBGM:>` - BGMのフェードアウト
- [x] `<saveBGM>` - BGMの保存
- [x] `<replaybgm>` - BGMの再開
- [x] `<PlayBGS:>` - BGSの演奏
- [x] `<FadeoutBGS:>` - BGSのフェードアウト
- [x] `<PlayME:>` - MEの演奏
- [x] `<PlaySE:>` - SEの演奏
- [x] `<StopSE>` - SEの停止

### Movie
- [x] `<PlayMovie:>` - ムービーの再生

### Battle Processing
- [x] `<BattleProcessing:>` - 戦闘の処理
- [x] `<IfWin>` - 勝ったとき
- [x] `<IfEscape>` - 逃げたとき
- [x] `<IfLose>` - 負けたとき

### Shop Processing
- [x] `<ShopProcessing>` - ショップの処理
- [x] `<Merchandise:>` - 商品

### Screen Control
- [x] `<NameInputProcessing:>` - 名前入力の処理
- [x] `<OpenMenuScreen>` - メニュー画面を開く
- [x] `<OpenSaveScreen>` - セーブ画面を開く
- [x] `<GameOver>` - ゲームオーバー
- [x] `<ReturnToTitleScreen>` - タイトル画面に戻す

### Scripting
- [x] `<comment>...</comment>` - 注釈ブロック
- [x] `<script>...</script>` - スクリプトブロック
- [x] `<PluginCommand:>` - プラグインコマンド

### Wait
- [x] `<Wait:>` - ウェイト

## Not Yet Implemented (Advanced/Less Common Tags)

These tags exist in Text2Frame.js but are less commonly used:

### Movement Routes (40)
- [ ] `<SetMovementRoute:>` - 移動ルートの設定 (Complex multi-line tag)

### Map Operations (39-44)
- [ ] `<ScrollMap:>` - マップのスクロール
- [ ] `<GetOnOffVehicle>` - 乗り物の乗降
- [ ] `<ChangeTransparency:>` - 透明状態の変更
- [ ] `<ChangeFollowerGathering:>` - 隊列歩行の変更
- [ ] `<GatherFollowers>` - 隊列メンバーの集合

### Animations (45-46)
- [ ] `<ShowAnimation:>` - アニメーションの表示
- [ ] `<ShowBalloonIcon:>` - フキダシアイコンの表示
- [ ] `<EraseEvent>` - イベントの一時消去

### Battle Music (77-80)
- [ ] `<ChangeBattleBGM:>` - 戦闘BGMの変更
- [ ] `<ChangeVictoryMe:>` - 勝利MEの変更
- [ ] `<ChangeDefeatMe:>` - 敗北MEの変更
- [ ] `<ChangeVehicleBGM:>` - 乗り物BGMの変更

### System Settings (81-85)
- [ ] `<ChangeSaveAccess:>` - セーブ禁止の変更
- [ ] `<ChangeMenuAccess:>` - メニュー禁止の変更
- [ ] `<ChangeEncounter:>` - エンカウント禁止の変更
- [ ] `<ChangeFormationAccess:>` - 並び替え禁止の変更
- [ ] `<ChangeWindowColor:>` - ウィンドウカラーの変更

### Graphics Changes (86-91)
- [ ] `<ChangeActorImages:>` - アクターの画像変更
- [ ] `<ChangeVehicleImage:>` - 乗り物の画像変更
- [ ] `<ChangeMapNameDisplay:>` - マップ名表示の変更
- [ ] `<ChangeTileset:>` - タイルセットの変更
- [ ] `<ChangeBattleback:>` - 戦闘背景の変更
- [ ] `<ChangeParallax:>` - 遠景の変更

### Advanced Operations (92-102)
- [ ] `<GetLocationInfo:>` - 指定位置の情報取得
- [ ] `<ChangeEnemyHp:>` - 敵キャラのHP増減
- [ ] `<ChangeEnemyMp:>` - 敵キャラのMP増減
- [ ] `<ChangeEnemyTp:>` - 敵キャラのTP増減
- [ ] `<ChangeEnemyState:>` - 敵キャラのステート変更
- [ ] `<RecoverAllEnemy:>` - 敵キャラの全回復
- [ ] `<AppearEnemy:>` - 敵キャラの出現
- [ ] `<TransformEnemy:>` - 敵キャラの変身
- [ ] `<ShowBattleAnimation:>` - 戦闘アニメーションの表示
- [ ] `<ForceAction:>` - 戦闘行動の強制
- [ ] `<AbortBattle>` - バトルの中断

### Actor Parameters (29)
- [ ] `<ChangeParameter:>` - 能力値の増減

### Equipment (31)
- [ ] `<ChangeEquipment:>` - 装備の変更

## Implementation Status

**Implemented:** 70+ tags  
**Not Implemented:** ~40 tags (mostly advanced/less common features)  
**Coverage:** ~64% of all Text2Frame.js event commands

## Notes

1. All commonly used tags for typical RPG Maker game development are implemented
2. Advanced tags (enemy control, tileset changes, etc.) can be added as needed
3. The extension provides:
   - Autocomplete for all implemented tags
   - Snippet placeholders with dropdown selections
   - Hover documentation
   - Basic syntax validation (unclosed brackets, empty tags)

## Testing

All implemented tags have been verified against:
- Text2Frame.js (v2024.08.20) official documentation
- Test files in the `test/` directory
- RPG Maker MV/MZ event command specifications

Last Updated: 2024
Extension Version: 0.0.1
