//=============================================================================
// EventDebugger.js
// ----------------------------------------------------------------------------
// (C)2015-2018 Triacontane
// This software is released under the MIT License.
// http://opensource.org/licenses/mit-license.php
// ----------------------------------------------------------------------------
// Version
// 1.6.4 2023/05/20 Cannot read property 'code' of undefinedが発生しないよう対症療法で修正
// 1.6.3 2023/05/07 監視ウィンドウで指定した変数に数値や文字列以外（配列など）を指定して表示しようとするとエラーになる問題を修正
// 1.6.2 2023/05/05 変数の操作で「スクリプト」を指定したとき、値が正常に設定されない問題を修正
// 1.6.1 2023/04/28 MZ移植に伴うレイアウト調整、考慮漏れ修正等
// 1.6.0 2023/04/28 MZで動作するよう修正
// 1.5.1 2019/01/25 本体バージョン1.6.0で正常に動作しない問題を修正
// 1.5.0 2018/03/06 各種ファンクションキーにCtrlおよびAltの同時押し要否の設定を追加しました。
// 1.4.1 2017/10/29 アイテムからコモンイベントを実行した後にマップイベントを実行したときのスクリプトエラー情報が間違っていた問題を修正
// 1.4.0 2017/10/28 スクリプトエラーが発生したときの行番号を出力する機能を追加
//                  型指定機能に対応
// 1.3.1 2017/07/20 一部プラグインとの競合対策
// 1.3.0 2017/05/04 イベント「スクリプト」で発生したエラーを無視できる機能を追加
// 1.2.0 2017/03/13 イベント「スクリプト」でエラーが起きたら、発生箇所をログ出力してステップ実行を開始する機能を追加
//                  Ctrlキーを押している間はステップ実行を行わないようにする機能を追加
// 1.1.0 2017/01/27 自動ブレークポイント機能を追加
// 1.0.2 2017/01/23 変数を修正しても監視ウィンドウに反映されない場合がある問題を修正
// 1.0.1 2017/01/22 ステップ実行を最後まで実行するとエラーになっていた問題を修正
// 1.0.0 2017/01/11 初版
// ----------------------------------------------------------------------------
// [Blog]   : https://triacontane.blogspot.jp/
// [Twitter]: https://twitter.com/triacontane/
// [GitHub] : https://github.com/triacontane/
//=============================================================================

/*:
 * @plugindesc イベントデバッグプラグイン
 * @target MZ
 * @url https://github.com/triacontane/RPGMakerMV/tree/mz_master/EventDebugger.js
 * @base PluginCommonBase
 * @orderAfter PluginCommonBase
 * @author トリアコンタン
 *
 * @param stepStart
 * @text ステップ開始
 * @desc 次に実行されたイベントコマンドからステップ実行を開始するためのファンクションキーです。
 * @default F7
 * @type select
 * @option none
 * @option F1
 * @option F2
 * @option F3
 * @option F4
 * @option F5
 * @option F6
 * @option F7
 * @option F8
 * @option F9
 * @option F10
 * @option F11
 * @option F12
 *
 * @param stepIn
 * @text ステップイン
 * @desc ステップ実行時にステップイン(1コマンド実行)するためのファンクションキーです。
 * @default F11
 * @type select
 * @option none
 * @option F1
 * @option F2
 * @option F3
 * @option F4
 * @option F5
 * @option F6
 * @option F7
 * @option F8
 * @option F9
 * @option F10
 * @option F11
 * @option F12
 *
 * @param stepOver
 * @text ステップオーバー
 * @desc ステップ実行時にステップオーバー(1コマンド実行)するためのファンクションキーです。コモンイベントを飛ばします。
 * @default F10
 * @type select
 * @option none
 * @option F1
 * @option F2
 * @option F3
 * @option F4
 * @option F5
 * @option F6
 * @option F7
 * @option F8
 * @option F9
 * @option F10
 * @option F11
 * @option F12
 *
 * @param continue
 * @text 続行
 * @desc ステップ実行を中断して続行するためのファンクションキーです。
 * @default F6
 * @type select
 * @option none
 * @option F1
 * @option F2
 * @option F3
 * @option F4
 * @option F5
 * @option F6
 * @option F7
 * @option F8
 * @option F9
 * @option F10
 * @option F11
 * @option F12
 *
 * @param toggleWindow
 * @text 表示切替
 * @desc デバッグ用ウィンドウの表示状態を切り替えます。Shiftキーでも切り替えることができます。
 * @default none
 * @type select
 * @option none
 * @option F1
 * @option F2
 * @option F3
 * @option F4
 * @option F5
 * @option F6
 * @option F7
 * @option F8
 * @option F9
 * @option F10
 * @option F11
 * @option F12
 *
 * @param watchVariable
 * @text 変数監視
 * @desc 常駐して監視するゲーム変数もしくはスクリプトを入力するダイアログが表示されます。
 * @default F1
 * @type select
 * @option none
 * @option F1
 * @option F2
 * @option F3
 * @option F4
 * @option F5
 * @option F6
 * @option F7
 * @option F8
 * @option F9
 * @option F10
 * @option F11
 * @option F12
 *
 * @param maxWatchNum
 * @text 監視最大数
 * @desc 監視する変数の最大数です。あまりに大きな値を指定するとパフォーマンスが低下する可能性があります。
 * @default 3
 * @type number
 *
 * @param eventTest
 * @text イベントテスト
 * @desc イベントテストを行うと自動でステップ実行になります。
 * @default true
 * @type boolean
 *
 * @param suppressFunc
 * @text 機能キー抑制
 * @desc ファンクションキー押下時、デフォルトや他のプラグインの動作を抑制します。
 * @default false
 * @type boolean
 *
 * @param okHandler
 * @text OK動作
 * @desc ステップ実行時に決定ボタンを押した場合のファンクションキーの動作を設定します。
 * @default F11
 * @type select
 * @option none
 * @option F1
 * @option F2
 * @option F3
 * @option F4
 * @option F5
 * @option F6
 * @option F7
 * @option F8
 * @option F9
 * @option F10
 * @option F11
 * @option F12
 *
 * @param cancelHandler
 * @text キャンセル動作
 * @desc ステップ実行時にキャンセルボタンを押した場合のファンクションキーの動作を設定します。
 * @default F6
 * @type select
 * @option none
 * @option F1
 * @option F2
 * @option F3
 * @option F4
 * @option F5
 * @option F6
 * @option F7
 * @option F8
 * @option F9
 * @option F10
 * @option F11
 * @option F12
 *
 * @param simultaneousCtrl
 * @text Ctrl同時押し
 * @desc 各機能を利用する際にCtrlキーの同時押しが必要かどうかです。他のプラグインと対象キーが競合する場合に利用します。
 * @default false
 * @type boolean
 *
 * @param simultaneousAlt
 * @text Alt同時押し
 * @desc 各機能を利用する際にAltキーの同時押しが必要かどうかです。他のプラグインと対象キーが競合する場合に利用します。
 * @default false
 * @type boolean
 *
 * @param scriptDebug
 * @text スクリプトデバッグ
 * @desc イベントコマンドの「スクリプト」でエラーが発生した際の動作を設定します。0:エラー(通常通り) 1:ステップ実行 2:無視
 * @default 0
 * @type select
 * @option エラー（通常通り）
 * @value 0
 * @option ステップ実行
 * @value 1
 * @option 無視
 * @value 2
 *
 * @param disableDebugCtrlKey
 * @text CTRLで無効化
 * @desc CTRL(Macの場合はoption)キーを押している間はステップ実行の条件を満たしてもステップ実行しません。
 * @default true
 * @type boolean
 *
 * @param showDevTools
 * @text 開発者ツール表示
 * @desc 有効にするとデバッグを開始したときに開発者ツールが表示されます。
 * @default true
 * @type boolean
 *
 * @param breakSwitchId
 * @text ブレークスイッチ番号
 * @desc 指定したスイッチがONになったときデバッグ実行を開始します。
 * @default 0
 * @type switch
 *
 * @command BREAK_POINT
 * @text ブレークポイント
 * @desc ブレークポイントを設定します。条件を指定することもできます。
 *
 * @arg script
 * @text スクリプト
 * @desc 条件を指定する場合に使用します。条件を満たした場合にブレークポイントが有効になります。
 * @default
 *
 * @help EventDebugger.js
 *
 * 任意の箇所でイベントの実行を一時停止して、1行ずつ実行(ステップ実行)が
 * できるようになります。開始方法は以下の3通りです。
 *
 * 1. 指定されたキー(デフォルトF7)を押下する。(※1)
 * 2. プラグインコマンド[ブレークポイント]を実行する。（条件が指定可能です）
 * 3. イベントテストを実行する。
 * ※1 この方法では並列イベントはステップ実行できません。
 *
 * 止めている間は以下の操作が可能です。
 *
 * 1. ステップ実行（イベントを1コマンドずつ実行）
 * 2. 実行中のイベントリスト確認
 * 3. 実行したイベントのパラメータ確認
 * 4. デバッグ画面(F9)を開いてスイッチや変数の操作(※2)
 * 5. コンソールから任意のJavaScriptを実行
 * ※2 マップ画面でのみ有効です。
 *
 * ステップ実行には以下の種類があり、対応するファンクションキーを指定できます。
 *
 * ステップイン:1行実行する。コモンイベントの呼び出し先もステップ実行する。
 * ステップオーバー:1行実行する。コモンイベントの呼び出しは一括実行する。
 * 再開:ステップ実行を終了し、通常のイベント実行に戻る。
 *
 * また、各イベントコマンドの実行にどのくらい時間が掛かったかを出力します。
 *
 * さらに、変数やスクリプトの評価結果を常時監視することができます。
 * 監視対象が登録されている場合、右上にウィンドウが表示されます。
 * 数値を指定した場合は変数値が、文字列を指定した場合はスクリプトの
 * 評価結果が表示されます。
 * 所定のファンクションキーを押下するか、以下のスクリプトを
 * デベロッパツールから実行すると監視対象を登録できます。
 *
 * DebugManager.watchVariable(5); # 変数[5]の値を常に監視します。
 *
 * このプラグインはテストモードでのみ動作し製品版にはなんら影響を与えません。
 *
 * このプラグインの利用にはベースプラグイン『PluginCommonBase.js』が必要です。
 * 『PluginCommonBase.js』は、RPGツクールMZのインストールフォルダ配下の
 * 以下のフォルダに格納されています。
 * dlc/BasicResources/plugins/official
 *
 * 利用規約：
 *  作者に無断で改変、再配布が可能で、利用形態（商用、18禁利用等）
 *  についても制限はありません。
 *  このプラグインはもうあなたのものです。
 */

function DebugManager() {
    throw new Error('This is a static class');
}

(()=> {
    'use strict';
    const script = document.currentScript;
    const param = PluginManagerEx.createParameter(script);
    const settings = {
        /* デバッグウィンドウのプロパティ */
        debugWindow      : {width: 360, fontSize: 20, padding: 8},
        /* インタプリタウィンドウのプロパティ */
        interpreterWindow: {width: 280, lines: 12, fontSize: 18, padding: 8},
        /* 監視ウィンドウの横幅 */
        watcherWindow    : {width: 400, fontSize: 20, padding: 8}
    };

    if (!Utils.isOptionValid('test')) {
        console.log(`${PluginManagerEx.findPluginName(script)} is valid only test play!`);
        return;
    }

    PluginManagerEx.registerCommand(script, 'BREAK_POINT', function (args) {
        if (DebugManager.isValid()) {
            return;
        }
        if (!args.script || eval(args.script)) {
            this.enableStepExecute();
        }
    });

    //=============================================================================
    // Input
    //  ファンクションキーのキーコードを定義します。
    //=============================================================================
    Input.functionReverseMapper = {
        F1 : 112,
        F2 : 113,
        F3 : 114,
        F4 : 115,
        F5 : 116,
        F6 : 117,
        F7 : 118,
        F8 : 119,
        F9 : 120,
        F10: 121,
        F11: 122,
        F12: 123
    };

    //=============================================================================
    // SceneManager
    //  デバッグ実行のためのキー入力を受け付けます。
    //=============================================================================
    const _SceneManager_onKeyDown = SceneManager.onKeyDown;
    SceneManager.onKeyDown        = function(event) {
        _SceneManager_onKeyDown.apply(this, arguments);
        if (param.simultaneousCtrl === event.ctrlKey && param.simultaneousAlt === event.altKey) {
            this.onKeyDownForEventDebugger(event);
        }
    };

    SceneManager.onKeyDownForEventDebugger = function(event) {
        let keyDownValid = false;
        switch (event.keyCode) {
            case Input.functionReverseMapper[param.stepStart]:
                this._stepStart = true;
                keyDownValid    = true;
                break;
            case Input.functionReverseMapper[param.watchVariable]:
                this.showDialogWatchVariable();
                keyDownValid = true;
                break;
        }
        if (DebugManager.isValid()) {
            DebugManager.onKeyDownForDebugMode(event.keyCode);
            keyDownValid = true;
        }
        return keyDownValid ? !param.suppressFunc : true;
    };

    SceneManager.showDialogWatchVariable = function() {
        const watchTarget = prompt('Nhập biến hoặc script muốn theo dõi. Nếu để trống, sẽ dừng theo dõi.', '');
        Input.clear();
        window.focus();
        if (watchTarget === null) return;
        DebugManager.watchVariable(watchTarget);
        SoundManager.playOk();
    };

    SceneManager.isStepStart = function() {
        const result    = this._stepStart;
        this._stepStart = false;
        return result;
    };

    const _SceneManager_changeScene = SceneManager.changeScene;
    SceneManager.changeScene        = function() {
        if (DebugManager.isValid()) {
            this.stopDebug();
        }
        _SceneManager_changeScene.apply(this, arguments);
    };

    SceneManager.stopDebug = function() {
        if (this.isSceneChanging() && !this.isCurrentSceneBusy()) {
            if (this._scene instanceof Scene_Debug || this._nextScene instanceof Scene_Debug) {
                return;
            }
            DebugManager.forceStop();
        }
    };

    //=============================================================================
    // DebugManager
    //  デバッグ実行を状態を管理します。
    //=============================================================================
    DebugManager._debugCount        = 0;
    DebugManager._autoBreakFormulas = [];
    DebugManager._eventNamesMap     = {
        101: 'Hiển thị câu chữ',
        102: 'Hiển thị lựa chọn',
        103: 'Xử lý nhập số',
        104: 'Xử lý chọn vật phẩm',
        402: 'Hiển thị lựa chọn (khi **)',
        403: 'Hiển thị lựa chọn (khi hủy)',
        404: 'Kết thúc rẽ nhánh',
        105: 'Hiển thị câu chữ dạng cuộn',
        405: 'Hiển thị câu chữ dạng cuộn (nội dung thông báo)',
        108: 'Chú thích',
        109: 'Bỏ qua',
        111: 'Rẽ nhánh điều kiện',
        409: 'Kết thúc bỏ qua',
        411: 'Rẽ nhánh điều kiện (trường hợp khác)',
        412: 'Rẽ nhánh điều kiện (kết thúc rẽ nhánh)',
        112: 'Vòng lặp',
        413: 'Vòng lặp (lặp lại trở lên)',
        113: 'Ngắt vòng lặp',
        115: 'Ngắt xử lý sự kiện',
        117: 'Sự kiện chung',
        118: 'Nhãn',
        119: 'Nhảy đến nhãn',
        121: 'Thao tác công tắc',
        122: 'Thao tác biến',
        123: 'Thao tác công tắc tự thân',
        124: 'Thao tác hẹn giờ',
        125: 'Tăng/giảm tiền sở hữu',
        126: 'Tăng/giảm vật phẩm',
        127: 'Tăng/giảm vũ khí',
        128: 'Tăng/giảm giáp',
        129: 'Đổi thành viên',
        132: 'Đổi BGM chiến đấu',
        133: 'Đổi ME chiến thắng',
        134: 'Đổi cấm lưu',
        135: 'Đổi cấm menu',
        136: 'Đổi cấm chạm trận',
        137: 'Đổi cấm sắp xếp',
        138: 'Đổi màu cửa sổ',
        139: 'Đổi ME thất bại',
        140: 'Đổi BGM phương tiện',
        201: 'Di chuyển địa điểm',
        202: 'Đặt vị trí phương tiện',
        203: 'Đặt vị trí sự kiện',
        204: 'Cuộn bản đồ',
        205: 'Đặt lộ trình di chuyển',
        206: 'Lên/xuống phương tiện',
        211: 'Đổi trạng thái trong suốt',
        212: 'Hiển thị hoạt ảnh',
        213: 'Hiển thị biểu tượng bong bóng',
        214: 'Tạm xóa sự kiện',
        216: 'Đổi đội hình đi bộ',
        217: 'Tập hợp thành viên đội hình',
        221: 'Làm mờ dần màn hình',
        222: 'Làm hiện dần màn hình',
        223: 'Đổi tông màu màn hình',
        224: 'Chớp màn hình',
        225: 'Rung màn hình',
        230: 'Chờ',
        231: 'Hiển thị hình ảnh',
        232: 'Di chuyển hình ảnh',
        233: 'Xoay hình ảnh',
        234: 'Đổi tông màu hình ảnh',
        235: 'Xóa hình ảnh',
        236: 'Đặt thời tiết',
        241: 'Đặt BGM',
        242: 'Làm mờ dần BGM',
        243: 'Lưu BGM',
        244: 'Tiếp tục BGM',
        245: 'Phát BGS',
        246: 'Làm mờ dần BGS',
        249: 'Phát ME',
        250: 'Phát SE',
        251: 'Dừng SE',
        261: 'Phát video',
        281: 'Đổi hiển thị tên bản đồ',
        282: 'Đổi bộ tile',
        283: 'Đổi nền chiến đấu',
        284: 'Đổi phông nền xa',
        285: 'Lấy thông tin vị trí chỉ định',
        301: 'Xử lý chiến đấu',
        601: 'Xử lý chiến đấu (khi thắng)',
        602: 'Xử lý chiến đấu (khi chạy trốn)',
        603: 'Xử lý chiến đấu (khi thua)',
        302: 'Xử lý cửa hàng',
        303: 'Xử lý nhập tên',
        311: 'Tăng/giảm HP',
        312: 'Tăng/giảm MP',
        326: 'Tăng/giảm TP',
        313: 'Đổi trạng thái',
        314: 'Hồi phục toàn bộ',
        315: 'Tăng/giảm điểm kinh nghiệm',
        316: 'Tăng/giảm cấp độ',
        317: 'Tăng/giảm chỉ số năng lực',
        318: 'Tăng/giảm kỹ năng',
        319: 'Đổi trang bị',
        320: 'Đổi tên',
        321: 'Đổi nghề',
        322: 'Đổi ảnh nhân vật',
        323: 'Đổi ảnh phương tiện',
        324: 'Đổi biệt danh',
        325: 'Đổi hồ sơ',
        331: 'Tăng/giảm HP kẻ địch',
        332: 'Tăng/giảm MP kẻ địch',
        342: 'Tăng/giảm TP kẻ địch',
        333: 'Đổi trạng thái kẻ địch',
        334: 'Hồi phục toàn bộ kẻ địch',
        335: 'Cho kẻ địch xuất hiện',
        336: 'Biến hình kẻ địch',
        337: 'Hiển thị hoạt ảnh chiến đấu',
        339: 'Cưỡng chế hành động chiến đấu',
        340: 'Ngắt trận đấu',
        351: 'Mở màn hình menu',
        352: 'Mở màn hình lưu',
        353: 'Game over',
        354: 'Về màn hình tiêu đề',
        355: 'Script',
        356: 'Lệnh plugin (MV)',
        357: 'Lệnh plugin',
    };
    DebugManager._startDescription  = [
        '-------------------Bắt đầu thực thi từng bước.-------------------\n',
        'Đã phát hiện điểm dừng, tạm ngắt thực thi sự kiện.\n',
        '☆Cách thao tác\n',
        param.stepIn,
        ':Step in (thực thi 1 lệnh. Nếu có gọi sự kiện chung thì cũng chạy debug bên trong)\n',
        param.stepOver,
        ':Step over (thực thi 1 lệnh. Nơi gọi sự kiện chung sẽ được thực thi một loạt)\n',
        param.continue,
        ':Tiếp tục (kết thúc thực thi từng bước và tiếp tục xử lý)\n',
        'F9: Mở màn hình debug (chỉ ở màn hình bản đồ)\n'
    ];
    DebugManager._stopDescription   = [
        '-------------------Kết thúc thực thi từng bước.-------------------\n',
    ];

    DebugManager._timeCounterName = 'Execute time';

    DebugManager._watchList = [];

    DebugManager.getEventName = function(code) {
        return this._eventNamesMap[code];
    };

    DebugManager.onKeyDownForDebugMode = function(keyCode) {
        switch (keyCode) {
            case Input.functionReverseMapper[param.stepIn]:
                this._stepIn = true;
                break;
            case Input.functionReverseMapper[param.stepOver]:
                this._stepOver = true;
                break;
            case Input.functionReverseMapper[param.continue]:
                this._continue = true;
                break;
            case Input.functionReverseMapper[param.toggleWindow]:
                this._toggleWindow = true;
                break;
        }
    };

    DebugManager.clearStepFlags = function() {
        this._stepIn   = false;
        this._stepOver = false;
        this._continue = false;
    };

    DebugManager.start = function(interpreter) {
        this._interpreter = interpreter;
        if (param.showDevTools) {
            SceneManager.showDevTools();
        }
        if (this._debugCount === 0) {
            this.outputDebugDescription(this._startDescription);
        }
        this.clearStepFlags();
        this._debugCount++;
    };

    DebugManager.outputDebugDescription = function(descriptions) {
        console.log.apply(console, descriptions);
    };

    DebugManager.stop = function() {
        this._debugCount--;
        if (this._debugCount <= 0) {
            this.outputDebugDescription(this._stopDescription);
        }
        if (param.breakSwitchId > 0) {
            $gameSwitches.setValue(param.breakSwitchId, false);
        }
        this.clearStepFlags();
    };

    DebugManager.forceStop = function() {
        this._debugCount = 1;
        this.stop();
        this._interpreter = null;
    };

    DebugManager.isValid = function() {
        return this._debugCount > 0;
    };

    DebugManager.isStepIn = function() {
        return this._stepIn;
    };

    DebugManager.isStepOver = function() {
        return this._stepOver;
    };

    DebugManager.isContinue = function() {
        return this._continue;
    };

    DebugManager.isToggleWindow = function() {
        const toggle       = this._toggleWindow;
        this._toggleWindow = false;
        return toggle || Input.isTriggered('shift');
    };

    DebugManager.isAnyStep = function() {
        return this.isStepIn() || this.isStepOver() || this.isContinue();
    };

    DebugManager.getInterpreter = function() {
        return this._interpreter;
    };

    DebugManager.update = function(interpreter, commandFunc) {
        this._interpreter = interpreter;
        this._command     = interpreter.currentCommand();
        this._commandFunc = commandFunc;
        this.stopCountEventTime();
        return this.updateExecInterpreter();
    };

    DebugManager.isStepTargetCommand = function(code) {
        return code > 0 && code < 401;
    };

    DebugManager.updateExecInterpreter = function() {
        let result;
        if (this._command && this.isStepTargetCommand(this._command.code)) {
            result = this.updateExecMainCommand();
        } else {
            result = this.execInterpreter();
            if (!this._command) this.updateEndInterpreter();
        }
        this.clearStepFlags();
        return result;
    };

    DebugManager.updateEndInterpreter = function() {
        console.log(`${this._interpreter.getProcessNumber()} Interpreter End`);
        this._interpreter.disableStepExecute();
    };

    DebugManager.updateExecMainCommand = function() {
        if (this.isAnyStep()) {
            this.updateContinue();
            return this.execInterpreterWithLog();
        } else {
            return false;
        }
    };

    DebugManager.execInterpreterWithLog = function() {
        this.outputCommandInfo();
        this.startCountEventTime();
        const result = this.execInterpreter();
        if (this._interpreter.isWait()) {
            this.stopCountEventTime();
        }
        return result;
    };

    DebugManager.execInterpreter = function() {
        return this._commandFunc.call(this._interpreter);
    };

    DebugManager.updateContinue = function() {
        if (this.isContinue()) {
            this._interpreter.disableStepExecute();
        }
    };

    DebugManager.outputCommandInfo = function() {
        console.log(this.getInterpreterAddress());
        console.log(this._command.parameters);
    };

    DebugManager.getInterpreterAddress = function() {
        const code = this._command.code;
        return `${this._interpreter.getProcessNumber()} Code:${code} Name:${this._eventNamesMap[code]}`;
    };

    DebugManager.startCountEventTime = function() {
        this._eventTimeCounter = true;
        console.time(this._timeCounterName);
    };

    DebugManager.stopCountEventTime = function() {
        if (!this._eventTimeCounter) return;
        this._eventTimeCounter = false;
        console.timeEnd(this._timeCounterName);
    };

    DebugManager.watchVariable = function(watchTarget) {
        if (watchTarget === '') {
            this.unwatchVariable();
            return;
        }
        if (!this._watchList.contains(watchTarget)) {
            if (this._watchList.length >= param.maxWatchNum) {
                this._watchList.shift();
            }
            this._watchList.push(watchTarget);
        }
    };

    DebugManager.isScriptWatcher = function(watchTarget) {
        return isNaN(Number(watchTarget));
    };

    DebugManager.unwatchVariable = function() {
        this._watchList = [];
    };

    DebugManager.iterateWatcher = function(callBackFunc) {
        this._watchList.forEach(callBackFunc);
    };

    DebugManager.getWatcherSize = function() {
        return this._watchList.length;
    };

    DebugManager.isAutoBreak = function() {
        return param.breakSwitchId > 0 ? $gameSwitches.value(param.breakSwitchId) : false;
    };

    DebugManager.canStart = function(interpreter) {
        if ($gameMap.isInterpreterOf(interpreter) || $gameTroop._interpreter === interpreter) {
            if (SceneManager.isStepStart()) {
                return true;
            }
        }
        return this.isAutoBreak() && !this.isValid();
    };

    //=============================================================================
    // Game_Interpreter
    //  ステップ実行の場合は、デバッガに自身を渡します。
    //=============================================================================
    const _Game_Interpreter_setup    = Game_Interpreter.prototype.setup;
    Game_Interpreter.prototype.setup = function(list, eventId) {
        _Game_Interpreter_setup.apply(this, arguments);
        if (this._depth === 0 && param.eventTest && DataManager.isEventTest()) {
            this.enableStepExecute();
        }
        this.setPageIndex();
    };

    const _Game_Interpreter_terminate    = Game_Interpreter.prototype.terminate;
    Game_Interpreter.prototype.terminate = function() {
        _Game_Interpreter_terminate.apply(this, arguments);
        this._commonEventId = 0;
    };

    Game_Interpreter.prototype.setPageIndex = function() {
        const event = $gameMap.event(this._eventId);
        if (event) {
            this._pageIndex = event.getPageIndex() + 1;
            this._eventName = event.event().name;
        } else {
            this._pageIndex = 0;
            this._eventName = '';
        }
    };

    Game_Interpreter.prototype.setBattleEventPageIndex = function(value, span) {
        this._battlePageIndex = value;
        this._battleSpan      = span;
    };

    Game_Interpreter.prototype.enableStepExecute = function() {
        if (param.disableDebugCtrlKey && Input.isPressed('control')) return;
        this._debugging = true;
        DebugManager.start(this);
    };

    Game_Interpreter.prototype.disableStepExecute = function() {
        this._debugging = false;
        DebugManager.stop();
    };

    const _Game_Interpreter_updateWait    = Game_Interpreter.prototype.updateWait;
    Game_Interpreter.prototype.updateWait = function() {
        const result = _Game_Interpreter_updateWait.apply(this, arguments);
        if (DebugManager.canStart(this)) {
            this.enableStepExecute();
        }
        return result;
    };

    const _Game_Interpreter_executeCommand    = Game_Interpreter.prototype.executeCommand;
    Game_Interpreter.prototype.executeCommand = function() {
        if (DebugManager.canStart(this)) {
            this.enableStepExecute();
        }
        if (this.isDebugging()) {
            return DebugManager.update(this, _Game_Interpreter_executeCommand);
        } else {
            return _Game_Interpreter_executeCommand.apply(this, arguments);
        }
    };

    Game_Interpreter.prototype.isDebugging = function() {
        return this._debugging && DebugManager.isValid();
    };

    const _Game_Interpreter_setupReservedCommonEvent    = Game_Interpreter.prototype.setupReservedCommonEvent;
    Game_Interpreter.prototype.setupReservedCommonEvent = function() {
        if ($gameTemp.isCommonEventReserved()) {
            this.setCommonEventId($gameTemp._commonEventId);
        }
        return _Game_Interpreter_setupReservedCommonEvent.apply(this, arguments);
    };

    const _Game_Interpreter_command117    = Game_Interpreter.prototype.command117;
    Game_Interpreter.prototype.command117 = function(params) {
        const result = _Game_Interpreter_command117.apply(this, arguments);
        if (this._childInterpreter) {
            const commonEventId = params[0];
            this._childInterpreter.setCommonEventId(commonEventId);
            if (this.isDebugging() && DebugManager.isStepIn()) {
                this._childInterpreter.enableStepExecute();
            }
        }
        return result;
    };

    const _Game_Interpreter_command122    = Game_Interpreter.prototype.command122;
    Game_Interpreter.prototype.command122 = function(params) {
        return params[3] === 4 ? this.execScriptCommandWithRescue(params, _Game_Interpreter_command122) :
            _Game_Interpreter_command122.apply(this, arguments);
    };

    const _Game_Interpreter_command355    = Game_Interpreter.prototype.command355;
    Game_Interpreter.prototype.command355 = function() {
        return this.execScriptCommandWithRescue(this.getScriptString(), _Game_Interpreter_command355);
    };

    Game_Interpreter.prototype.execScriptCommandWithRescue = function(script, process) {
        let result = true;
        try {
            result = process.apply(this, arguments);
        } catch (e) {
            const logValue = [
                '----- Đã phát hiện lỗi script.----- \n',
                `- Error Process Id   : ${this.getProcessNumber()}\n`,
                `- Error Process Line : ${this.getProcessLine()}\n`,
                `- Error Process Name : ${this.getProcessName()}\n`,
                `- Error Script Text\n${script}`,
                '- Error Detail'
            ];
            console.log.apply(console, logValue);
            console.error(e.stack);
            if (param.scriptDebug === 1) {
                this.enableStepExecute();
            } else if (param.scriptDebug === 0) {
                throw e;
            }
        }
        return result;
    };

    Game_Interpreter.prototype.getScriptString = function() {
        let script = this.currentCommand().parameters[0] + '\n';
        let index  = this._index + 1;
        while (this._list[index] && this._list[index].code === 655) {
            script += this._list[index].parameters[0] + '\n';
            index++;
        }
        return script;
    };

    Game_Interpreter.prototype.getProcessNumber = function() {
        if (this._commonEventId) {
            return `Common Event ID:${this._commonEventId}`;
        } else if (this._battlePageIndex) {
            return `Battle Event Page:${this._battlePageIndex}`;
        } else if (DataManager.isEventTest()) {
            return 'Event Test';
        } else {
            return `Map ID:${this._mapId} Event ID:${this._eventId} Page:${this._pageIndex}`;
        }
    };

    Game_Interpreter.prototype.getProcessLine = function() {
        let line = 0;
        this._list.some(function(command, index) {
            if (command.code < 400 && command.code > 0) {
                line++;
            }
            return this._index <= index;
        }, this);
        return line;
    };

    Game_Interpreter.prototype.getProcessName = function() {
        if (this._commonEventId) {
            return $dataCommonEvents[this._commonEventId].name;
        } else if (this._battlePageIndex) {
            return `Sự kiện trận đấu　Khoảng : ${Game_Interpreter.battleSpanNames[this._battleSpan]}`;
        } else if (DataManager.isEventTest()) {
            return 'Test sự kiện';
        } else {
            return this._eventName;
        }
    };

    Game_Interpreter.battleSpanNames = {
        0: 'Trận đấu',
        1: 'Lượt',
        2: 'Thời điểm'
    };

    Game_Interpreter.prototype.setCommonEventId = function(id) {
        this._commonEventId = id;
    };

    Game_Interpreter.prototype.isWait = function() {
        return this._waitCount > 0 || this._waitMode;
    };

    Game_Interpreter.prototype.getIndex = function() {
        return this._index;
    };

    Game_Interpreter.prototype.getVisibleList = function() {
        return this._list.filter(command => !!DebugManager.getEventName(command.code));
    };

    //=============================================================================
    // Game_CommonEvent
    //  実行中のコモンイベントIDを保持します。
    //=============================================================================
    const _Game_CommonEvent_refresh    = Game_CommonEvent.prototype.refresh;
    Game_CommonEvent.prototype.refresh = function() {
        _Game_CommonEvent_refresh.apply(this, arguments);
        if (this._interpreter) {
            this._interpreter.setCommonEventId(this._commonEventId);
        }
    };

    const _Game_Troop_setupBattleEvent    = Game_Troop.prototype.setupBattleEvent;
    Game_Troop.prototype.setupBattleEvent = function() {
        const prevRunning = this._interpreter.isRunning();
        _Game_Troop_setupBattleEvent.apply(this, arguments);
        if (!prevRunning && this._interpreter.isRunning()) {
            this.setupBattleEventPage();
        }
    };

    Game_Troop.prototype.setupBattleEventPage = function() {
        const pages = this.troop().pages;
        for (let i = 0; i < pages.length; i++) {
            const page = pages[i];
            if (this.meetsConditions(page)) {
                this._interpreter.setBattleEventPageIndex(i + 1, page.span);
                break;
            }
        }
    };

    //=============================================================================
    // Game_Event
    //  ページインデックスを設定します。
    //=============================================================================
    Game_Event.prototype.getPageIndex = function() {
        return this._pageIndex;
    };

    //=============================================================================
    // Scene_Base
    //  インタプリタウィンドウを作成します
    //=============================================================================
    const _Scene_Base_update    = Scene_Base.prototype.update;
    Scene_Base.prototype.update = function() {
        _Scene_Base_update.apply(this, arguments);
        this.updateDebug();
        this.updateWatcher();
    };

    Scene_Base.prototype.updateDebug = function() {
        if (DebugManager.isValid()) {
            this.updateDebugWindows();
        } else if (this._debugWindow) {
            this.removeInterpreterWindow();
            this.removeDebugWindow();
        }
        if (DebugManager.isToggleWindow()) {
            this._debugWindowHidden = !this._debugWindowHidden;
            this.toggleDebugWindow();
        }
    };

    Scene_Base.prototype.updateDebugWindows = function() {
        if (!this._debugWindow) {
            this.createDebugWindow();
            this.createInterpreterWindow();
            this.toggleDebugWindow();
        }
    };

    Scene_Base.prototype.updateWatcher = function() {
        if (DebugManager.getWatcherSize() > 0) {
            if (!this._watcherWindow) {
                this.createWatcherWindow();
                this.toggleDebugWindow();
            }
        } else if (this._watcherWindow) this.removeWatcherWindow();
    };

    Scene_Base.prototype.createInterpreterWindow = function() {
        const debug = this._debugWindow;
        const y = debug.y + debug.height;
        const rect = new Rectangle(debug.x, y, settings.interpreterWindow.width, Graphics.boxHeight - y);
        this._interpreterWindow = new Window_Interpreter(rect);
        this._interpreterWindow.setHandler('ok', this.onInterpreterWindowOk.bind(this));
        this._interpreterWindow.setHandler('cancel', this.onInterpreterWindowCancel.bind(this));
        this.addWindow(this._interpreterWindow);
    };

    Scene_Base.prototype.createDebugWindow = function() {
        const rect = new Rectangle(0, 0, settings.debugWindow.width, 1);
        this._debugWindow = new Window_DebugInfo(rect);
        this.addWindow(this._debugWindow);
    };

    Scene_Base.prototype.createWatcherWindow = function() {
        const rect = new Rectangle(0, 0, settings.watcherWindow.width, 1);
        this._watcherWindow = new Window_Watcher(rect);
        this.addWindow(this._watcherWindow);
    };

    Scene_Base.prototype.onInterpreterWindowOk = function() {
        DebugManager.onKeyDownForDebugMode(Input.functionReverseMapper[param.okHandler]);
        this._interpreterWindow.activate();
    };

    Scene_Base.prototype.onInterpreterWindowCancel = function() {
        DebugManager.onKeyDownForDebugMode(Input.functionReverseMapper[param.cancelHandler]);
        this._interpreterWindow.activate();
    };

    Scene_Base.prototype.removeInterpreterWindow = function() {
        this._windowLayer.removeChild(this._interpreterWindow);
        this._interpreterWindow = null;
    };

    Scene_Base.prototype.removeDebugWindow = function() {
        this._windowLayer.removeChild(this._debugWindow);
        this._debugWindow = null;
    };

    Scene_Base.prototype.removeWatcherWindow = function() {
        this._windowLayer.removeChild(this._watcherWindow);
        this._watcherWindow = null;
    };

    Scene_Base.prototype.toggleDebugWindow = function() {
        if (this._interpreterWindow) {
            this._interpreterWindow.visible = !this._debugWindowHidden;
        }
        if (this._debugWindow) {
            this._debugWindow.visible = !this._debugWindowHidden;
        }
        if (this._watcherWindow) {
            this._watcherWindow.visible = !this._debugWindowHidden;
        }
    };

    //=============================================================================
    // Scene_Debug
    //  デバッグ画面にはデバッグ関連ウィンドウを表示しません。
    //=============================================================================
    Scene_Debug.prototype.updateDebug = function() {};

    //=============================================================================
    // Scene_MenuBase
    //  メニュー系画面には監視ウィンドウを表示しません。
    //=============================================================================
    Scene_MenuBase.prototype.updateWatcher = function() {};

    //=============================================================================
    // Window_DebugInfo
    //  デバッグ情報ウィンドウを扱うクラスです。
    //=============================================================================
    class Window_DebugInfo extends Window_Base {
        constructor(rect) {
            super(rect);
            this.height = this.fittingHeight(2);
            this.createContents();
            this.refresh();
        }

        refresh() {
            this._interpreter = DebugManager.getInterpreter();
            this.contents.clear();
            this.drawText(this._interpreter.getProcessName(), 0);
            this.drawText(this._interpreter.getProcessNumber(), 1);
        }

        lineHeight() {
            return this.standardFontSize() + 8;
        }

        fittingHeight(numLines) {
            return numLines * this.itemHeight() + this.standardPadding() * 2;
        }

        resetFontSettings() {
            super.resetFontSettings();
            this.contents.fontSize = this.standardFontSize();
        }

        updatePadding() {
            this.padding = this.standardPadding();
        }

        standardFontSize() {
            return settings.debugWindow.fontSize;
        }

        standardPadding() {
            return settings.debugWindow.padding;
        }

        drawText(text, line) {
            this.contents.drawText(text, 0, this.lineHeight() * line, this.contentsWidth(), this.lineHeight(), 'left');
        }

        update() {
            super.update();
            if (this._interpreter !== DebugManager.getInterpreter()) {
                this.refresh();
            }
        }
    }

    //=============================================================================
    // Window_Interpreter
    //  インタプリタウィンドウを扱うクラスです。
    //=============================================================================
    class Window_Interpreter extends Window_Command {
        constructor(rect) {
            super(rect);
            this.setCursorFixed(true);
            this.setup();
        }

        itemTextAlign() {
            return 'left';
        }

        setup() {
            this._interpreterIndex = -1;
            this._interpreter      = DebugManager.getInterpreter();
            this.refresh();
            this.updateIndex();
        }

        numVisibleRows() {
            return settings.interpreterWindow.lines;
        }

        resetFontSettings() {
            super.resetFontSettings();
            this.contents.fontSize = this.standardFontSize();
        }

        updatePadding() {
            this.padding = this.standardPadding();
        }

        lineHeight() {
            return this.standardFontSize() + 8;
        }

        standardFontSize() {
            return settings.interpreterWindow.fontSize;
        }

        standardPadding() {
            return settings.interpreterWindow.padding;
        }

        makeCommandList() {
            if (!this._interpreter || !this._interpreter.isRunning()) {
                this._list = [];
                return;
            }
            this._list = this._interpreter.getVisibleList();
        }

        update() {
            super.update();
            if (this._interpreter !== DebugManager.getInterpreter()) {
                this.setup();
            }
            if (this._interpreterIndex !== this._interpreter.getIndex()) {
                this._interpreterIndex = this._interpreter.getIndex();
                if (this._interpreter.isRunning()) {
                    this.updateIndex();
                }
            }
        }

        updateIndex() {
            this.select(this.getCurrentIndex());
            const halfRow = Math.floor(this.numVisibleRows() / 2);
            if (this.index() - this.topRow() > halfRow) {
                this.setTopRow(this.index() - halfRow);
            }
        }

        getCurrentIndex() {
            const command = this._interpreter.currentCommand();
            for (let i = 0; i < this._list.length; i++) {
                if (this._list[i] === command) {
                    return i;
                }
            }
            return -1;
        }

        commandName(index) {
            let commandValue = '';
            for (let i = 0; i < this._list[index].indent; i++) {
                commandValue += '  ';
            }
            const code = this._list[index].code;
            const prefix = code >= 400 ? '：' : '◆';
            commandValue += prefix + (DebugManager.getEventName(code) || code);
            return commandValue;
        }

        isCommandEnabled(index) {
            return DebugManager.isStepTargetCommand(this._list[index]?.code);
        }

        isCurrentItemEnabled() {
            return this.isCommandEnabled(this.index());
        }

        playOkSound() {}
    }

    //=============================================================================
    // Window_Watcher
    //  監視ウィンドウを扱うクラスです。
    //=============================================================================
    class Window_Watcher extends Window_Command {
        constructor(rect) {
            super(rect);
            this.height = this.fittingHeight(this.numVisibleRows());
            this.createContents();
            this.refresh();
            this.select(-1);
            this.deactivate();
            this.x = Graphics.boxWidth - this.width;
        }

        itemTextAlign() {
            return 'left';
        }

        numVisibleRows() {
            return param.maxWatchNum;
        }

        resetFontSettings() {
            super.resetFontSettings();
            this.contents.fontSize = this.standardFontSize();
        }

        updatePadding() {
            this.padding = this.standardPadding();
        }

        lineHeight() {
            return this.standardFontSize() + 8;
        }

        fittingHeight(numLines) {
            return numLines * this.itemHeight() + this.standardPadding() * 2;
        }

        standardFontSize() {
            return settings.watcherWindow.fontSize;
        }

        standardPadding() {
            return settings.watcherWindow.padding;
        }

        makeCommandList() {
            if (this._newList) {
                this._list = this._newList;
            }
        }

        makeNewCommandList() {
            const newList = [];
            DebugManager.iterateWatcher(function(watchTarget) {
                newList.push(this.makeCommandItem(watchTarget));
            }.bind(this));
            if (newList.toString() !== this._list.toString()) {
                this._newList = newList;
            } else {
                this._newList = null;
            }
        }

        makeCommandItem(watchTarget) {
            if (!DebugManager.isScriptWatcher(watchTarget)) {
                const variableName = $dataSystem.variables[watchTarget];
                const value = $gameVariables.value(watchTarget);
                const text = isFinite(value) ? value.padZero(6) : String(value);
                return `Biến [${watchTarget.padZero(4)}]:[${text}](${variableName})`;
            } else {
                let result;
                try {
                    result = eval(watchTarget);
                } catch (e) {
                    result = e.message;
                }
                return `${watchTarget} : ${result}`;
            }
        }

        update() {
            super.update();
            this.makeNewCommandList();
            if (this._newList) {
                super.refresh();
            }
        }

        commandName(index) {
            return this._list[index];
        }

        isCommandEnabled() {
            return true;
        }
    }
})();
