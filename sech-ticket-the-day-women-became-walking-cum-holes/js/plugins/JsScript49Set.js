/*:ja
 * @plugindesc 
 */
const _BasePosY = 640; 
const TatieMax = 9;     
const Tatie_Path = "pictures/Tatie/";   
const SW_会話中 = 15;
class _Chara {
    constructor(_No, _Name, _ZrPos) { 
        this._No = _No;     
        this._Name = _Name; 
        this._ZrPos = _ZrPos;  
     }
}
Game_Interpreter.prototype.Talk_Start = function () {
    this.SetPict(PN_TalkBack, "TalkBack", 0, 0, 0);
    this.MovePict(PN_TalkBack, true, true, 10);
}
Game_Interpreter.prototype.Talk_End = function () {
    this.MovePict(PN_TalkBack, true, true, 30, 0); 
    this.MovePict(PN_Fuki, true, true, 15, 0, true, true);
    this.Chara_FOut();
    PN_LChara = 20;
    PN_RChara = 21;
    _HTalkFlg = false;
    _FImgPos._x = 0;
    _FImgPos._y = 0;
    _FTxtPos._x = 0;
    _FTxtPos._y = 0;
}
Game_Interpreter.prototype.DotTalk_End = function () {
    this.MovePict(1, true, true, 15, 0); 
}
class VChara { 
    constructor( _Chara, _mName ) { 
        this._Chara = _Chara;   
        this._mName = _mName;   
        this._X; 
        this._Y; 
     }
}
var PN_LChara = 20;
var PN_RChara = 21;
var _Set_L_PicTop = function() {
    PN_LChara = 21;
    PN_RChara = 20;
}
var L_VChara = null; 
var R_VChara = null; 
var L_ImgStr = ""; var L_ZX = 0;
var R_ImgStr = ""; var R_ZX = 0;
//this.Chara_FIn(キャラ番号 , ポジションStr , 表情番号);
Game_Interpreter.prototype.Chara_FIn = function (_folName, _PosStr, _mName, _HNo) {
    if (_即演出Flg){
        this.Chara_Cng(_folName, _PosStr, _mName, _HNo);
        return;
    }
    var _tteFolName = "pictures/H_Scene/" + _folName + "/Tatie/"; 
    var _CName = _folName.replace("Chara_", ""); 
    var _Filename = _tteFolName + _CName + "_" + _mName + "_" + _HNo; 
    var _TxtFukiData = GetTxtCData(_folName, _mName);
    if (_TxtFukiData == undefined){ 
        _TxtFukiData = new TxtFukiData("", "", 0, 0, 400, 200, -100, -20, 400, 200);
    }
    var _ZureX = 30; 
    var _PicNo = 0;
    var _SetChara = new VChara(_folName, _mName);
    if (_PosStr == "n") {
        if (R_VChara != null) {
            this.MovePict(PN_RChara, R_VChara._X, R_VChara._Y, 30);
            if(!AllLightFlg) this.PicCngColor(PN_RChara, [-50,-50,-50,-50]);
        }
        if (L_VChara != null) {
            this.MovePict(PN_LChara, L_VChara._X, L_VChara._Y, 30);
            if(!AllLightFlg) this.PicCngColor(PN_LChara, [-50,-50,-50,-50]);
        }
        return; 
    }
    if (_PosStr == "l"){
        _PicNo = PN_LChara;
        _ZureX *= -1;
        _SetChara._X = _TxtFukiData._lpx;
        _SetChara._Y = _TxtFukiData._lpy;
        L_VChara = _SetChara;
        if (R_VChara != null) {
            this.MovePict(PN_RChara, R_VChara._X, R_VChara._Y, 30);
            if(!AllLightFlg) this.PicCngColor(PN_RChara, [-50,-50,-50,-50]);
        }
        L_ImgStr = _Filename;
    }
    if (_PosStr == "r") {
        _PicNo = PN_RChara;
        _ZureX *= 1;
        _SetChara._X = _TxtFukiData._rpx;
        _SetChara._Y = _TxtFukiData._rpy;
        R_VChara = _SetChara;
        if (L_VChara != null) {
            this.MovePict(PN_LChara, L_VChara._X, L_VChara._Y, 30);
            if(!AllLightFlg) this.PicCngColor(PN_LChara, [-50,-50,-50,-50]);
        }
        R_ImgStr = _Filename;
    }
    this.SetPict(_PicNo, _Filename, _SetChara._X + _ZureX, _SetChara._Y, 0);
    this.MovePict(_PicNo, _SetChara._X, _SetChara._Y, 30, 255);
}
Game_Interpreter.prototype.Chara_PicDel = function() {
    this.DelPict(PN_LChara);
    this.DelPict(PN_RChara);
}
var AllLightFlg = false; 
Game_Interpreter.prototype.Chara_Cng = function (_folName, _PosStr, _mName, _HNo) {
    var _tteFolName = "pictures/H_Scene/" + _folName + "/Tatie/"; 
    var _CName = _folName.replace("Chara_", ""); 
    var _Filename = _tteFolName + _CName + "_" + _mName + "_" + _HNo; 
    var _TxtFukiData = GetTxtCData(_folName, _mName);
    var _syRnd = 0;
    if (_PosStr == "l" && L_VChara != null) {
        if (L_VChara._mName != _mName || L_VChara._Chara != _TxtFukiData._folName) {
            L_VChara._mName = _mName;
            L_VChara._X = _TxtFukiData._lpx;
            L_VChara._Y = _TxtFukiData._lpy;
        }
        if (L_ImgStr != _Filename){
            _syRnd = Math.floor(Math.random() * 4);
            L_ImgStr = _Filename;
        } 
        this.SetPict(PN_LChara, _Filename, L_VChara._X, L_VChara._Y + _syRnd, 255);
        this.PicCngColor(PN_LChara);
    }
    if (_PosStr == "r" && R_VChara != null) {
        if (R_VChara._mName != _mName || R_VChara._Chara != _TxtFukiData._folName) {
            R_VChara._mName = _mName;
            R_VChara._X = _TxtFukiData._rpx;
            R_VChara._Y = _TxtFukiData._rpy;
        }
        if (R_ImgStr != _Filename) {
            _syRnd = Math.floor(Math.random() * 4);
            R_ImgStr = _Filename;
        } 
        this.SetPict(PN_RChara, _Filename, R_VChara._X, R_VChara._Y + _syRnd, 255);
        this.PicCngColor(PN_RChara);
    }
    if ((_PosStr == "r") && L_VChara != null) {
        this.MovePict(PN_LChara, true, true, 30);
        if (!AllLightFlg) this.PicCngColor(PN_LChara, [-50, -50, -50, -50]);
    }
    if ((_PosStr == "l") && R_VChara != null) {
        this.MovePict(PN_RChara, true, true, 30);
        if (!AllLightFlg) this.PicCngColor(PN_RChara, [-50, -50, -50, -50]);
    }
}
Game_Interpreter.prototype.Chara_CngNR = function () {
    if (L_VChara != null){
        //this.MovePict(PN_LChara, true, true, 30);
        this.PicCngColor(PN_LChara);
    } 
    if (R_VChara != null){
        //his.MovePict(PN_RChara, true, true, 30);
        this.PicCngColor(PN_RChara);
    } 
}
var _NotMoveFOutFlg = false;
Game_Interpreter.prototype.Chara_FOut = function (_PosStr) { 
    var _PosStr = typeof _PosStr !== 'undefined' ? _PosStr : "";
    var _ZureX = 30; 
    if ((_PosStr == "r" || _PosStr == "") && R_VChara != null) {
        if(_NotMoveFOutFlg){
            this.MovePict(PN_RChara, true, true, 30, 0);
        } else {
            this.MovePict(PN_RChara, R_VChara._X + _ZureX, R_VChara._Y, 30, 0);
        }
        R_VChara = null;
    }
    if ((_PosStr == "l" || _PosStr == "") && L_VChara != null) {
        _ZureX *= -1;
        if(_NotMoveFOutFlg){
            this.MovePict(PN_LChara, true, true, 30, 0);
        } else {
            this.MovePict(PN_LChara, L_VChara._X + _ZureX, L_VChara._Y, 30, 0);
        }
        L_VChara = null;
    }
    _NotMoveFOutFlg = false;
}
function CNoRtn(num) { 
    return ('0000000000' + num).slice(-2);
}
var PosStrX = function(_PosStr){
    if (_PosStr == "r") return 1160;
    if (_PosStr == "rl") return 1160 - 100;
    if (_PosStr == "rr") return 1160 + 100;
    console.log("ND:該当するPosStr:" + _PosStr + "が存在しませんでした");
}
var _FukiPos = new Pos2D(0, 0);
Game_Interpreter.prototype.NNTxtFukiSet = function (_folNm, _mStr, _PosStr, _FName) {
    _H会話フラグ = false;
    _即演出Flg = false;
    SceneManager._scene._messageWindow._nameWindow.close(); 
    FukiName = _FName;
    for (var i = 0; i <= _CharaTxtFuki.length - 1; i++) {
        if (_CharaTxtFuki[i]._folName == _folNm && _CharaTxtFuki[i]._mName == _mStr) {
            switch (_PosStr) {
                case "l": 
                    _FImgPos._x = _CharaTxtFuki[i]._lfx;
                    _FImgPos._y = _CharaTxtFuki[i]._lfy;
                    _FTxtPos._x = 30; _FTxtPos._x = 10;
                    break;
                case "r": 
                    _FImgPos._x = _CharaTxtFuki[i]._rfx;
                    _FImgPos._y = _CharaTxtFuki[i]._rfy;
                    _FTxtPos._x = 30; _FTxtPos._x = 150; 
                    break;
                case "n": 
                    _FImgPos._x = _CharaTxtFuki[i]._lfx;
                    _FImgPos._y = _CharaTxtFuki[i]._lfy;
                    _FTxtPos._x = 30; _FTxtPos._x = 10; 
                    break;
            }
        }
    }
}
Game_Interpreter.prototype.NNTxtFukiDel = function () {
    FukiName = "";
    this.MovePict(PN_Fuki, true, true, 10, 0);
}
const SelfPicPath = "pictures/self/";   
var _TalkPsFlg = -1; var _SelfWinNo = 0
var _selfOff = false; 
var NT_Cd101 = Game_Interpreter.prototype.command101;
Game_Interpreter.prototype.command101 = function () {
    NT_Cd101.call(this);
    if(!$gameSwitches.value(SW_会話中)) {
        _selfOff = false;
        if($gameMessage._texts.length > 1){
            _selfOff = $gameMessage._texts[0] == '';
        }
        if ($gameMessage._texts.length > 0) {
            $gameMessage._texts[0] = "\\OW[4]\\OC[0]\\C[15]" + $gameMessage._texts[0];
            _SelfWinNo = this._params[3] + 1;
        }
        _SetSlfPsX = 0; _SetSlfPsY = 0; 
        _TalkPsFlg = 10;
    }
}
var _DotTalkMode = false;
var _NT_TTUpdate = Game_Interpreter.prototype.NUpdateSc;
var _SetSlfPsX = 0; 
var _SetSlfPsY = 0; 
Game_Interpreter.prototype.NUpdateSc = function () {
    _NT_TTUpdate.call(this);
      if(_TalkPsFlg == 0){
        if($gameScreen.picture(PN_TalkBack) == undefined){
            this.SetPictFIn( PN_TalkBack , "TalkBack" , 0 , 0 , 0 , 0 , 15);
        }
        if($gameScreen.picture(PN_TalkBack)._opacity == 0){
            this.SetPictFIn( PN_TalkBack , "TalkBack" , 0 , 0 , 0 , 0 , 15);
        }
      }
      if(_DotTalkMode) { 
          let _ck_childNo = -1;
          for (let i = 0; i <= SceneManager._scene.children.length - 1; i++) {
              if (SceneManager._scene.children[i].constructor.name == "WindowLayer") {
                  _ck_childNo = i;
                  break;
              }
          }
          let _ssX = SceneManager._scene.children[_ck_childNo].children[0].x;
          let _ssY = SceneManager._scene.children[_ck_childNo].children[0].y;
        if(!_selfOff && _SelfWinNo != 0) {
            if(_SetSlfPsX != _ssX || _SetSlfPsY != _ssY) {
                _SetSlfPsX = _ssX; _SetSlfPsY = _ssY;
                this.SetPict( PN_Fuki , SelfPicPath + "self_" + _SelfWinNo , _ssX - 7  , _ssY + 4);
            }
        }
        else
        {
            this.DelPict(PN_Fuki);
        }
      }
      _TalkPsFlg--;
      if(_TalkClose){
        if(_TalkPsFlg <= 0 && !_HTalkFlg && !_DotTalkMode){ 
            this.MovePict( PN_TalkBack , true , true , 15 , 0);
            this.DelPict(PN_Fuki);
        }
        _TalkClose = false;
      }
}
var _TalkClose = false;
var _NT_TTclose = Window_Message.prototype.close;
Window_Message.prototype.close = function() {
    _NT_TTclose.call(this);
    _TalkClose = true;
}
Game_Interpreter.prototype.Map_FukiPsSet = function (_No) {
    if(回想Flg){
        this.N_Plgin("MWP_VALID",[-1 , 1]);
    } else {
        this.N_Plgin("MWP_VALID",[_No , 1]);
    }
}
var TWinPos = new Pos2D(0,0);
Game_Interpreter.prototype._範囲外Start = function () {
    AllLightFlg = true;
    this.PicCngColor(PN_LChara);
    this.PicCngColor(PN_RChara);
}
Game_Interpreter.prototype._範囲外End = function () {
    AllLightFlg = false;
}
