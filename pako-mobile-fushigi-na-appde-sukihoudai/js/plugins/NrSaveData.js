//=============================================================================
// NrSaveData.js
//=============================================================================

/*:
 * @target MZ
 * @plugindesc セーブデータがあるかどうか判定する
 * @author N
 *
 * @param includeAutoSave
 * @text オートセーブを含める
 * @type boolean
 * @default true
 * @desc true: 自動で生成されたセーブファイルを含める / false: 除外する
 *
 * @help
 * 使用方法（条件分岐 → スクリプト）:
 *   セーブ有無(1)
 *   全セーブ有無().length > 0
 *   全セーブ有無().length === 0
 *   全セーブ有無().includes(3)
 */

(() => {
    const parameters = PluginManager.parameters("NrSaveData");
    const includeAutoSave = parameters["includeAutoSave"] !== "false";

    window.セーブ有無 = function(n) {
        return DataManager.savefileExists(n);
    };

    window.全セーブ有無 = function() {
        return Object.keys(DataManager._globalInfo || [])
            .map(Number)
            .filter(id => includeAutoSave || id !== 0)
            .filter(id => DataManager.savefileInfo(id) && DataManager.savefileExists(id));
    };
})();