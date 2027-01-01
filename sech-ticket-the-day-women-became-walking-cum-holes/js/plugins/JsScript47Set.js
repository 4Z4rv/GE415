let _H会話フラグ = false;
const SW_Fuck = 3; 
const SW_TktOff = 19; 
const SW_体験版 = 20; 
const SW_DayD1 = 25;
const SW_DayD2 = 26;
const SW_DayD3 = 27;
Game_Interpreter.prototype._日付進行 = function (_SetEnst) {
    let _日付 = $gameVariables.value(VN_Day) + 1;
    $gameVariables.setValue(VN_Day, _日付);
    let _曜日 = _日付 % 3; 
    $gameSwitches.setValue(SW_DayD1, false);
    $gameSwitches.setValue(SW_DayD2, false);
    $gameSwitches.setValue(SW_DayD3, false); 
    switch (_曜日) {
        case 0: $gameSwitches.setValue(SW_DayD1, true); break; 
        case 1: $gameSwitches.setValue(SW_DayD2, true); break; 
        case 2: $gameSwitches.setValue(SW_DayD3, true); break; 
    }
    $gameVariables.setValue(VN_Yobi, _曜日);
}
const EnstCmn = 10;
let EnstStr = "";
let EnstVar = [];
Game_Interpreter.prototype.NNEnstSet = function (_SetEnst) {
    let _ckArr = _SetEnst.split(':');
    EnstStr = _ckArr[0];
    EnstVar = [];
    for (let i = 1; i <= _ckArr.length - 1; i++) {
        EnstVar.push(_ckArr[i]);
    }
    this.SetCmnEvent(EnstCmn);
}
let Txt種類 = "N";
let _演出切り替えFlg = false; 
let _即演出Flg = false; 
Game_Interpreter.prototype.EnstTxtLoad = function () {
    _即演出Flg = false;
    Txt種類 = EnstVar[0];
    switch (Txt種類) {
        case "H":
            PlayEvStr = EnstVar[1] + "_Text" + EnstVar[2];
            break;
        case "N":
            PlayEvStr = EnstVar[1] + "_NText" + EnstVar[2];
            break;
    }
    if (EnstVar.length > 3){
        _即演出Flg = true;
    }
    _演出切り替えFlg = true;
}
Game_Interpreter.prototype.EnstCatalog_解放 = function () {
    _CataCharaNo = Number(EnstVar[0]);  
    _CataSelNo = Number(EnstVar[1]);    
    this.FuckListAdd(_CataCharaNo , _CataSelNo); 
    this.Fuck_情報開示(_CataCharaNo , _CataSelNo);
}
let _Evキャラ番号 = -1;
let _Ev会話番号 = -1;
let NS_TmpEvPCall = Game_Interpreter.prototype.TmpEvPCall;
Game_Interpreter.prototype.TmpEvPCall = function (_EvId, _PageId) {
    _PageId = typeof _PageId !== 'undefined' ? _PageId : 1;
    NS_TmpEvPCall.call(this, _EvId, _PageId);
    let _strArr = _EvId.split("_");
    if (_strArr.length >= 3){
        if (_strArr[0] == "Chara"){
            _Evキャラ番号 = Number(_strArr[1]);
        }
        if (_strArr[2].indexOf("NText") != -1) {
            _Ev会話番号 = Number(_strArr[2].replace("NText",""));
        } else {
            _Ev会話番号 = Number(_strArr[2].replace("Text", ""));
        }
    }
}
Game_Interpreter.prototype.TmpEv_事前ロード = function () {
    console.log("TmpEv_事前ロード");
    for (let i = 0; i <= Loading_HImg_List.length - 1; i++) {
        if(Loading_HImg_List[i][0] == EnstVar[1] && Loading_HImg_List[i][1] == "Text" + EnstVar[2]){
            this.PreLoadArr_WaitPush(Loading_HImg_List[i][2])
        }
    }
}
let NS_command102 = Game_Interpreter.prototype.command102;
Game_Interpreter.prototype.command102 = function () {
    for (let i = 0; i <= this._params[0].length - 1; i++) {
        this._params[0][i] = this._params[0][i].replace("\\ow[0]\\c[15]","");
        this._params[0][i] = "\\ow[0]\\c[15]" + this._params[0][i];
    }
    return NS_command102.call(this);
};
let MapMovePP = Game_Interpreter.prototype.NUpdate;
Game_Interpreter.prototype.NUpdate = function () {
    if (NUpdateFlame == 1) {
        this.SetPlayerImg(_CngPLImg, 0);
        switch(_CngPLImg){
            case "$mobuo":
                this.SetPlayerImg("$mobuo", 0);
                this.SetPlayerMoveSpeed(4);
                break;
            case "$mobuo_IN":
            case "$mobuo_IN2":
                this.SetPlayerMoveSpeed(4);
                break;
        }
    }
    MapMovePP.call(this);
}
let _CngPLImg = "$mobuo";
let NS_reserveTransfer = Game_Player.prototype.reserveTransfer;
Game_Player.prototype.reserveTransfer = function (mapId, x, y, d, fadeType) {
    NS_reserveTransfer.call(this, mapId, x, y, d, fadeType);
    for (let i = 1; i <= $dataMapInfos.length - 1; i++) {
        if ($dataMapInfos[i] == null) continue;
        if ($dataMapInfos[i].id == mapId){
            if ($dataMapInfos[i].name.indexOf("OUT_") != -1){
                _CngPLImg = "$mobuo";
            }
            if ($dataMapInfos[i].name.indexOf("IN_") != -1) {
                _CngPLImg = "$mobuo_IN";
            }
            if ($dataMapInfos[i].name.indexOf("IN2_") != -1) {
                _CngPLImg = "$mobuo_IN2";
            }
        }
    }
};
Game_Interpreter.prototype.NNEndCk = function () {
    if (!$gameSwitches.value(SW_Fuck)) {
        this._index = this._list.length; 
    }
}
class NNPlayAnime { 
    constructor(_CName, _Anime, _lFlg , _AName) {
        this._CAnimeArr = [];
        for (let i = 0; i <= _CharaAnime.length - 1; i++) {
            if (_CName == _CharaAnime[i]._folName && _CharaAnime[i]._AName == _Anime){
                this._CAnimeArr = _CharaAnime[i]._CAnimeArr;
            }
        }
        this._lFlg = _lFlg;     
        this._ANo = 0;          
        this._flame = 0;        
        this._AName = _AName;   
        this._EndFlg = false;   
    }
}
let _VCarArr = [];  
let NN_PAnime;      
Game_Interpreter.prototype.NNPicSet = function (_SetName) {
    if (_SetName.indexOf('[A]') != -1 || _SetName.indexOf('[AL]') != -1){
        let _lpflg = false;
        if (_SetName.indexOf('[A]') != -1) _VCarAArr = _SetName.split('[A]'); 
        if (_SetName.indexOf('[AL]') != -1){
            _VCarAArr = _SetName.split('[AL]');
            _lpflg = true;
        }
        if (NN_PAnime != undefined) {
            if (NN_PAnime._AName == _SetName) {
                return;
            }
        }
        NN_PAnime = new NNPlayAnime("Chara_" + _VCarAArr[0], _VCarAArr[1], _lpflg, _SetName);
        let _PName = NN_PAnime._CAnimeArr[NN_PAnime._ANo][0];
        _VCarArr = _PName.split('_');
        this.H_CView("Chara_" + _VCarArr[0], _VCarArr[1], _VCarArr[2]);
    } else {
        NN_PAnime = undefined;
        _VCarArr = _SetName.split('_');
        this.H_CView("Chara_" + _VCarArr[0], _VCarArr[1], _VCarArr[2]);
    }
}
Game_Interpreter.prototype.NNFukiSet = function (_folNm, _mStr, _mwNo, _FName) {
    _H会話フラグ = true;
    FukiName = _FName;
    SceneManager._scene._messageWindow._nameWindow.close(); 
    for (let i = 0; i <= _CharaFuki.length - 1; i++) {
        if (_CharaFuki[i]._folName == _folNm && _CharaFuki[i]._mName == _mStr){
            switch (_mwNo){
                case 1: 
                    _FImgPos._x = _CharaFuki[i]._jx;
                    _FImgPos._y = _CharaFuki[i]._jy;
                    _FTxtPos._x = 30; _FTxtPos._x = 10; 
                    break;
                case 2: 
                    _FImgPos._x = _CharaFuki[i]._dx;
                    _FImgPos._y = _CharaFuki[i]._dy;
                    _FTxtPos._x = 30; _FTxtPos._x = 150; 
                    break;
                case 3: 
                    _FImgPos._x = _CharaFuki[i]._nx;
                    _FImgPos._y = _CharaFuki[i]._ny;
                    _FTxtPos._x = 30; _FTxtPos._x = 10; 
                    break;
            }
        }
    }
}
Window_Base.prototype.setPopupBasePosition = function () {
    let pos = $gameSystem.getPopupAdjustPosition();
    this.x = this.getPopupBaseX() - this.width / 2 + (pos ? pos[0] : 0);
    this.y = this.getPopupBaseY() - this.height - this.getHeightForPopup() + (pos ? pos[1] : 0);
    if($gameSwitches.value(SW_会話中)){
        let _fzX = 0;
        let _fzY = 0;
        for (let i = 0; i <= FukiMSet.length - 1; i++) {
            if (FukiName == FukiMSet[i][0]){
                _fzX = FukiMSet[i][1];
                _fzY = FukiMSet[i][2];
            }
        }
        if (_HTalkFlg){
            this.x = _FImgPos._x + _fzX;
            this.y = _FImgPos._y + _fzY;
        }
    }
};
const _AnimeSpeed = 0.75; 
let NN_AnimeUpdate = Game_Interpreter.prototype.NUpdateSc;
Game_Interpreter.prototype.NUpdateSc = function () {
    NN_AnimeUpdate.call(this);
    if (NN_PAnime != undefined) {
        if (!NN_PAnime._EndFlg) { 
            if ((NN_PAnime._CAnimeArr[NN_PAnime._ANo][1]) * _AnimeSpeed < NN_PAnime._flame) {
                NN_PAnime._flame = 0;
                NN_PAnime._ANo++;
                if (NN_PAnime._ANo == NN_PAnime._CAnimeArr.length) {
                    if (NN_PAnime._lFlg) {
                        NN_PAnime._ANo = 0; 
                    } else {
                        NN_PAnime._EndFlg = true; 
                        return;
                    }
                }
                let _PName = NN_PAnime._CAnimeArr[NN_PAnime._ANo][0];
                _VCarArr = _PName.split('_');
                this.H_CView("Chara_" + _VCarArr[0], _VCarArr[1], _VCarArr[2]);
                let _SetSe = NN_PAnime._CAnimeArr[NN_PAnime._ANo][2];
                this.PlaySe(_SetSe);
            }
        }
        NN_PAnime._flame++;
    }
}
let GameFirstFlame = true; _MapUI表示 = true;
let _TktGrFlg = false;
let NupuSetting_StartUpdate = Game_Interpreter.prototype.NUpdate;
Game_Interpreter.prototype.NUpdate = function () {
    NupuSetting_StartUpdate.call(this);
    if (GameFirstFlame) {
        D_Text_Cng_font = "Makinas";
        this.SetPicStr(10, "  ", 24, 300, 300, 255);
        D_Text_Cng_font = "";
        GameFirstFlame = false;
    }
    if (!MenuFlgSwich) {
        let _tkCnt = $gameVariables.value(VN_FuckChr);
        if (!$gameSwitches.value(SW_会話中) && _MapUI表示) {
            _TktGrFlg = false;
            this.DrawMapUI(); 
            this.DrawMapTikt(_tkCnt);
        } else {
            this.DelPict(PN_AntnOn);
            this.DelPict(PN_DayTxt);
            for (let i = 0; i <= _tkCnt - 1; i++) {
                this.DelPict(PN_MTkt + i);
            }
        }
    }
}
Game_Interpreter.prototype.DrawMapTikt = function (_TkCnt) {
    for (let i = 0; i <= 5 - 1; i++) {
        this.DelPict(PN_MTkt + i);
    }
    for (let i = 0; i <= _TkCnt - 1; i++) {
        this.SetPictC(PN_MTkt + i, MenuPicPath + "Tikt", 130 - (-130 * i), 950, 255);
        this.AnglePict(PN_MTkt + i, 20);
        if ($gameSwitches._data[SW_TktOff]){
            this.PicCngColor(PN_MTkt + i, [-30, -30, -30, 200]);
        }
    }
}
let _All_TktOkFlg = 0; 
let _SetMapPic = "Map_On";
Game_Interpreter.prototype.DrawMapUI = function () {
    switch ($dataMapInfos[$gameMap._mapId].name){
        case "OUT_街":
        case "OUT_街（夜）":
            $gameSwitches._data[SW_TktOff] = false;
            if ($gameVariables.value(VN_StoryNo) >= 20) { 
                _SetMapPic = "Map_On";
                $gameSwitches._data[SW_TktOff] = false;
                if(_All_TktOkFlg == 1){
                }
                else if(_All_TktOkFlg == -1){
                    _SetMapPic = "Map_Off";
                    _TktGrFlg = true;
                    $gameSwitches._data[SW_TktOff] = _TktGrFlg;
                }
                else
                {
                    if ($gameSwitches._data[SW_体験版]) {
                        if (PL_realX < 5 || PL_realX > 22 || PL_realY > 18 || PL_realY < 9 || $gameSwitches.value(SW_夜間)) {
                            _SetMapPic = "Map_Off";
                            _TktGrFlg = true;
                            $gameSwitches._data[SW_TktOff] = _TktGrFlg;
                        }
                    } else {
                        if($gameSwitches.value(SW_ゴールド会員)){
                            if (PL_realX > 45 || PL_realY > 42) {
                                _SetMapPic = "Map_Off";
                                _TktGrFlg = true;
                                $gameSwitches._data[SW_TktOff] = _TktGrFlg;
                            }
                        }
                        else if($gameSwitches.value(SW_シルバー会員)){
                            if (PL_realX > 31 || PL_realY > 32) {
                                _SetMapPic = "Map_Off";
                                _TktGrFlg = true;
                                $gameSwitches._data[SW_TktOff] = _TktGrFlg;
                            }
                        }
                        else { 
                            if (PL_realX < 5 || PL_realX > 22 || PL_realY > 21 || $gameSwitches.value(SW_夜間)) {
                                _SetMapPic = "Map_Off";
                                _TktGrFlg = true;
                                $gameSwitches._data[SW_TktOff] = _TktGrFlg;
                            }
                        }
                    }
                }
            }
            break;
        case "IN_自宅":
            _SetMapPic = "Map_On";
            break;
        default: 
            break;
    }
    if ($gameVariables.value(VN_StoryNo) >= 20) { 
        this.SetPict(PN_AntnOn, _SetMapPic, 0, 0);
        let _dayStr = this.DayStrGet($gameVariables.value(VN_Day));
        D_Text_Cng_font = "Makinas";    
        this.SetPicStr(PN_DayTxt, _dayStr, 40, 15, 15);
        D_Text_Cng_font = "";    
    }
}
// Game_Player.prototype.performTransfer = function () {
//     NupuMap_performTransfer.call(this); //マップのロード処理
let NaGCUpFlg = false;
let NupuMap_performTransfer = Game_Player.prototype.performTransfer;
Game_Player.prototype.performTransfer = function () {
    NupuMap_performTransfer.call(this); 
    NaGCUpFlg = true; 
    _MMoveFlame = 0;
}
let _MMoveFlame = 0; 
let NupuSetting_NUpdate = Game_Interpreter.prototype.NUpdate;
Game_Interpreter.prototype.NUpdate = function () {
    NupuSetting_NUpdate.call(this);
    _MMoveFlame++;
}
let NupuSetting_Sprite_LightUpdate = Sprite_Light.prototype.update;
Sprite_Light.prototype.update = function () {
    if (_MMoveFlame == 0) return; 
    NupuSetting_Sprite_LightUpdate.call(this);
}
Game_Interpreter.prototype.Del_CharaPic = function () {
    this.DelPict(PN_LChara);
    this.DelPict(PN_RChara);
    this.DelPict(PN_HScene);
}
//$gamePlayer.canMove() //これでイベント中かを判断する事ができる
let DelCharaPict_Update = Game_Interpreter.prototype.NUpdateSc;
Game_Interpreter.prototype.NUpdateSc = function () {
    DelCharaPict_Update.call(this);
    if($gamePlayer.canMove()){ 
        this.DelPic_透明度0(PN_LChara);
        this.DelPic_透明度0(PN_RChara);
        this.DelPic_透明度0(PN_HScene);
        let _CkPicData = this.PicObjGet(PN_Fuki);
        if(_CkPicData != null){
            this.DelPict(PN_Fuki); 
        }
    }
}
Game_Interpreter.prototype.DelPic_透明度0 = function (_PicNo) {
    let _CkPicData = this.PicObjGet(_PicNo);
    if(_CkPicData != null){
        if(_CkPicData._opacity == 0){
            this.DelPict(_PicNo);
            console.log("canmove_Check::DelPict::" + _PicNo);
        }
    }
}
let ESelPath = "pictures/EvSelect/";   
let PN_EvPlay = 149;
let PN_EvBase = 150;
let PN_EvTxt = 250;
let _NNSelectEv = 0; 
let _NNKeyOnFlg = false; 
let _EvCharaNo = 0; 
let _EvTxtNo = 0; 
let _EvCPicArr = []; let _EvTPicArr = [];
let PlayEvStr = ""; 
Game_Interpreter.prototype.Ev_Selecter = function (_TxtFlg) {
    _TxtFlg = typeof _TxtFlg !== 'undefined' ? _TxtFlg : true;
    this.SetPict(PN_EvBase, ESelPath + "CckBase", 0, 0, 255);
    _EvCPicArr = []; _EvTPicArr = [];
    let _SelStr = "";
    let _SetTxt = "";
    let _CkStr = "";
    let _CkCnt = 0;
    let _txtCnt = 0;
    for (let i = PN_EvTxt; i <= 300 - 1; i++) {
        this.DelPict(i);
    }
    let _SSS_Data;
    if (_TxtFlg){
        _SSS_Data = _TxtData;
    } else {
        _SSS_Data = _Txt2Data;
    }
    let _RtnCnt = 27; 
    for (let i = 0; i <= _SSS_Data.length - 1; i++) {
        if (_CkStr != _SSS_Data[i][0]) {
            _CkStr = _SSS_Data[i][0];
            _EvCPicArr.push(PN_EvBase + (_CkCnt * 2) + 1);
            if(_CkCnt >= _RtnCnt){
                this.SetPictC(PN_EvBase + (_CkCnt * 2) + 1, ESelPath + "NoBtn", 35 + (44 * (_CkCnt - _RtnCnt)), 74 + 47, 255);
                this.SetPicStrC(PN_EvBase + (_CkCnt * 2) + 2, _SSS_Data[i][0], 20, 35 + (44 * (_CkCnt - _RtnCnt)), 74 + 47, 255);
            } else {
                this.SetPictC(PN_EvBase + (_CkCnt * 2) + 1, ESelPath + "NoBtn", 35 + (44 * _CkCnt), 74, 255);
                this.SetPicStrC(PN_EvBase + (_CkCnt * 2) + 2, _SSS_Data[i][0], 20, 35 + (44 * _CkCnt), 74, 255);
            }
            if (_CkCnt == _EvCharaNo){
                _SelStr = _CkStr;
                this.PicCngColor(PN_EvBase + (_CkCnt * 2) + 1, [150, 150, 150, 0]);
            }else{
                this.PicCngColor(PN_EvBase + (_CkCnt * 2) + 1);
            }
            _CkCnt += 1;
        }
        if (_CkStr == _SelStr) {
            _EvTPicArr.push(PN_EvTxt + (_txtCnt * 2) + 1);
            this.SetPictC(PN_EvTxt + (_txtCnt * 2) + 1, ESelPath + "NoBtn", 35 + (44 * _txtCnt), 74 + 137, 255);
            this.SetPicStrC(PN_EvTxt + (_txtCnt * 2) + 2, _SSS_Data[i][1].replace("Text", ""), 22, 35 + (44 * _txtCnt), 74 + 137, 255);
            this.PicCngColor(PN_EvTxt + (_EvTxtNo * 2) + 1, [150, 150, 150, 0]);
            if (_EvTxtNo == _txtCnt){
                _SetTxt = _SSS_Data[i][1];
                if (!_TxtFlg) _SetTxt = "N" + _SetTxt;
            }
            _txtCnt++;
        }
    }
    if (Input.isTriggered('up')) {
        _NNSelectEv--;
    }
    if (Input.isTriggered('down')) {
        _NNKeyOnFlg = true;
        _NNSelectEv++;
    }
    if (_NNSelectEv <= 0) _NNSelectEv = 0;
    if (_NNSelectEv > 2) _NNSelectEv = 2;
    if (Input.isTriggered('right')) {
        _NNKeyOnFlg = true;
        if (_NNSelectEv == 0) _EvCharaNo++;
        if (_NNSelectEv == 1) _EvTxtNo++;
    }
    if (Input.isTriggered('left')) {
        if (_NNSelectEv == 0) _EvCharaNo--;
        if (_NNSelectEv == 1) _EvTxtNo--;
    }
    if (_NNKeyOnFlg) {
        this.PicCngColorArr(_EvCPicArr);
        let _OverNo = overPointerCkArr(_EvTPicArr);
        if (_EvCharaNo <= 0) _EvCharaNo = 0;
        if (_EvCharaNo > _EvCPicArr.length - 1) _EvCharaNo = _EvCPicArr.length - 1;
        if (_EvTxtNo <= 0) _EvTxtNo = 0;
        if (_EvTxtNo > _EvTPicArr.length - 1) _EvTxtNo = _EvTPicArr.length - 1;
        this.PicCngColor(_EvCPicArr[_EvCharaNo], [150, 150, 150, 0]);
        this.PicCngColor(_EvTPicArr[_EvTxtNo], [150, 150, 150, 0]);
    }
    let _OverNo = overPointerCkArr(_EvCPicArr); 
    if (_OverNo != -1){
        this.PicCngColorArr(_EvCPicArr);
        this.PicCngColor(_OverNo, [150, 150, 150, 0]);
        if (TouchInput.isTriggered()) {
            _EvTxtNo = 0;
            _EvCharaNo = (_OverNo - PN_EvBase - 1) / 2;
        }
    }
    _OverNo = overPointerCkArr(_EvTPicArr);
    if (_OverNo != -1) {
        this.PicCngColorArr(_EvTPicArr);
        this.PicCngColor(_OverNo, [150, 150, 150, 0]);
        if (TouchInput.isTriggered()) {
            _EvTxtNo = (_OverNo - PN_EvTxt - 1) / 2;
        }
    }
    this.SetPictC(PN_EvPlay, ESelPath + "PlayBtn", 106, 330, 255);
    this.PicCngColor(PN_EvPlay);
    if (_NNKeyOnFlg) {
        if (_NNSelectEv == 2) {
            this.PicCngColor(PN_EvPlay, [150, 150, 150, 0]);
        }
        if (Input.isTriggered('ok')) {
            PlayEvStr = "Chara_" + _SelStr + "_" + _SetTxt;
            _NNSelectEv = 0;
            _NNKeyOnFlg = false;
            return false; 
        }
    }
    if (overPointerCk(PN_EvPlay)) {
        this.PicCngColor(PN_EvPlay, [150, 150, 150, 0]);
        if (TouchInput.isTriggered()) {
            PlayEvStr = "Chara_" + _SelStr + "_" + _SetTxt;
            _NNSelectEv = 0;
            return false; 
        }
    }
    return true; 
}
Game_Interpreter.prototype.Ev_SelPicDel = function () {
    for (let i = PN_EvPlay; i <= 300 - 1; i++) {
        this.DelPict(i);
    }
}
Game_Interpreter.prototype.ADV_BackOn = function (_背景) {
    this.SetPict(PN_AdvHaike, ADV_PicPath + _背景, 0, 0, 0);
    this.SetPict(PN_AdvBack, ADV_PicPath + "PN_AdvBack", 0, 0, 0);
    this.MovePict(PN_AdvHaike, 0, 0, 30);
    this.MovePict(PN_AdvBack, 0, 0, 30);
}
Game_Interpreter.prototype.ADV_BackEnd = function () {
    this.MovePict(PN_AdvHaike, 0, 0, 30, 0);
    this.MovePict(PN_AdvBack, 0, 0, 30, 0);
}
Game_Interpreter.prototype._透明度ループ = function () {
    if(this.character(0)._透明UpFlg == null) this.character(0)._透明UpFlg = false;
    if(this.character(0)._透明UpFlg) {
        this.character(0)._opacity += 3;
        if(this.character(0)._opacity >= 155) this.character(0)._opacity += 6;
        if(this.character(0)._opacity >= 255){
            this.character(0)._opacity = 255;
            this.character(0)._透明UpFlg = false;
        }
    } else {
        this.character(0)._opacity -= 3;
        if(this.character(0)._opacity >= 155) this.character(0)._opacity -= 6;
        if(this.character(0)._opacity <= 0){
            this.character(0)._opacity = 0;
            this.character(0)._透明UpFlg = true;
        }
    }
}
const _ブロンズ人数 = 8;
const _シルバー人数 = 10;
const _ゴールド人数 = 15;
Game_Interpreter.prototype._会員Check = function () {
    if(_体験版Flg && $gameSystem._FuckList.length >= 6){
        if($gameVariables.value(VN_シルバー進行度No) == 0) {
            $gameVariables.setValue(VN_シルバー進行度No ,1);
            $gameSwitches.setValue(SW_シルバー会員 , true);
        }
    } else {
        if($gameSystem._FuckList.length >= _ブロンズ人数){
            if($gameVariables.value(VN_シルバー進行度No) == 0) {
                $gameVariables.setValue(VN_シルバー進行度No ,1);
                $gameSwitches.setValue(SW_シルバー会員 , true);
            }
        }
        if($gameSystem._FuckList.length >= (_シルバー人数 + _ブロンズ人数)){
            if($gameVariables.value(VN_ゴールド進行度No) == 0){
                $gameVariables.setValue(VN_ゴールド進行度No ,1);
                $gameSwitches.setValue(SW_ゴールド会員 , true);
            }
        }
        if($gameSystem._FuckList.length >= (_ゴールド人数 + _シルバー人数 + _ブロンズ人数)){
            if($gameVariables.value(VN_エンディング進行度No) == 0) {
                $gameVariables.setValue(VN_エンディング進行度No ,1);
                $gameSwitches.setValue(SW_Ending , true);
            }
        }
    }
}
const _モブ女数 = 21;
let Nupu_MobCharaSet = Game_Player.prototype.performTransfer;
Game_Player.prototype.performTransfer = function () {
    Nupu_MobCharaSet.call(this);
    $gameMap._events.forEach(function (_event) {
        try {
            let _ckEv = _event.event();
            if(_ckEv.name == "モブ女" && _event._characterName != ""){
                let _CkRnd = Math.random();
                let _Counter = Math.floor(_モブ女数 * _CkRnd);
                let _CkStr = MetaChecker(_ckEv , "MobSel" , "");
                if(_CkStr != ""){
                    let _MovSelArr = _CkStr.split(',');
                    if(_MovSelArr.length > 0) {
                        while(_MovSelArr.indexOf(String(_Counter + 1)) == -1){
                            _CkRnd = Math.random();
                            _Counter = Math.floor(_モブ女数 * _CkRnd);
                        }
                    }
                }
                if(_Counter <= 5) {
                    _event._characterName = "MobWoManG";
                    if(_Counter == 5) _Counter = 6; 
                    _event._characterIndex = _Counter;
                } else if(_Counter <= 13) {
                    _Counter -= 6;
                    _event._characterName = "MobWoMan2G";
                    _event._characterIndex = _Counter;
                } else {
                    _Counter -= (6 + 8);
                    _event._characterName = "MobWoManRoG";
                    _event._characterIndex = _Counter;
                }
                console.log(_event._eventId + ":" + _event._characterName + ":" + _event._characterIndex);
            }
        } catch (e) {
            console.log("Err:NupuBEv_EvVarCIndexCng");
        }
    })
}
Game_Character.prototype.モブ女ImgCng = function () {
    try {
        let _ckEv = this.event();
        if(_ckEv.name == "モブ女" && this._characterName != ""){
            let _CkRnd = Math.random();
            let _Counter = Math.floor(_モブ女数 * _CkRnd);
            let _CkStr = MetaChecker(_ckEv , "MobSel" , "");
            if(_CkStr != ""){
                let _MovSelArr = _CkStr.split(',');
                if(_MovSelArr.length > 0) {
                    while(_MovSelArr.indexOf(String(_Counter + 1)) == -1){
                        _CkRnd = Math.random();
                        _Counter = Math.floor(_モブ女数 * _CkRnd);
                    }
                }
            }
            if(_Counter <= 5) {
                this._characterName = "MobWoManG";
                if(_Counter == 5) _Counter = 6; 
                this._characterIndex = _Counter;
            } else if(_Counter <= 13) {
                _Counter -= 6;
                this._characterName = "MobWoMan2G";
                this._characterIndex = _Counter;
            } else {
                _Counter -= (6 + 8);
                this._characterName = "MobWoManRoG";
                this._characterIndex = _Counter;
            }
        }
    } catch (e) {
        console.log("Err:NupuBEv_EvVarCIndexCng");
    }
}
let _MobSetSelf = [];
let _MobFuckNo = -1;
Game_Interpreter.prototype._MobWoManCmn = function () {
    _MobFuckNo = -1;
    _MobSetSelf = [$gameMap._mapId , this.character(0)._eventId, "A"];
    let _CmnNo = 0;
    if(this.character(0)._characterName == "MobWoManG"){
        _CmnNo = 131 + this.character(0)._characterIndex;
        if(this.character(0)._characterIndex == 6) _CmnNo--;
        this.SetCmnEvent(_CmnNo);
    } else if(this.character(0)._characterName == "MobWoManRoG"){
        _CmnNo= 145 + this.character(0)._characterIndex;
        this.SetCmnEvent(_CmnNo);
    } else{
        _CmnNo = 137 + this.character(0)._characterIndex;
        this.SetCmnEvent(_CmnNo);
    }
    _MobFuckNo = _CmnNo - 131;
}
let _ザーメンChara = null;
Game_Interpreter.prototype.ザーメン位置設定 = function (_XPs , _YPs) {
    let _RndNo = Math.floor( Math.random() * 3) + 1;
    let _SetEvName = "ザーメン_" + _RndNo;
    if($dataMapInfos[$gameMap._mapId].name.indexOf("IN") != -1){
        _SetEvName += "_IN";
    }
    this.CopyTmpEvSet(_SetEvName , _XPs , _YPs);
}
Game_Interpreter.prototype.ザーメンその場設定 = function (_MobFlg) {
    _MobFlg = typeof _MobFlg !== 'undefined' ? _MobFlg : false;
    this.ザーメン配置セーブ();
    this.ザーメンEvSet(_MobFlg);
}
Game_Interpreter.prototype.ザーメン配置セーブ = function () {
    _ザーメンChara = this.character(0);
}
Game_Interpreter.prototype.ザーメンEvSet = function (_MobFlg) {
    let _RndNo = Math.floor( Math.random() * 3) + 1;
    let _SetEvName = "ザーメン_" + _RndNo;
    if($dataMapInfos[$gameMap._mapId].name.indexOf("IN") != -1){
        _SetEvName += "_IN";
    }
    if(!回想Flg){
        this.CopyTmpEvSet(_SetEvName , _ザーメンChara._x , _ザーメンChara._y);
        if(_MobFlg){
            if(_MobFuckNo != -1) {
                if($gameSystem.MobFuckList.indexOf(_MobFuckNo) == -1) {
                    $gameSystem.MobFuckList.push(_MobFuckNo);
                }
            }
        }
    }
    _MobFuckNo = -1;
}
Game_Interpreter.prototype.MobFuck確認 = function (_CkMobFuckNo) {
    if($gameSystem.MobFuckList.indexOf(_CkMobFuckNo) != -1){
        return true; 
    }
    return false; 
}
Game_Interpreter.prototype.黒フェード表示 = function (_Pixel) {
    this.SetPictFIn(PN_UnderBlack , "PN_UnderBlack" , 0 , 810 , 0 , 0 , 10 , 255 , 100 , -100 * (150 / _Pixel))
}
Game_Interpreter.prototype.黒フェード終了 = function () {
    this.MovePict(PN_UnderBlack , true, true , 10 , 0);
}
let _Ending_Img高さ = 0;
let _Ending_ImgTime = 900; 
let _Ending_Start_flame = 120; 
let _Ending_flame = 0;
let _Ending_Zuref = 0; let _EndStartFlg = false;
let _Ending_BgmOffFlg = false;
const CN_BGMOFF = 50;
Game_Interpreter.prototype.N_Ending_Draw = function () {
    EasingStr = "";
    _Ending_flame = 0;
    this.SetSpriteFIn( PN_Staff , "PN_Staff" , 0 , 0, 0 , 0 , _Ending_Start_flame);
    _EndStartFlg = true;
    _Ending_BgmOffFlg = false;
}
Game_Interpreter.prototype.N_Ending_Update = function () {
    if(GetSpriteData(PN_Staff).alpha == 1 && _EndStartFlg){
        _Ending_Img高さ = GetSpriteData(PN_Staff).height;
        this.MoveSprite(PN_Staff , 0 , -_Ending_Img高さ + 810 , _Ending_ImgTime);
        _EndStartFlg = false;
    }
    if(GetSpriteData(PN_Staff)._y == -_Ending_Img高さ + 810) {
        if(!_Ending_BgmOffFlg){
            _Ending_BgmOffFlg = true;
            this.SetCmnEvent(CN_BGMOFF); 
        }
        if(TouchInput.isTriggered() || Input.isTriggered('ok')) {
            this.MoveSprite(PN_Staff , true , true , 60 , 0);
            this.SetSpriteFIn(PN_Staff + 1 , "Black" , 0 , 0 , 0 , 0 , 60);
            if(NN_PAnime != undefined){
                H_CView_Skip = true;
                NN_PAnime._EndFlg = true;
            }
            return false;
        }
        return true;
    }
    _Ending_flame++;
    return true; 
}
let _BefHideMsgWin = null;
let _MsgHide_Update = Game_Interpreter.prototype.NUpdateSc;
Game_Interpreter.prototype.NUpdateSc = function () {
    _MsgHide_Update.call(this);
    if(_BefHideMsgWin != SceneManager._scene._messageWindow._hideByMessageWindowHidden){
        if(SceneManager._scene._messageWindow._hideByMessageWindowHidden){
            this.MovePict(PN_Fuki , true, true, 1, 0);
        } else {
            this.MovePict(PN_Fuki , true, true, 1, 255);
        }
    }
    if(SceneManager._scene._messageWindow._hideByMessageWindowHidden != undefined) {
        _BefHideMsgWin = SceneManager._scene._messageWindow._hideByMessageWindowHidden;
    }
}
class SelfKeep {
    constructor(_MapId , _EvId , _SelfStr){
        this._MapId = _MapId;
        this._EvId = _EvId;
        this._SelfStr = _SelfStr;
    }
}
let _Self_Keep_Save = Game_System.prototype.initialize;
Game_System.prototype.initialize = function () { 
    _Self_Keep_Save.call(this);
    this._SelfKeepArr = []; 
};
Game_Interpreter.prototype.SelfKeepArr_Add = function (_SelfKeep) {
    let _AddFlg = true;
    for (let i = 0; i <= $gameSystem._SelfKeepArr.length - 1; i++) {
        if($gameSystem._SelfKeepArr[i]._MapId == _SelfKeep._MapId &&
            $gameSystem._SelfKeepArr[i]._EvId == _SelfKeep._EvId &&
            $gameSystem._SelfKeepArr[i]._SelfStr == _SelfKeep._SelfStr){
            _AddFlg = false;
        }
    }
    if(_AddFlg){
        $gameSystem._SelfKeepArr.push(_SelfKeep);
    }
}
Game_Interpreter.prototype.SelfKeepSet = function (_SelfStr) {
    let _MapId = $gameMap._mapId;
    let _EvNo = this.character(0)._eventId;
    let _SetSelfKeep = new SelfKeep(_MapId , _EvNo , _SelfStr);
    this.SelfKeepArr_Add(_SetSelfKeep);
}
Game_Interpreter.prototype.SelfKeep_AllReSet = function () {
    for (let i = 0; i <= $gameSystem._SelfKeepArr.length - 1; i++) {
        let _MapId = $gameSystem._SelfKeepArr[i]._MapId;
        let _EvNo = $gameSystem._SelfKeepArr[i]._EvId;
        let _SelfStr = $gameSystem._SelfKeepArr[i]._SelfStr;
        key = [_MapId, _EvNo, _SelfStr];
        $gameSelfSwitches.setValue(key, false); 
    }
}
Game_Interpreter.prototype.Dbg_全キャラカタログIN = function () {
    for (let i = 0; i <= 25 - 1; i++) {
        $gameSystem.MobFuckList.push(i);
    }
    for (let i = 0; i <= RirekiArr.length - 1; i++) {
        if(RirekiArr[i][1] != 0) {
            this.FuckListAdd(RirekiArr[i][1],1);
            this.FuckListAdd(RirekiArr[i][1],2);
            this.FuckListAdd(RirekiArr[i][1],3);
            this.FuckListAdd(RirekiArr[i][1],4);
            this.FuckListAdd(RirekiArr[i][1],5);
            this.FuckListAdd(RirekiArr[i][1],6);
        }
    }
}
let NS_DbgUpdate = Game_Interpreter.prototype.NUpdateSc;
Game_Interpreter.prototype.NUpdateSc = function () {
    NS_DbgUpdate.call(this);
    if (DbgFlg) {
        let _dbgNo = -1;
        if (Input.isTriggered('dbg_0')) _dbgNo = 0;
        if (Input.isTriggered('dbg_1')) _dbgNo = 1;
        if (Input.isTriggered('dbg_2')) _dbgNo = 2;
        if (Input.isTriggered('dbg_3')) _dbgNo = 3;
        if (Input.isTriggered('dbg_4')) _dbgNo = 4;
        if (Input.isTriggered('dbg_5')) _dbgNo = 5;
        if (Input.isTriggered('dbg_6')) _dbgNo = 6;
        if (Input.isTriggered('dbg_7')) _dbgNo = 7;
        if (Input.isTriggered('dbg_8')) _dbgNo = 8;
        if (Input.isTriggered('dbg_9')) _dbgNo = 9;
        if (_dbgNo != -1) this.Dbg_KeyDown(_dbgNo);
    }
}
let Dbg_HelpTxt = [
    "0キー：◆デバッグコマンド一覧　を閉じる",
    "1キー：平日Aへ",
    "2キー：平日Bへ",
    "3キー：休日へ",
    "4キー：どこでもやれるモード移行",
    "5キー：どこでもやれないモードへ移動",
    "6キー：チケット枚数を0枚に：シルバー条件ON",
    "7キー：テストコモン499発動",
    "8キー：タイトルexe版のマップへ移動",
    "9キー：夜マップへ移動"
];
const _DbgPicNo = PVS_MaxPicNo - 15; 
let _DbgDrawFlg = false;
Game_Interpreter.prototype.Dbg_helpDraw = function () {
    this.SetPict(_DbgPicNo, "system/DbgHelp", NErrPos._x, NErrPos._y);
    D_Text_Cng_font = ""; 
    let fseSet = "\\ow[0]"
    for (let i = 0; i <= Dbg_HelpTxt.length - 1; i++) {
        this.SetPicStr(_DbgPicNo + 1 + i, fseSet + Dbg_HelpTxt[i], 16, NErrPos._x + 34, NErrPos._y + 39 + (20 * i));
        if (i == 10) {
            break;
        }
    }
    D_Text_Cng_font = ""; 
    _DbgDrawFlg = true;
}
Game_Interpreter.prototype.Dbg_KeyDown = function (_DbgNo) {
    if(_DbgDrawFlg){
        this.DelPictSpan(_DbgPicNo , PVS_MaxPicNo);
    }
    switch (_DbgNo) {
        case 1: 
            $gameVariables.setValue(VN_StoryNo ,23);
            $gameVariables.setValue(23 ,3); 
            $gameSwitches.setValue(24 , false); 
            $gameSwitches.setValue(25 , true); 
            $gameSwitches.setValue(26 , false); 
            $gameSwitches.setValue(27 , false); 
            this.DrawMapUI();
            break;
        case 2: 
            $gameVariables.setValue(VN_StoryNo ,23);
            $gameVariables.setValue(23 ,3); 
            $gameSwitches.setValue(24 , false); 
            $gameSwitches.setValue(25 , false); 
            $gameSwitches.setValue(26 , true); 
            $gameSwitches.setValue(27 , false); 
            this.DrawMapUI();
            break;
        case 3: 
            $gameVariables.setValue(VN_StoryNo ,23);
            $gameVariables.setValue(23 ,3);     
            $gameSwitches.setValue(24 , false); 
            $gameSwitches.setValue(25 , false); 
            $gameSwitches.setValue(26 , false); 
            $gameSwitches.setValue(27 , true);  
            this.DrawMapUI();
            break;
        case 4: 
            _All_TktOkFlg = 1; 
            break;
        case 5: 
            _All_TktOkFlg = -1; 
            break;
        case 6: 
            $gameVariables.setValue(23 ,0);     
            this.DrawMapTikt(0);    
            this.SetCmnEventSc(498);
            break;
        case 7: 
            $gameSwitches.setValue(279 , true)
            this.SetCmnEventSc(499);
            break;
        case 8: 
            $gamePlayer.reserveTransfer(3, this.character(-1).x, this.character(-1).y, 0, 0);
            break;
        case 9: 
            $gamePlayer.reserveTransfer(15, this.character(-1).x, this.character(-1).y, 0, 0);
            break;
        case 0: 
            if(!_DbgDrawFlg){
                this.Dbg_helpDraw();
            } else {
                _DbgDrawFlg = false;
            }
            break;
    }
    console.log(Dbg_HelpTxt[_DbgNo]);
    if(_DbgNo != 0) _DbgDrawFlg = false;
}
Game_Interpreter.prototype.NiseTitle_View = function () {
    this.SetPictFIn( 290 , "NetaTitle" , 0 , 0 , 0 , 0 , 30);
    this.SetPicStrC( 291 , "ヤレるチケット" , 60 , 712 , 260 , 0);
    this.MovePict( 291 , true , true , 30);
    nise_flame = 0;
}
let nise_flame = 0;
Game_Interpreter.prototype.NiseTitle_Update = function () {
    nise_flame++;
    if(nise_flame > 30){
        if(nise_flame == 31){
            this.SetPictC( 292 , "NetaTitle_Win" , 714 , 548 , 255 , 100 , 0);
            this.MovePict( 292 , true , true , 5);
            this.SetPicStr( 293 , "はじめから" , 24 , 643 , 494);
            this.SetPicStr( 294 , "続きから" , 24 , 643 , 494 + 42);
            this.SetPicStr( 295 , "オプション" , 24 , 643 , 494 + 84);
        }
        if(TouchInput.isTriggered() || Input.isTriggered('ok')) {
            this.NiseTitle_Close();
            return false;
        }
    }
    return true; 
}
Game_Interpreter.prototype.NiseTitle_Close = function () {
    this.DelPictSpan(290 , 299);
}
