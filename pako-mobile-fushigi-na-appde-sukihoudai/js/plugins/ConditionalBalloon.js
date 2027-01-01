//=============================================================================
// ConditionalBalloon.js 
//=============================================================================

/*:
 * @target MZ
 * @plugindesc balloonプラグイン
 * @author memomemo
 * @url 
 * 
 * @help
 * 
 * <balloon: (バルーンID), S(スイッチID番号): true or false> ※()は必要なし
 * 例:バルーンID1をスイッチID10がONの時のみ表示
 * <balloon: 1, S10: true>
 * 
 * セルフスイッチを使う場合:
 * <balloon: (バルーンID), S(A/B/C/D): true or false>
 * 例:バルーンID1をセルフスイッチAがONの時のみ表示
 * <balloon: 1, SA: true>
 * 
 * プラグインコマンド:
 * ・機能ON/OFF - ConditionalBalloonの機能を有効/無効にします
 * 
 * @param loopWait
 * @text ループウェイト
 * @desc バルーン表示後、次のループまでの待機フレーム数
 * @type number
 * @default 0
 * 
 * @command setEnabled
 * @text 機能ON/OFF
 * @desc ConditionalBalloonの機能を有効/無効にします
 * 
 * @arg enabled
 * @text 有効
 * @desc ONにすると機能が有効、OFFにすると機能が無効になります
 * @type boolean
 * @default true
 */

(() => {
    'use strict';

    const pluginName = document.currentScript.src.match(/^.*\/(.*).js$/)[1];
    const parameters = PluginManager.parameters(pluginName);
    const loopWait = Number(parameters['loopWait'] || 0);

    let pluginEnabled = true;

    PluginManager.registerCommand(pluginName, 'setEnabled', args => {
        pluginEnabled = args.enabled === 'true';
        if (!pluginEnabled) {
            $gameMap.events().forEach(event => {
                if (event && event._condBalloonActive) {
                    event._condBalloonActive = false;
                    event._condBalloonWait = 0;
                    event.deleteCondBalloonSprite();
                }
            });
        }
    });

    const _Game_Event_initialize = Game_Event.prototype.initialize;
    Game_Event.prototype.initialize = function(mapId, eventId) {
        _Game_Event_initialize.call(this, mapId, eventId);
        this._condBalloon = null;
        this._condBalloonActive = false;
        this._condBalloonWait = 0;
        this._condBalloonParsed = false;
    };

    Game_Event.prototype.parseCondBalloon = function() {
        if (this._condBalloonParsed) return;
        this._condBalloonParsed = true;

        const event = this.event();
        if (!event || !event.note) return;

        // セルフスイッチ(A/B/C/D)または通常スイッチ(数字)に対応
        const regex = /<balloon:\s*(\d+)\s*,\s*S([ABCD]|\d+)\s*:\s*(true|false)\s*>/i;
        const match = event.note.match(regex);
        
        if (match) {
            const switchValue = match[2].toUpperCase();
            const isSelfSwitch = ['A', 'B', 'C', 'D'].includes(switchValue);
            
            this._condBalloon = {
                balloonId: Number(match[1]),
                isSelfSwitch: isSelfSwitch,
                switchId: isSelfSwitch ? switchValue : Number(switchValue),
                showWhenSwitchIs: match[3].toLowerCase() === 'true'
            };
        }
    };

    Game_Event.prototype.updateCondBalloon = function() {
        // プラグインが無効の場合は処理しない
        if (!pluginEnabled) return;

        this.parseCondBalloon();
        
        if (!this._condBalloon) return;

        // イベントの画像がない場合は表示しない
        const hasImage = this.characterName() !== '' || this.tileId() > 0;
        if (!hasImage) {
            if (this._condBalloonActive) {
                this._condBalloonActive = false;
                this._condBalloonWait = 0;
                this.deleteCondBalloonSprite();
            }
            return;
        }

        let switchValue;
        if (this._condBalloon.isSelfSwitch) {
            // セルフスイッチの値を取得
            const key = [$gameMap.mapId(), this.eventId(), this._condBalloon.switchId];
            switchValue = $gameSelfSwitches.value(key);
        } else {
            // 通常スイッチの値を取得
            switchValue = $gameSwitches.value(this._condBalloon.switchId);
        }
        const shouldShow = (switchValue === this._condBalloon.showWhenSwitchIs);

        if (shouldShow) {
            this._condBalloonActive = true;
            
            if (!this._balloonPlaying && this._condBalloonWait <= 0) {
                $gameTemp.requestBalloon(this, this._condBalloon.balloonId);
            }
        } else {
            if (this._condBalloonActive) {
                this._condBalloonActive = false;
                this._condBalloonWait = 0;
                this.deleteCondBalloonSprite();
            }
        }
    };

    Game_Event.prototype.deleteCondBalloonSprite = function() {
        if (!SceneManager._scene || !SceneManager._scene._spriteset) return;
        const spriteset = SceneManager._scene._spriteset;
        const balloons = spriteset._balloonSprites;
        if (!balloons || !balloons.length) return;
        const self = this;
        for (let i = balloons.length - 1; i >= 0; i--) {
            if (balloons[i].targetObject === self) {
                spriteset.removeBalloon(balloons[i]);
            }
        }
    };

    Game_Event.prototype.onCondBalloonEnd = function() {
        if (this._condBalloonActive && this._condBalloon) {
            this._condBalloonWait = loopWait;
        }
    };

    Game_Event.prototype.onCondBalloonAboutToEnd = function() {
        if (this._condBalloonActive && this._condBalloon && loopWait <= 0) {
            $gameTemp.requestBalloon(this, this._condBalloon.balloonId);
        }
    };

    Game_Event.prototype.updateCondBalloonWait = function() {
        if (this._condBalloonWait > 0) {
            this._condBalloonWait--;
        }
    };

    const _Game_Event_update = Game_Event.prototype.update;
    Game_Event.prototype.update = function() {
        _Game_Event_update.call(this);
        this.updateCondBalloonWait();
        this.updateCondBalloon();
    };

    const _Game_CharacterBase_endBalloon = Game_CharacterBase.prototype.endBalloon;
    Game_CharacterBase.prototype.endBalloon = function() {
        if (this.onCondBalloonAboutToEnd) {
            this.onCondBalloonAboutToEnd();
        }
        _Game_CharacterBase_endBalloon.call(this);
        if (this.onCondBalloonEnd) {
            this.onCondBalloonEnd();
        }
    };

})();
