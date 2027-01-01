//=============================================================================
// Regionswitch.js
//=============================================================================

/*:
 * @plugindesc リージョンによる通行制限
 * @author Onmoremind
 * @target MV
 * @help リージョンによる通行制限、switchによる通行許可機能付。(イベントは対象外)
 *
 * @param BlockedRegions
 * @text 通行制限リージョンID
 * @type number[]
 * @default []
 * @desc 無条件で通行を制限するリージョンIDを指定。
 *
 * @param PassableRegions
 * @text 通行許可リージョンID
 * @type number[]
 * @default []
 * @desc 無条件で通行を許可するリージョンIDを指定。
 *
 * @param SwitchControlledRegions
 * @text スイッチ制御リージョン
 * @type struct<SwitchControlledRegion>[]
 * @default []
 * @desc スイッチによる通行許可の設定リスト。
 *       複数登録可能。
 */

/*~struct~SwitchControlledRegion:
 * @param regionId
 * @text リージョンID
 * @type number
 * @desc 通行を制御するリージョンIDを指定。
 * 
 * @param switchId
 * @text 制御スイッチID
 * @type switch
 * @desc 通行を制御するスイッチIDを指定。
 *       スイッチONの時に通行可能
 * 
 * @param memo
 * @text メモ
 * @type string
 * @desc どこのマップで使用しているかのメモ。
 */

(() => {
    const pluginName = 'Regionswitch';

    // プラグインパラメーターの取得
    const parameters = PluginManager.parameters(pluginName);
    const blockedRegions = JSON.parse(parameters['BlockedRegions'] || '[]').map(Number);
    const passableRegions = JSON.parse(parameters['PassableRegions'] || '[]').map(Number);
    const switchControlledRegions = JSON.parse(parameters['SwitchControlledRegions'] || '[]').map(region => JSON.parse(region));

    // 通行可能判定をオーバーライド
    const _Game_CharacterBase_canPass = Game_CharacterBase.prototype.canPass;
    Game_CharacterBase.prototype.canPass = function(x, y, d) {
        const x2 = $gameMap.roundXWithDirection(x, d);
        const y2 = $gameMap.roundYWithDirection(y, d);
        const regionId = $gameMap.regionId(x2, y2);

        // すり抜け状態のイベントは通行制限リージョンのみ通行不可
        if (this.isThrough() && this instanceof Game_Event) {
            if (blockedRegions.includes(regionId)) {
                return false; // 通行制限リージョンはブロック
            }
            return true; // 通行可能（他の制限を無視）
        }

        // スイッチ制御リージョンの判定
        for (const item of switchControlledRegions) {
            if (Number(item.regionId) === regionId) {
                const switchId = Number(item.switchId);
                // イベントの場合は常に通行不可
                if (this instanceof Game_Event) {
                    return false;
                }
                // プレイヤーの場合はスイッチの状態に従う
                if (!$gameSwitches.value(switchId)) {
                    return false; // スイッチがOFFなら通行不可
                }
                return true; // スイッチがONなら通行可能
            }
        }

        // 通行制限リージョン
        if (blockedRegions.includes(regionId)) {
            return false; // 通行不可
        }

        // 通行許可リージョン
        if (passableRegions.includes(regionId)) {
            return true; // 通行可能
        }

        // 通常の通行判定
        return _Game_CharacterBase_canPass.call(this, x, y, d);
    };
})();

