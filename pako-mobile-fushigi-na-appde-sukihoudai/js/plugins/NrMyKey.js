//=============================================================================
// NrMyKey.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc 任意キー／マウス登録,入力でコモンイベント実行 v1.0.1
 * 
 * @help
 * 任意のキー入力・マウス入力にコモンイベントを割り当てるプラグインです
 * マップ上で特定の入力が行われたとき、指定したコモンイベントを実行します
 *
 * --------------------------------------------------
 *  基本仕様
 *   マップシーン(Scene_Map)でのみ動作します
 *   イベント実行中は入力判定を行いません
 *   複数の入力を設定した場合、最初に一致したもののみ実行されます
 * 
 *   同じコモンイベントを呼び出す場合でも、キー設定を変えたものを
 *   登録すれば複数のキーで呼び出しを行うことができるようになります
 * 
 * --------------------------------------------------
 *  ※メニュー呼び出し時の注意 
 *   cancelやmenuをコモンイベントの呼び出しで行いたい場合、
 *   例外キーで対応するキーを登録してください。
 * 
 * --------------------------------------------------
 *  対応入力
 *
 * 【キーボード】
 *   Input.isTriggered() で判定される全キー
 *   DefineKeys で定義した任意キー
 *
 * 【マウス】
 *   mouse_left   : 左クリック
 *   mouse_right  : 右クリック
 *   wheel_up     : マウスホイール上
 *   wheel_down   : マウスホイール下
 *
 *  ※上記文字列を「キーバインド設定」の入力名に指定します
 *
 * --------------------------------------------------
 *  任意キー定義（DefineKeys）
 *   JavaScript のキーコードとキー名を対応付けます。
 *
 *  例：
 *   key      : a
 *   keyCode : 65
 *
 *  Input.isTriggered("a") で判定可能になります
 *
 *  キーバインド設定（KeyBindings）
 *   入力とコモンイベントの対応を定義します。
 *
 *  入力名
 *    キー名（例：a, shift, ok など）
 *    mouse_left / mouse_right / wheel_up / wheel_down
 *
 *  コモンイベントID
 *    入力時に実行されるコモンイベント
 *
 *  実行許可スイッチ
 *    全てONのときのみ実行されます
 *    空欄の場合は常に許可されます
 *
 *  実行禁止スイッチ
 *    1つでもONの場合は実行されません
 *    空欄の場合は常に許可されます
 *
 *  メニュー呼び出しの禁止
 *  「メニュー呼び出しの禁止」を true にすると、
 *   マップ上での通常メニュー呼び出しが無効になります。
 *
 *   ※このプラグインで設定した入力には影響しません
 *
 *  注意事項
 *   入力判定は isTriggered のみです（押しっぱなし不可）
 *   同一フレームで複数入力が成立しても、最初の1件のみ実行されます
 *   戦闘中、イベント実行中では動作しません
 * 
 *
 * バージョン：
 * v1.0.1 ヘルプの記載を変更
 * v1.0.0 初回
 *
 * 利用規約：
 * - プラグイン作者に無断で使用、改変、再配布は不可です。
 * 
 * 
 *
 * @param MenuDisabled
 * @text メニュー呼び出しの禁止
 * @type boolean
 * @default false
 * @desc trueにするとEscキー、Xキー、右クリックなどの通常メニューを無効化します（コモンイベント用のキーは除く） 
 *
 * @param ExceptionKeys
 * @text 例外キー
 * @type string[]
 * @default []
 * @desc メニュー呼び出しの禁止がtrueでもコモンイベント呼び出しに使えるキー名（小文字）を指定
 *
 * @param DefineKeys
 * @text 任意キー定義
 * @type struct<DefineKey>[]
 * @default []
 * @desc キー名とキーコードの対応を定義します
 *
 * @param KeyBindings
 * @text キーバインド設定
 * @type struct<KeyBinding>[]
 * @default []
 * @desc キー名と対応するコモンイベント、制御スイッチを指定します
 */

/*~struct~DefineKey:
 * @param key
 * @type string
 *
 * @param keyCode
 * @type number
 */

/*~struct~KeyBinding:
 * @param key
 * @text キー名
 * @type string
 * @desc 反応させるキー名（小文字）

 * @param eventId
 * @text コモンイベントID
 * @type common_event
 * @desc このキーが押された時に実行されるコモンイベント

 * @param allowSwitchIds
 * @text 実行許可スイッチ
 * @type switch[]
 * @default []
 * @desc 全てONで実行許可（空欄なら常に許可）

 * @param denySwitchIds
 * @text 実行禁止スイッチ
 * @type switch[]
 * @default []
 * @desc 1つでもONで実行不可（空欄なら常に許可）
 */

(() => {
    'use strict';

    const p = PluginManager.parameters("NrMyKey");

    const menuDisabled = p.MenuDisabled === "true";
    const defineKeys = JSON.parse(p.DefineKeys || "[]").map(e => JSON.parse(e));
    const keyBindingsRaw = JSON.parse(p.KeyBindings || "[]").map(e => JSON.parse(e));

    defineKeys.forEach(e => {
        const key = String(e.key || "").toLowerCase();
        const code = Number(e.keyCode);
        if (key && code) Input.keyMapper[code] = key;
    });

    const normalizeSwitchArray = v => {
        if (!v) return [];
        if (Array.isArray(v)) {
            return v.map(Number).filter(n => n > 0);
        }
        try {
            const a = JSON.parse(v);
            return Array.isArray(a) ? a.map(Number).filter(n => n > 0) : [];
        } catch {
            return [];
        }
    };

    const keyBindings = keyBindingsRaw.map(e => ({
        key: String(e.key || "").toLowerCase(),
        eventId: Number(e.eventId || 0),
        allow: normalizeSwitchArray(e.allowSwitchIds),
        deny:  normalizeSwitchArray(e.denySwitchIds)
    }));

    const isBindingEnabled = e => {
        if (e.allow.length && !e.allow.every(id => $gameSwitches.value(id))) {
            return false;
        }
        if (e.deny.length && e.deny.some(id => $gameSwitches.value(id))) {
            return false;
        }
        return true;
    };

    if (menuDisabled) {
        Scene_Map.prototype.isMenuCalled = function() {
            return false;
        };
    }

    let wheelUp = false;
    let wheelDown = false;

    window.addEventListener("wheel", e => {
        if (e.deltaY < 0) wheelUp = true;
        if (e.deltaY > 0) wheelDown = true;
    });

    const consumeWheel = dir => {
        if (dir === "up" && wheelUp)   { wheelUp = false; return true; }
        if (dir === "down" && wheelDown){ wheelDown = false; return true; }
        return false;
    };

    const _update = Scene_Map.prototype.update;
    Scene_Map.prototype.update = function() {
        _update.call(this);
        if ($gameMap.isEventRunning()) return;

        for (const e of keyBindings) {
            if (!e.key || e.eventId <= 0) continue;
            if (!isBindingEnabled(e)) continue;

            let hit = false;

            switch (e.key) {
                case "mouse_left":  hit = TouchInput.isTriggered(); break;
                case "mouse_right": hit = TouchInput.isCancelled(); break;
                case "wheel_up":    hit = consumeWheel("up"); break;
                case "wheel_down":  hit = consumeWheel("down"); break;
                default:            hit = Input.isTriggered(e.key); break;
            }

            if (hit) {
                $gameTemp.reserveCommonEvent(e.eventId);
                break;
            }
        }
    };
})();
