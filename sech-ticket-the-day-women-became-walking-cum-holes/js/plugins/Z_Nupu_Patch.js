//ぬぷ竜バグ対応パッチ
//メイド喫茶：list が undefined対応
Game_Interpreter.prototype.EvStart = function (_EvId) {
    try {
        $gameMap._events[_EvId].start();
    } catch (e) { 
        console.log("イベント未発見"); 
    }
}
var Nupu_ErrLogUpdate_Add = Game_Interpreter.prototype.NUpdate;
Game_Interpreter.prototype.NUpdate = function () {
    Nupu_ErrLogUpdate_Add.call(this);
    if (Input.isTriggered('tab')) { //'tab'キーを押下した時
        N_ErrViewFlg = false; //リセット処理を行う
        N_ErrMsg = [];
        for (var ei = ErrLogPic; ei <= ErrLogPic + 10; ei++) {
            this.DelPict(ei); //ピクチャを消す
        }
    }
}