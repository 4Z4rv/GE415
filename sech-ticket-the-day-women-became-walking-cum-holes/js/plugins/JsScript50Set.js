/*:ja
 * @plugindesc 
 */
/*
    MessageWindowPopup.js 必須＆改造
*/
const picPath = "pictures/H_Scene/";   
const FukiPicPath = "pictures/H_Scene/Fukidasi/";   
var B_width = 528;  
var B_height = 102; 
var _HTalkFlg = false;  
class H_Set { 
    constructor(_FolName, _mName, _Par , _x , _y) {
        this._FolName = _FolName; 
        this._mName = _mName;   
        this._Par = _Par;   
        this._x = _x;       
        this._y = _y;       
    }
}
class Chara_FPos {
    constructor(_folName, _FPosArr) {
        this._folName = _folName;
        this._FPosArr = _FPosArr;
    }
} 
class _CFPos { 
    constructor(_mName,_x,_y) { 
        this._mName = _mName;  
         this._x = _x;      
         this._y = _y;      
     }
}
class Fuki {
    constructor(_FName, _FPosArr) {
        this._FName = _FName;
        this._FPosArr = _FPosArr;
    }
}
class F_Opt { 
    constructor(_pWidth, _ZX, _ZY) { 
        this._pWidth = _pWidth; 
        this._ZX = _ZX;         
        this._ZY = _ZY;         
     }
}
var _HtFinFlg = false;
Game_Interpreter.prototype.H_Talk_Start = function () {
    _HtFinFlg = true;   
    _HTalkFlg = true;  
    this.Talk_Start(); 
}
Game_Interpreter.prototype.H_Talk_End = function () {
    this.MovePict(PN_HScene, true, true, 15, 0, true, true);
    this.MovePict(PN_Fuki, true, true, 15, 0, true, true);
    this.Chara_FOut();
    NN_PAnime = undefined;
    _HTalkFlg = false;
    _FImgPos._x = 0;
    _FImgPos._y = 0;
    _FTxtPos._x = 0;
    _FTxtPos._y = 0;
}
var fuki_vflg = false; 
var txt_haba = 0;   
var FPos;   
var H_CView_Skip = false; 
Game_Interpreter.prototype.H_CView = function (_folName, _mName , _PNo) {
    if(H_CView_Skip) return;
    for (var i = 0; i <= _CharaData.length - 1; i++) {
        if (_CharaData[i]._folName == _folName && _CharaData[i]._mName == _mName){
            var _NoStr = _folName.replace("Chara_","");
            var _picNm = picPath + _folName + "/" + _NoStr + "_" + _mName + "_" + _PNo;
            if (!_HtFinFlg) {
                this.SetPict(PN_HScene, _picNm, _CharaData[i]._x, _CharaData[i]._y,
                    255, _CharaData[i].Par, _CharaData[i].Par);
            }else{
                this.SetPict(PN_HScene, _picNm, _CharaData[i]._x, _CharaData[i]._y,
                    0, _CharaData[i].Par, _CharaData[i].Par);
                this.MovePict(PN_HScene, true, true, 30, 255, true, true);
                _HtFinFlg = false;
            }
            return; 
        }
    }
    console.log("該当のキャラのポーズが登録されていません");
}
var _FImgPos = new Pos2D(0, 0);
var _FTxtPos = new Pos2D(0, 0);
var FukiName = "Nomal"; 
var NTH_Fuki_Update = Game_Interpreter.prototype.NUpdate;
Game_Interpreter.prototype.NUpdate = function () {
    NTH_Fuki_Update.call(this)
    if (fuki_vflg && _HTalkFlg && $gameSwitches.value(SW_会話中)) {
        if(_FImgPos._x == 0 && _FImgPos._y == 0) return;
        var _SetX = _FImgPos._x; 
        var _SetY = _FImgPos._y;
        this.N_Plgin("MWP_FREE", [_FImgPos._x + _FTxtPos._x, _FImgPos._y + _FTxtPos._y]);
        if (FukiName == "") return; 
        this.SetPict(PN_Fuki, FukiPicPath + FukiName, _SetX, _SetY, 255);
        this.MovePict(PN_Fuki, true, true, 1, 255);
        fuki_vflg = false;
    }
}
var NTH_Cd101 = Game_Interpreter.prototype.command101;
Game_Interpreter.prototype.command101 = function () {
    NTH_Cd101.call(this);
    if (_HTalkFlg) {
        if ($gameMessage._texts.length > 0) {
            $gameMessage._texts[0] = "\\OW[4]\\OC[0]\\C[15]" + $gameMessage._texts[0];
        }
    }
}
