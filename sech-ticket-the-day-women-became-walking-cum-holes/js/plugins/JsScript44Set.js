var MenuFlame = 0;  
var ViewMenuNo = 0; 
var SelMenuNo = 0;  
Game_Interpreter.prototype.NupuLoadPicDel = function () {
    this.MenuPicDel(); 
};
var _msMaxC = 3; 
var _msBtnArr = [1,2,3,4];
var _DrawCardRank = 0; 
Game_Interpreter.prototype.NupuMenuStart = function () {
    if(LngMode == "en") RirekiArr = RirekiArr_EN;
    if(LngMode == "cn") RirekiArr = RirekiArr_CN;
    TitleVFlg = false;
    var args = new Array("on");
    this.pluginCommand("waitBlur", args);
    MenuFlame = 0;      
    ViewMenuNo = 1;     
    SelMenuNo = 1;      
    Menu_EditLayer = 1; 
    _DrawCardRank = 0;
    _msBtnArr = [1,2,3,4];
    _msMaxC = 3;
    if ($gameVariables.value(VN_StoryNo) <= 21){
        _msMaxC = 2;
        _msBtnArr = [1,2,4];
    }
    this.PlaySe("_Menu_Open" , 60);
}
Game_Interpreter.prototype.NupuMenuEnd = function () {
    MenuFlame = 0;
    Menu_EditLayer = 1;
    this.MenuPicDel();
    var args = new Array("off");
    this.pluginCommand("waitBlur", args);
    this.PlaySe("_Menu_Open" , 60);
}
Game_Interpreter.prototype.MenuPicDel = function () {
    for (var i = PN_MBase; i <= 200; i++) {
        this.DelPict(i);
    }
}
Game_Interpreter.prototype.MenuPicDelL2 = function () {
    for (var i = PN_MBase_2; i <= 200; i++) {
        this.DelPict(i);
    }
    if (TitleVFlg) { 
        this.DelPict(PN_MBase);
    }
}
var _mbPos = new Pos2D(78,240); 
var _tkCnt = 0; 
const _MenuYSa = 75;
Game_Interpreter.prototype.NupuMenuUpdate = function () {
    if(回想Flg) return;
    if (MenuFlame == 0) { 
        this.SetPict(PN_MBase, MenuPicPath + "M_Base", -30, 0, 0);
        this.MovePict(PN_MBase, 0, 0, 10, 255);
        this.SetPict(PN_MBbar + 0, MenuPicPath + "M_Bbar", 0, -75, 255);
        this.MovePict(PN_MBbar + 0, 0, 0, 10, 255);
        this.SetPict(PN_MBbar + 1, MenuPicPath + "M_Bbar", 0, Graphics.height, 255);
        this.MovePict(PN_MBbar + 1, 0, Graphics.height - 75, 10, 255);
        this.SetPict(PN_MSelect, MenuPicPath + "M_Select", _mbPos._x - 50, _mbPos._y + 13, 0);
        this.MovePict(PN_MSelect, _mbPos._x - 20, _mbPos._y + 13, 10, 255);
        for (var i = 0; i <= _msBtnArr.length - 1; i++) {
            this.SetPict(PN_MBtn + i, MenuPicPath + "M_Btn" + _msBtnArr[i], _mbPos._x - 30, _mbPos._y + (_MenuYSa * i), 0);
            this.MovePict(PN_MBtn + i, _mbPos._x, _mbPos._y + (_MenuYSa * i), 10, 255);
        }
        var _DrawCardRank = 0;
        if ($gameVariables.value(VN_StoryNo) > 21) {
            _DrawCardRank = 1;
            if($gameVariables.value(VN_シルバー進行度No) > 1) _DrawCardRank = 2;
            if($gameVariables.value(VN_ゴールド進行度No) > 1) _DrawCardRank = 3;
            this.NM_PointView(_DrawCardRank); 
            NowDrawNo = _DrawCardRank;
        }
        _tkCnt = $gameVariables.value(VN_FuckChr);
        for (var i = 0; i <= _tkCnt - 1; i++) {
            this.SetPictC(PN_MTkt + i , MenuPicPath + "Tikt" , 130 - (-130 * i) , 1200, 255);
            this.AnglePict(PN_MTkt + i, 20);
        }
        var _dayStr = this.DayStrGet($gameVariables.value(VN_Day));
        D_Text_Cng_font = "Makinas";    
        this.SetPicStr(PN_DayTxt, _dayStr, 40, 15, 15, 0);
        this.MovePict(PN_DayTxt, true, true, 10);
        var _maisu = $gameVariables.value(VN_FuckChr);
        if ($gameVariables.value(VN_StoryNo) >= 22) {
            let text1Str = "やりチケ";
            let text2Str = "残：" + _maisu + "枚";
            if (LngMode == "jp") {
                this.SetPicStr(PN_YrTxt + 0, text1Str, 25, 520, 743, 0);
                this.SetPicStr(PN_YrTxt + 1, text2Str, 25, 520, 773, 0);
            }
        }
        this.MovePict(PN_YrTxt + 0, true, true, 10);
        this.MovePict(PN_YrTxt + 1, true, true, 10);
        this.DrawMapUI(); 
        D_Text_Cng_font = "";    
    }
    if (MenuFlame % 3 == 1 && _tkCnt > 0) {
        var i = _tkCnt - 1;
        this.MovePict(PN_MTkt + i, 130 - (-130 * i), 800, 10);
        _tkCnt--;
    }
    MeneExitOkFlg = true;
    if (MenuFlame > 10){
        this.NMUpdate(); 
    }
    MenuFlame++;
}
const _PcPos = new Pos2D(471, 120);
Game_Interpreter.prototype.NM_PointView = function (_DrawCardRank) {
    _NowRank = 1;
    if($gameVariables.value(VN_シルバー進行度No) > 1) _NowRank = 2;
    if($gameVariables.value(VN_ゴールド進行度No) > 1) _NowRank = 3;
    this.DelPictSpan(PN_mPoint , PN_RightCardBtn); 
    ViewPicReset();
    if(_体験版Flg) _DrawCardRank = 1;
    switch(_DrawCardRank){
        case 1: 
            if(_体験版Flg){
                this.SetPict(PN_mPoint, MenuPicPath + "Point/PN_mPoint_0", _PcPos._x, _PcPos._y, 0);
            } else {
                this.SetPict(PN_mPoint, MenuPicPath + "Point/PN_mPoint", _PcPos._x, _PcPos._y, 0);
            }
            for (var i = 0; i <= $gameSystem._FuckList.length - 1; i++) {
                if(i == _ブロンズ人数) break; 
                if(_体験版Flg && i == 6) break; 
                var _cNo = $gameSystem._FuckList[i];
                var _ix = Math.floor(i / 2);
                if (i % 2 == 0) {
                    this.SetPict(PN_mPChara + i, MenuPicPath + "Point/PN_mPChara_" + _cNo,
                        _PcPos._x + 33 + (_ix * 199), _PcPos._y + 164, 0 , 80 , 80);
                } else {
                    this.SetPict(PN_mPChara + i, MenuPicPath + "Point/PN_mPChara_" + _cNo,
                        _PcPos._x + 33 + 95 + (_ix * 199), _PcPos._y + 164 + 126, 0 , 80 , 80);
                }
            }
            for (var i = 0; i <= ViewPicArr.length - 1; i++) {
                this.MovePict(ViewPicArr[i], true, true, 10, 255, true, true);
            }
            if(_NowRank > 1){
                this.SetPict(PN_CardSelTxt, MenuPicPath + "PN_CardSelTxt", 0 , 0, 0);
                this.SetPict(PN_RightCardBtn, MenuPicPath + "PN_RightCardBtn", 1097 , 29, 0);
            }
            break;
        case 2: 
            this.SetPict(PN_mPoint, MenuPicPath + "Point/PN_mPoint_2", _PcPos._x, _PcPos._y, 0);
            var _i = 0;
            for (var i = _ブロンズ人数; i <= $gameSystem._FuckList.length - 1; i++) {
                if(_i == _シルバー人数) break; 
                var _cNo = $gameSystem._FuckList[_i + _ブロンズ人数];
                var _iy = 0; var _ix = 0;
                var _pszX = 0;
                if (_i < 4){
                    _pszX = 45;
                    _ix = _i;
                    _iy = 0;
                } 
                if (_i < 7 && _i >= 4){
                    _pszX = 136;
                    _ix = 6 - _i;
                    _iy = 1;
                } 
                if (_i >= 7){
                    _pszX = 227;
                    _ix = _i - 7;
                    _iy = 2;
                }
                this.SetPict(PN_mPChara + _i, MenuPicPath + "Point/PN_mPChara_" + _cNo,
                    _PcPos._x + _pszX + (_ix * 182), _PcPos._y + 126 + (108 * _iy), 0 , 75 , 75);
                _i++;
            }
            this.SetPict(PN_CardSelTxt, MenuPicPath + "PN_CardSelTxt", 0 , 0, 0);
            this.SetPict(PN_LeftCardBtn, MenuPicPath + "PN_LeftCardBtn", 627 , 29, 0);
            if( _NowRank == 3){
                this.SetPict(PN_RightCardBtn, MenuPicPath + "PN_RightCardBtn", 1097 , 29, 0);
            }
            break;
        case 3: 
            this.SetPict(PN_mPoint, MenuPicPath + "Point/PN_mPoint_3", _PcPos._x, _PcPos._y, 0);
            var _i = 0;
            for (var i = _ブロンズ人数 + _シルバー人数; i <= $gameSystem._FuckList.length - 1; i++) {
                if(_i == _ゴールド人数) break; 
                var _cNo = $gameSystem._FuckList[_i + _ブロンズ人数 + _シルバー人数];
                var _iy = Math.floor(_i / 5);
                var _ix = _i % 5;
                var _pszX = 0;
                var _pszY = 0;
                if(_iy == 0){
                    _pszX = 31; _pszY = 104;
                }
                if(_iy == 1){
                    _pszX = 75; _pszY = 226;
                    _ix = 4 - _ix;
                } 
                if(_iy == 2){
                    _pszX = 31; _pszY = 346;
                }
                this.SetPict(PN_mPChara + _i, MenuPicPath + "Point/PN_mPChara_" + _cNo,
                    _PcPos._x + _pszX + (_ix * 160), _PcPos._y + _pszY, 0 , 75 , 75);
                _i++;
            }
            this.SetPict(PN_CardSelTxt, MenuPicPath + "PN_CardSelTxt", 0 , 0, 0);
            this.SetPict(PN_LeftCardBtn, MenuPicPath + "PN_LeftCardBtn", 627 , 29, 0);
            break;
        default:
            break;
    }
    for (var i = 0; i <= ViewPicArr.length - 1; i++) {
        this.MovePict(ViewPicArr[i], true, true, 10, 255, true, true);
    }
    if($gameVariables.value(VN_エンディング進行度No) > 1){
        EasingStr = "easeOutQuad";
        this.SetPict(PN_KakusiP, MenuPicPath + "PN_KakusiP", 382 , 0);
        this.MovePict(PN_KakusiP , 0 , 0 , 15);
        EasingStr = "";
    }
}
Game_Interpreter.prototype.NMUpdate = function () {
    switch (Menu_EditLayer) {
        case 1:
            this.Layer1_Update(); 
            break;
        case 2:
            this.Layer2_Update(); 
            break
        case 3:
            break
    }
}
var NowDrawNo = 0;
var _Wait_MenuL1 = 0;
Game_Interpreter.prototype.Layer1_Update = function () {
    if(_Wait_MenuL1 > 0){
        _Wait_MenuL1--;
        return;
    }
    var _cflg = false;
    if (Input.isTriggered('up')) {
        _cflg = true;
        SelMenuNo--;
        this.PlaySe("_Select");
    }
    if (Input.isTriggered('down')) {
        _cflg = true;
        SelMenuNo++;
        this.PlaySe("_Select");
    }
    if (SelMenuNo == 0 ) SelMenuNo = _msBtnArr.length;
    if (SelMenuNo > _msBtnArr.length ) SelMenuNo = 1;
    var _CRankCngArr = [PN_RightCardBtn , PN_LeftCardBtn];
    var _RCNo = overPointerCkArr(_CRankCngArr);
    this.PicCngColorArr(_CRankCngArr);
    var _LUpFlg = false;
    var _RUpFlg = false;
    if(_RCNo != -1){
        this.PicCngColor( _RCNo , [150,150,150,0] );
        if(TouchInput.isTriggered()){
            if(_RCNo == PN_LeftCardBtn) _LUpFlg = true;
            if(_RCNo == PN_RightCardBtn) _RUpFlg = true;
        }
    }
    if ($gameVariables.value(VN_StoryNo) > 21) {
        if (Input.isTriggered('left') || _LUpFlg) {
            NowDrawNo--;
            if(NowDrawNo < 1){
                NowDrawNo = 1;
            } else {
                this.NM_PointView(NowDrawNo); 
                this.PlaySe("_Menu_Open" , 60);
            }
        }
        if (Input.isTriggered('right') || _RUpFlg) {
            NowDrawNo++;
            var _MaxRnkVar = 1;
            if($gameVariables.value(VN_シルバー進行度No) > 1) _MaxRnkVar = 2;
            if($gameVariables.value(VN_ゴールド進行度No) > 1) _MaxRnkVar = 3;
            if(NowDrawNo > _MaxRnkVar){
                NowDrawNo = _MaxRnkVar;
            } else {
                this.NM_PointView(NowDrawNo); 
                this.PlaySe("_Menu_Open" , 60);
            }
        }
    }
    var _ckPicArr = [];
    for (var i = 0; i <= _msBtnArr.length - 1; i++) {
        _ckPicArr.push(PN_MBtn + i);
    }
    var _ckNo = overPointerCkArr(_ckPicArr);
    if (_ckNo != -1){
        if (SelMenuNo != _ckNo - PN_MBtn + 1) {
            SelMenuNo = _ckNo - PN_MBtn + 1;
            _cflg = true;
        }
    }
    if (_cflg) {
        this.MovePict(PN_MSelect, _mbPos._x - 20, _mbPos._y + 13 + (_MenuYSa * (SelMenuNo - 1)), 5, 255);
    }
    if (Input.isTriggered('ok') || ((_ckNo != -1) && TouchInput.isPressed())) { 
        this.PlaySe("_Select");
        this.SetPictFIn(PN_MBase_2, MenuPicPath + "M_TBack", 0, 0, 0, 0, 10);
        switch (_msBtnArr[SelMenuNo - 1]) {
            case 1:
                _SaveBefSelNo = -1;
                _sHSelNo = 0;
                this.MSaveView(true);
                Menu_EditLayer = 2;
                break;
            case 2:
                this.MOptiView(true);
                Menu_EditLayer = 2;
                break;
            case 3:
                this.SetPictC( PN_mSelCrl , MenuPicPath + "Kata/PN_mSelCrl" , 200 , 448 , 0);
                this.MKataView(true);
                this.MKataSelMove(565 + (_KSelectX * 180) , 143 + 90 + (_KSelectY * 120));
                Menu_EditLayer = 2;
                break;
            case 4:
                this.MTitleView();
                Menu_EditLayer = 2;
                break;
        }
    }
}
var _MenuCkCancel = 0; 
var _Wait_MenuL2 = 0;
var _MenuL2CancelCancel = false;
Game_Interpreter.prototype.Layer2_Update = function () {
    if(_Wait_MenuL2 > 0){
        _Wait_MenuL2--;
        return;
    }
    switch (_msBtnArr[SelMenuNo - 1]) {
        case 1: 
            this.MSaveUpdate();
            break;
        case 2:
            this.MOptiUpdate();
            break;
        case 3:
            this.MKataUpdate();
            break;
        case 4:
            this.MTitle_Update();
            break;
    }
    if (Input.isTriggered('menu') || TouchInput.isCancelled()) {
        _Wait_MenuL1 = 5;
        if(_MenuCkCancel > 0) return;
        this.MenuPicDelL2(); 
    }
}
var _svSelNo = 0; 
var _sHSelNo = 0; //選択光の位置(0~2)
var _saveflame = 0; 
const bmsPos = new Pos2D(592, 125); 
var msPos = new Pos2D(592,125); 
const msSaY = 194; 
const _sBasePCnt = 10; 
var TitleVFlg = false;   
var SaveVar = [];       
const SaveCount = 20;   
Game_Interpreter.prototype.SaveVarGet = function () {
    var _SetSaveStr = $gameVariables.value(VN_SaveStr);
    SaveVar = [];
    if (_SetSaveStr != 0) { 
        SaveVar = _SetSaveStr.split(',');
    }
    if (SaveVar.length == 0) { 
        for (var i = 0; i <= SaveCount - 1; i++) { 
            SaveVar.push("---");    
            SaveVar.push("---");    
            SaveVar.push("");       
            SaveVar.push("---");    
            SaveVar.push("---");    
            SaveVar.push("---");    
        }
    }
}
var msScBar = new N_Scroll(MenuPicPath + "Save/M_SBar", 589, PN_mSBar, 1368, 125);
msScBar.ItemCount = 20; 
msScBar.ViewCount = 3;  
msScBar.ZureNo = 0;     
var _CkSvArr = [];      
var _ckSvPicArr = [];
Game_Interpreter.prototype.MSaveView = function (_SetFlg) {
    var _SetFlg = typeof _SetFlg !== 'undefined' ? _SetFlg : false;
    if (TitleVFlg) {
        this.SetPict(PN_MBase, MenuPicPath + "M_TBack", 0, 0, _SetOpi);
        this.MovePict(PN_MBase, true, true, 10, 255, true, true);
        msPos = new Pos2D(592 - 200, 125);
        this.SetPict(PN_Save_RClick, MenuPicPath + "Save/PN_Save_RClick", -200, 0, _SetOpi);
    } else {
        msPos = bmsPos;
        this.SetPict(PN_Save_RClick, MenuPicPath + "Save/PN_Save_RClick", 0, 0, _SetOpi);
    }
    var _svZureX = 0;
    var _SetOpi = 255;
    if (_SetFlg) { 
        _saveflame = 0;
        _SetOpi = 0;
        _svZureX = 40;
        this.SaveVarGet();
        _svSelNo = $gameVariables.value(VN_BefSaveNo); 
        msScBar.ZureNo = $gameVariables.value(VN_BefSaveNo) - 1;
    } else {
        this.PlaySe("_Select");
    }
    this.ScrollView(msScBar, _SetOpi);
    this.MovePict(PN_mSBar, true, true, 10, 255, true, true); 
    this.SetPict(PN_mSSelect, MenuPicPath + "Save/M_SSelect", msPos._x - 28, msPos._y + (_sHSelNo * msSaY) - 23, _SetOpi);
    this.MovePict(PN_mSSelect, true, true, 10, 255, true, true);
    _CkSvArr = [];
    D_Text_Cng_font = "Makinas";    
    _owS = "\\ow[0]";
    _ckSvPicArr = [];
    for (var i = 0; i <= 3 - 1; i++) {
        var _SelNo = i + msScBar.ZureNo;
        var _SetPicNo = PN_mSBase + (i * _sBasePCnt);
        _ckSvPicArr.push(_SetPicNo);
        for (var j = 0; j <= 10 - 1; j++) {
            this.DelPict(_SetPicNo + j);
        }
        _CkSvArr.push(_SetPicNo);
        var _svZx = 0;
        if (_SetFlg) _svZx = 15;
        this.SetPicStrC(_SetPicNo + 2, String(_SelNo + 1), 60, msPos._x + 53 + _svZx, msPos._y + 90 + (i * msSaY), _SetOpi);
        this.MovePict(_SetPicNo + 2, msPos._x + 53, msPos._y + 90 + (i * msSaY), 10);
        if (SaveVar[(_SelNo * 6)] == "---"){ 
            this.SetPict(_SetPicNo, MenuPicPath + "Save/M_SBaseb", 
            msPos._x + _svZx, msPos._y + (i * msSaY), _SetOpi);
            this.MovePict(_SetPicNo, msPos._x, msPos._y + (i * msSaY), 10);
            continue; 
        }
        this.SetPict(_SetPicNo, MenuPicPath + "Save/M_SBase",
                     msPos._x + _svZx, msPos._y + (i * msSaY), _SetOpi);
        this.MovePict(_SetPicNo, msPos._x, msPos._y + (i * msSaY), 10);
        var _cdotArr = SaveVar[(_SelNo * 6) + 2].split('-');
        for (var j = 0; j <= _cdotArr.length - 1; j++) {
            if (_cdotArr[j] != "") {
                this.SetPict(_SetPicNo + 1, CataPicPath + "dot/Chara_" + _cdotArr[j], 0, 0, 255);
                var _setX = 118 + ((j % 19) * 30);
                var _setY = 40 + (Math.floor(j / 19) * 40);
                this.CmpPict(_SetPicNo, _SetPicNo + 1, _setX, _setY);
            }
        }
        this.SetPicStr(_SetPicNo + 3, _owS + SaveVar[(_SelNo * 6) + 0], 21, 
            msPos._x + 110 + _svZureX, msPos._y + (i * msSaY) + 10, _SetOpi);
        this.MovePict(_SetPicNo + 3, msPos._x + 110,true, 10);
        this.SetPicStr(_SetPicNo + 4, _owS + SaveVar[(_SelNo * 6) + 1], 21,
            msPos._x + 586 + _svZureX, msPos._y + (i * msSaY) + 130, _SetOpi);
        this.MovePict(_SetPicNo + 4, msPos._x + 586, true, 10);
    }
    D_Text_Cng_font = ""; 
}
Game_Interpreter.prototype.SaveVarSave = function (_SaveNo) {
    var _saveStr = "";
    for (var i = 0; i <= SaveVar.length - 1; i++) {
        if (_saveStr != "") _saveStr += ",";
        _saveStr += SaveVar[i]; 
    }
    $gameVariables.setValue(VN_SaveStr, _saveStr);
    this.GameFileSave(_SaveNo);
};
Game_Interpreter.prototype.DayStrGet = function(_day){
    var _yStr = "";
    if ($gameSwitches.value(SW_DayD1)) _yStr = "（平日A）";
    if ($gameSwitches.value(SW_DayD2)) _yStr = "（平日B）";
    if ($gameSwitches.value(SW_DayD3)) _yStr = SCol.Red +"（" +  "休日）";
    var _夜 = "";
    if ($gameSwitches.value(SW_夜間)) _夜 = "夜";
    if (LngMode == "en" || LngMode == "cn") {
        _夜 = _夜.replace("夜","_N");
        _yStr = _yStr.replace("平日","");
        _yStr = _yStr.replace("休日","_Off");
        return _day + "Day" + _夜 + " " + _yStr;
    }
    return _day + "日目" + _夜 + " " + _yStr;
}
var _SaveBefSelNo = -1;
var _SaveShotNo = -1; 
Game_Interpreter.prototype.MSaveUpdate = function () {
    if(_SaveShotNo != -1){
        this.PicCngColor( _SaveShotNo , [0 , 0 , 0 , 30]);
        _SaveShotNo = -1;
    }
    if (Input.isTriggered('up')) {
        if(_sHSelNo == 0){
            if(msScBar.ZureNo >= 0) msScBar.ZureNo--;
        } else {
           _sHSelNo--;
        }
        _SaveBefSelNo = -1;
        this.MSaveView();
    }
    if (Input.isTriggered('down')) {
        if(_sHSelNo == 2){
           if(msScBar.ZureNo <= msScBar.ItemCount - msScBar.ViewCount) msScBar.ZureNo++;
        } else {
           _sHSelNo++;
        }
        _SaveBefSelNo = -1;
        this.MSaveView();
    }
    var _ckNo = overPointerCkArr(_ckSvPicArr);
    if (_ckNo != -1 && _SaveBefSelNo != _ckNo){
        _SaveBefSelNo = _ckNo;
        _sHSelNo = Math.floor((_ckNo - PN_mSBase) / 10);
        this.MSaveView();
    }
    if (TouchInput.wheelY < 0 ) {
        if (msScBar.ZureNo >= 0) {
            msScBar.ZureNo--; this.MSaveView();
            _SaveBefSelNo = -1;
        } 
    }
    if (TouchInput.wheelY > 0) {
        if (msScBar.ZureNo <= msScBar.ItemCount - msScBar.ViewCount){
            msScBar.ZureNo++; this.MSaveView();
            _SaveBefSelNo = -1;
        } 
    }
    if (Input.isTriggered('ok') || ((_ckNo != -1) && TouchInput.isTriggered()) && _saveflame > 10) {
        var SaveNo = _sHSelNo + msScBar.ZureNo;
        if (TitleVFlg) {
            if (SaveVar[SaveNo * 6] != "---") {
                this.LoadStarting(SaveNo + 1);
                SoundManager.playLoad();
            }
        } else {
            SaveVar[SaveNo * 6 + 0] = this.DayStrGet($gameVariables.value(VN_Day));
            SaveVar[SaveNo * 6 + 1] = $gameSystem.playtimeText();
            console.log(SaveVar[SaveNo * 6 + 1]);
            var _setFuck = "";
            for (var i = 0; i <= $gameSystem._FuckList.length - 1; i++) {
                if (_setFuck != "") _setFuck += "-";
                _setFuck += $gameSystem._FuckList[i];
            }
            SaveVar[SaveNo * 6 + 2] = _setFuck;
            this.SaveVarSave(SaveNo + 1);
            $gameVariables.setValue(VN_BefSaveNo, SaveNo + 1);
            this.UTA_Save();
            this.MSaveView(); 
            this.PicCngColor( _ckNo , [150 , 150 , 150 , 0]);
            _SaveShotNo = _ckNo;
            SoundManager.playSave();
        }
    }
    _saveflame++;
}
var _LoadSelectNo = 0; 
var _LoadStartingFlame = 0; 
Game_Interpreter.prototype.LoadStarting = function (_LoadNo) {
    if (_LoadStartingFlame == 0) {
        if (SaveVar[((_LoadNo - 1) * 6)] == "---") return;
        _LoadSelectNo = _LoadNo; 
        SoundManager.playLoad(); 
        SceneManager.push(Scene_Load);
        _MMoveFlame = 0; 
    }
    _LoadStartingFlame++;
}
Scene_Load.prototype.update = function () {
    Scene_File.prototype.update.call(this);
    if (_LoadSelectNo != 0) {
        this.onSavefileOk();
        _LoadSelectNo = 0
    }
}
Scene_File.prototype.savefileId = function () {
    return _LoadSelectNo;
};
Scene_Load.prototype.createWindowLayer = function () {
    var width = 0;
    var height = 0;
    var x = (Graphics.width - width) / 2;
    var y = (Graphics.height - height) / 2;
    this._windowLayer = new WindowLayer();
    this._windowLayer.move(x, y, width, height);
    this.addChild(this._windowLayer);
}
Scene_Load.prototype.onLoadSuccess = function () {
    this.fadeOutAll();
    this.reloadMapIfUpdated();
    SceneManager.goto(Scene_Map);
    this._loadSuccess = true;
    NowLoadNo = this.savefileId(); 
    N_LoadSuccessFlg = true;
};
var _moFlm = 0; 
var _moSelectNo = 0; 
var optZureX = 0; var optZureY = 0;
Game_Interpreter.prototype.MOptiView = function (_SetFlg) {
    var _SetFlg = typeof _SetFlg !== 'undefined' ? _SetFlg : false;
    var _SetOpi = 255;
    if (_SetFlg) {
        _SetOpi = 0;
        _moSelectNo = 0;
        _moFlm = 0;
    }
    var _sX = 552; var _sY = 127 + (125 * _moSelectNo);
    var _zureX = 0; var _zureY = 0;
    if (TitleVFlg) {
        this.SetPict(PN_MBase, MenuPicPath + "M_TBack", 0, 0, _SetOpi);
        this.MovePict(PN_MBase, true, true, 10, 255, true, true);
        _zureX -= 200; _zureY = 50;
    }
    this.SetPict(PN_MoSel, MenuPicPath + "Opt/M_OSelect", _sX + _zureX, _sY + _zureY);
    if(_moSelectNo == 3){
        this.SetPict(PN_MoSel, MenuPicPath + "Opt/M_OSelect_2", _sX + _zureX, _sY + 3 + _zureY);
    }
    this.MovePict(PN_MoSel, true, true, 10, 255, true, true);
    this.SetPict(PN_MOBase, MenuPicPath + "Opt/M_Opt", 0 + _zureX, 0 + _zureY, _SetOpi);
    this.MovePict(PN_MOBase, true, true, 10, 255, true, true);
    D_Text_Cng_font = "Makinas"; 
    var owS = ""; 
    var _sVar = $gameVariables.value(MasterVolVarNo);
    this.SetPict(PN_MOBar + 0, MenuPicPath + "Opt/M_Bar", 
        586 + _zureX, 163 + (125 * 0) + _zureY, _SetOpi,(_sVar / 100) * 100);
    this.MovePict(PN_MOBar + 0, true, true, 10, 255, true, true);
    this.SetPicStr(PN_MOTxt + 0, owS + _sVar, 45, 692 + _zureX, 98 + (125 * 0) + _zureY, _SetOpi);
    this.MovePict(PN_MOTxt + 0, true, true, 10, 255, true, true);
    _sVar = ConfigManager['bgmVolume'];
    this.SetPict(PN_MOBar + 1, MenuPicPath + "Opt/M_Bar", 
        586 + _zureX, 163 + (125 * 1) + _zureY, _SetOpi, (_sVar / 100) * 100);
    this.MovePict(PN_MOBar + 1, true, true, 10, 255, true, true);
    this.SetPicStr(PN_MOTxt + 1, owS + _sVar, 45, 711 + _zureX, 98 + (125 * 1) + _zureY, _SetOpi);
    this.MovePict(PN_MOTxt + 1, true, true, 10, 255, true, true);
    _sVar = ConfigManager['seVolume'];
    this.SetPict(PN_MOBar + 2, MenuPicPath + "Opt/M_Bar",
        586 + _zureX, 163 + (125 * 2) + _zureY, _SetOpi, (_sVar / 100) * 100);
    this.MovePict(PN_MOBar + 2, true, true, 10, 255, true, true);
    this.SetPicStr(PN_MOTxt + 2, owS + _sVar, 45, 738 + _zureX, 98 + (125 * 2) + _zureY, _SetOpi);
    this.MovePict(PN_MOTxt + 2, true, true, 10, 255, true, true);
    var _SetLStr = "ON";
    if($gameSwitches.value(SW_YakanLFlg)) _SetLStr = "OFF";
    this.SetPicStrC( PN_MOoffTxt , _SetLStr , 35 , 663 + _zureX, 180 + (125 * 3) + _zureY , _SetOpi);
    this.MovePict(PN_MOoffTxt, true, true, 10, 255);
    D_Text_Cng_font = ""; 
    optZureX = _zureX; optZureY = _zureY;
}
Game_Interpreter.prototype.MOptiUpdate = function () {
    if (_moFlm > 10) {
        if (Input.isTriggered('up')) {
            _moSelectNo--;
            this.PlaySe("_Select");
        }
        if (Input.isTriggered('down')) {
            _moSelectNo++;
            this.PlaySe("_Select");
        }
        if (_moSelectNo < 0) _moSelectNo = 3;
        if (_moSelectNo > 3) _moSelectNo = 0;
        var _OptClMap = [
            [586, 163, 752, 33],
            [586, 288, 752, 33],
            [586, 413, 752, 33],
            [586, 413 + 125, 161, 43]
        ];
        var _ckNo = overPicClickable(PN_MOBase, _OptClMap);
        if (_ckNo != -1){
            if(_moSelectNo != _ckNo){
                this.PlaySe("_Select");
            }
            _moSelectNo = _ckNo;
            if (TouchInput.isPressed()){
                var _sVar = Math.floor(((PL_MouseX - (586 + optZureX)) / 752) * 100) ;
                if (_sVar < 0) _sVar = 0;
                if (_sVar > 100) _sVar = 100;
                switch (_ckNo) {
                    case 0:
                        $gameVariables.setValue(MasterVolVarNo, _sVar);
                        this.UTA_Save();
                        AudioManager.masterVolume = Math.floor(_sVar) / 100;
                        break;
                    case 1:
                        ConfigManager['bgmVolume'] = _sVar;
                        ConfigManager['meVolume'] = _sVar;
                        ConfigManager.save(); 
                        break;
                    case 2:
                        ConfigManager['seVolume'] = _sVar;
                        ConfigManager['bgsVolume'] = _sVar;
                        ConfigManager.save(); 
                        break;
                }
            }
            if (TouchInput.isTriggered()){
                if(_moSelectNo == 3){
                    if($gameSwitches.value(SW_YakanLFlg)){
                        $gameSwitches.setValue(SW_YakanLFlg , false)
                    } else {
                        $gameSwitches.setValue(SW_YakanLFlg , true)
                    }
                    this.PlaySe("_Kettei");
                    this.UTA_Save();
                }
            }
        }
        var _rflg = false; var _lflg = false;
        if (Input.isTriggered('right')) {
            _rflg = true;
        }
        if (Input.isTriggered('left')) {
            _lflg = true;
        }
        if (Input.isTriggered('ok')) {
            if(_moSelectNo == 3){
                if($gameSwitches.value(SW_YakanLFlg)){
                    $gameSwitches.setValue(SW_YakanLFlg , false)
                } else {
                    $gameSwitches.setValue(SW_YakanLFlg , true)
                }
                this.PlaySe("_Kettei");
                this.UTA_Save();
            }
        }
        if (_rflg || _lflg) { 
            var _sVar = 0;
            switch (_moSelectNo) {
                case 0:
                    _sVar = $gameVariables.value(MasterVolVarNo);
                    break;
                case 1:
                    _sVar = ConfigManager['bgmVolume'];
                    break;
                case 2:
                    _sVar = ConfigManager['seVolume'];
                    break;
            }
            if (_rflg) _sVar += 10;
            if (_lflg) _sVar -= 10;
            if (_sVar < 0) _sVar = 0;
            if (_sVar > 100) _sVar = 100;
            switch (_moSelectNo) {
                case 0:
                    $gameVariables.setValue(MasterVolVarNo, _sVar);
                    this.UTA_Save();
                    AudioManager.masterVolume = Math.floor(_sVar) / 100;
                    break;
                case 1:
                    ConfigManager['bgmVolume'] = _sVar;
                    ConfigManager['meVolume'] = _sVar;
                    ConfigManager.save(); 
                    break;
                case 2:
                    ConfigManager['seVolume'] = _sVar;
                    ConfigManager['bgsVolume'] = _sVar;
                    this.PlaySe("_Kettei");
                    ConfigManager.save(); 
                    break;
            }
        }
    }
    var _sX = 552; var _sY = 127 + (125 * _moSelectNo);
    this.SetPict(PN_MoSel, MenuPicPath + "Opt/M_OSelect", _sX, _sY);
    if(_moSelectNo == 3){
        this.SetPict(PN_MoSel, MenuPicPath + "Opt/M_OSelect_2", _sX, _sY);
    }
    this.MOptiView();
    _moFlm++;
}
var NM_Saveカタログ = Game_System.prototype.initialize;
Game_System.prototype.initialize = function () {
    NM_Saveカタログ.call(this);
    this._使用履歴 = []; 
};
class _UseRrk {
    constructor(_CNo , _RArr , _Cnt) {
        this._CNo = _CNo; 
        this._RArr = _RArr; 
        this._Cnt = _Cnt; 
        this._JoFlg = [true, false, false]; 
    }
};
var _mkChrSel = 0;  
var _mkChrZure = 0; 
var _KtPos = new Pos2D(451, 67); 
var _KSelectCNo = -1; 
var _KSelectX = 0; var _KSelectY = 0;
var _KPageCNo = 0; 
const _KPageMax = 4;
var _KPageSelFlg = false; 
var _KPageTcPic = []; 
var _MobPageFlg = false;
var PN_mkMob = PN_mkPg + 5;
Game_Interpreter.prototype.MKataView = function (_SetFlg) {
    var _SetFlg = typeof _SetFlg !== 'undefined' ? _SetFlg : false;
    var _SetOpi = 255;
    if (_SetFlg) {
        _SetOpi = 0; 
        _KPageSelFlg = false;
    }
    _KPageTcPic = [];
    for (var i = 0; i <= _KPageMax - 1; i++) {
        var _mVar = 100
        if (_KPageCNo != i || _MobPageFlg){
            _mVar = 70;
        }
        _KPageTcPic.push(PN_mkPg + i);
        this.SetPictC(PN_mkPg + i, MenuPicPath + "Kata/Pg_" + (i + 1), 521, 177 + (94 * i), _SetOpi, _mVar, _mVar);
        this.MovePict(PN_mkPg + i, true, true, 15, 255, true, true);
    }
    this.DelPictSpan(PN_mkBase , PN_mbSmn + 25);
    _mVar = 70;
    if(_MobPageFlg) _mVar = 100;
    this.SetPictC(PN_mkMob, MenuPicPath + "Kata/Pg_Mob", 521, 177 + (94 * 5), _SetOpi, _mVar, _mVar);
    this.MovePict(PN_mkMob, true, true, 15, 255, true, true);
    if(_MobPageFlg){
        this.SetPict(PN_mkBase, MenuPicPath + "Kata/PN_mbBase_2", 0, 0, _SetOpi);
        this.MobPageView(_SetOpi); 
        return;
    }
    this.DelPictSpan(PN_mkBase , PN_mbSmn + 25);
    this.SetPict(PN_mkBase, MenuPicPath + "Kata/PN_mkBase", 0, 0, _SetOpi);
    this.SetPict(PN_mkBox, MenuPicPath + "Kata/Box_" + (_KPageCNo + 1), 558, 134);
    this.MovePict(PN_mkBase, true, true, 15, 255, true, true);
    this.MovePict(PN_mkBox, true, true, 15, 255, true, true);
    _KSelectCNo = -1;
    for (var i = 0; i <= 10 - 1; i++) { 
        this.DelPict(PN_mkCBtn + i);
        var _CNo = i + 1 + (_KPageCNo * 10); 
        var _ImgName = MenuPicPath + "Point/PN_mPChara_" + _CNo;
        var _vx = 614 + ((i % 2) * 143);
        var _vy = 187 + (Math.floor(i / 2) * 121);
        if ($gameSystem._FuckList.indexOf(_CNo) != -1) {
            if (_KSelectCNo == -1) { 
                _KSelectCNo = i;
                _KSelectX = (i % 2); 
                _KSelectY = Math.floor(i / 2);
                this.PN_kCSelectH_Draw();
                this.MKataSelMove(545 + (_KSelectX * 180) , 143 + 90 + (_KSelectY * 120));
            } 
        }else{
            _ImgName = MenuPicPath + "Point/PN_mPChara_0";
        }
        this.SetPictC(PN_mkCBtn + i, _ImgName, _vx, _vy, _SetOpi, 78, 78);
        this.MovePict(PN_mkCBtn + i, true, true, 15, 255, true, true);
    }
    this.MKataChrView(); 
}
Game_Interpreter.prototype.PN_kCSelectH_Draw = function (_SetOpi) {
    var _vx = 614 + (_KSelectX * 143);
    var _vy = 187 + (_KSelectY * 121);
    this.SetPictC(PN_kCSelectH, MenuPicPath + "Kata/PN_kCSelectH", _vx, _vy + 3, _SetOpi);
    this.MovePict(PN_kCSelectH, true, true, 15, 255, true, true);
}
Game_Interpreter.prototype.MKataSelMove = function (_PsX , _PsY) {
    EasingStr = "easeOutQuad";
    this.MovePict( PN_mSelCrl , _PsX , _PsY , 5);
    EasingStr = "";
}
var PN_mbSmn = PN_mkBox; 
var Mob_MenuSave = Game_System.prototype.initialize;
Game_System.prototype.initialize = function () { 
    Mob_MenuSave.call(this);
    this.MobFuckList = []; 
};
Game_Interpreter.prototype.MobPageView = function (_SetOpi) {
    this.DelPictSpan(PN_mkBase , PN_mbSmn + 25);
    this.DelPictSpan(PN_mkCWin , PN_mKisoTxt);
    ViewPicReset();
    this.SetPict(PN_mkBase, MenuPicPath + "Kata/PN_mbBase_2", 0, 0, _SetOpi);
    var _PsMb = new Pos2D(534 , 143);
    for (var i = 0; i <= 25 - 1; i++) {
        var _PsX = i % 5;
        var _PsY = Math.floor(i / 5);
        var _拡大率 = 68;
        if($gameSystem.MobFuckList.indexOf(i) != -1){
            this.SetPict(PN_mbSmn + i , MenuPicPath + "Kata/Mob_Kaiso/Mob_" + i , 
                _PsMb._x + (_PsX * 180) , _PsMb._y + (_PsY * 120) , _SetOpi ,_拡大率,_拡大率);
        } else {
            this.SetPict(PN_mbSmn + i , MenuPicPath + "Kata/Mob_Kaiso/Not" , 
                _PsMb._x + (_PsX * 180) , _PsMb._y + (_PsY * 120) , _SetOpi ,_拡大率,_拡大率);
        }
    }
    for (var i = 0; i <= ViewPicArr.length - 1; i++) {
        this.MovePict( ViewPicArr[i] , true , true , 5 , 255 , true , true);
    }
}
var _KrPos = new Pos2D(829, 134); 
var _SyokaiNo = 0; 
Game_Interpreter.prototype.MKataJohoView = function (_CharaNo) {
    var _Kata_i = -1;
    for (var i = 0; i <= RirekiArr.length - 1; i++) {
        if(RirekiArr[i][1] == _CharaNo) _Kata_i = i;
    }
    if(_Kata_i == -1) return;
    if ($gameSystem._FuckList.indexOf(_KSelectCNo + 1 + (_KPageCNo * 10)) != -1) {
        this.DelPictSpan(PN_mkStTxt + 0, PN_mkStTxt + 7);
        var _StrArr = RirekiArr[_Kata_i][3]; 
        if (_SyokaiNo == 1){ 
            _StrArr = RirekiArr[_Kata_i][5];
        } 
        if (_SyokaiNo == 2){ 
            _StrArr = RirekiArr[_Kata_i][6];
        } 
        for (var i = 0; i <= _StrArr.length - 1; i++) {
            this.SetPicStr(PN_mkStTxt + i, SCol.Blk0 + _StrArr[i], 15,
                _KrPos._x + 25, _KrPos._y + 111 + (i * 18), 0);
            this.MovePict(PN_mkStTxt + i, true, true, 10, 255);
        }
    }else{
        var _StrArr = RirekiArr[_Kata_i][4]; 
        this.DelPictSpan(PN_mkStTxt + 0, PN_mkStTxt + 7);
        for (var i = 0; i <= _StrArr.length - 1; i++) {
            this.SetPicStr(PN_mkStTxt + i, SCol.Blk0 + _StrArr[i], 15,
                _KrPos._x + 25, _KrPos._y + 111 + (i * 18), 0);
            this.MovePict(PN_mkStTxt + i, true, true, 10, 255);
        }
    }
    var _SetPicStr = CataPicPath + "Chara_" + _CharaNo;
    var _ImgName = MenuPicPath + "Point/PN_mPChara_" + _CharaNo;
    if(_SyokaiNo > 0){
        if(RirekiCngArr.indexOf(_CharaNo) != -1){
            _SetPicStr += "_c";
            _ImgName += "_c";
        } 
    }
    var _SNo = -1; 
    for (var i = 0; i <= $gameSystem._使用履歴.length - 1; i++) {
        if ($gameSystem._使用履歴[i]._CNo == (_CharaNo)) {
            _SNo = i;
        }
    }
    this.DelPict(PN_mkJoBtn + 0);
    this.DelPict(PN_mkJoBtn + 1);
    this.DelPict(PN_mkJoBtn + 2);
    if(_SNo != -1){
        this.SetPict(PN_mkPhoto, _SetPicStr, _KrPos._x + 258, _KrPos._y + 32, 255);
        this.SetPict(PN_mkRBajji, _ImgName, _KrPos._x + 320, _KrPos._y + 460, 255);
        for (var i = 0; i <=  $gameSystem._使用履歴[_SNo]._JoFlg.length - 1; i++) {
            this.DelPict(PN_mkJoBtn + i,);
            if ($gameSystem._使用履歴[_SNo]._JoFlg[i]){
                var _BtnImgStr = MenuPicPath + "Kata/jBtn_" + (i + 1);
                if (_SyokaiNo == i) _BtnImgStr += "b";
                this.SetPictC( PN_mkJoBtn + i , _BtnImgStr , 865 + 12 + (72 * i), 389 + 13 + 19);
            }
        }
    }
}
var _情報PicArr = [];
var _履歴PicArr = [];
Game_Interpreter.prototype.MKataChrView = function () {
    ViewPicReset();
    for (var i = PN_mkCWin; i <= PN_mkRBajji; i++) {
        this.DelPict(i);
    }
    this.DelPictSpan(PN_mKisPic , PN_mKisPic + 6);
    this.SetPictFIn(PN_mkCWin, MenuPicPath + "Kata/PN_mkCWin", _KrPos._x, _KrPos._y, 0, 0, 15);
    if (_KSelectCNo == -1) _KSelectCNo = 0;
    var _SelCNo = _KSelectCNo + 1 + (_KPageCNo * 10); 
    if ($gameSystem._FuckList.indexOf(_SelCNo) != -1) { 
        var _RNo = -1; 
        var _キャラ名 = "";
        for (var i = 0; i <= RirekiArr.length - 1; i++) {
            if (RirekiArr[i][1] == (_SelCNo)) {
                _RNo = i
                _キャラ名 = SCol.Blk0 + RirekiArr[_RNo][2]; 
                var _SetPicStr = CataPicPath + "Chara_" + _SelCNo;
                if(_SyokaiNo > 0){
                    if(RirekiCngArr.indexOf(_SelCNo) != -1) _SetPicStr + "_c";
                }
            }
        }
        var _SNo = -1; 
        for (var i = 0; i <= $gameSystem._使用履歴.length - 1; i++) {
            if ($gameSystem._使用履歴[i]._CNo == (_SelCNo)) {
                _SNo = i;
            }
        }
        if(_RNo != -1 && _SNo != -1){
            _SyokaiNo = 0; 
            var _trCnt = 0; 
            _情報PicArr = [];
            for (var i = 0; i <=  $gameSystem._使用履歴[_SNo]._JoFlg.length - 1; i++) {
                this.DelPict(PN_mkJoBtn + i,);
                if ($gameSystem._使用履歴[_SNo]._JoFlg[i]){
                    _trCnt++;
                    var _BtnImgStr = MenuPicPath + "Kata/jBtn_" + (i + 1);
                    if (_SyokaiNo == i) _BtnImgStr += "b";
                    this.SetPictFInC(PN_mkJoBtn + i, _BtnImgStr, 865 + 12 + (72 * i), 389 + 13 + 19, 0, 0, 15);
                    _情報PicArr.push(PN_mkJoBtn + i);
                }
            }
            if(_trCnt == 1 && RirekiArr[_RNo][7] != ""){
                _キャラ名 = SCol.Blk0 + RirekiArr[_RNo][7]; 
            }
            this.SetPicStr(PN_mkRrkTxt, _キャラ名, 24, _KrPos._x + 28, _KrPos._y + 40, 0);
            var _RCount = 0;
            for (var i = 0; i <= _履歴説明Arr.length - 1; i++) {
                if(_履歴説明Arr[i]._CNo == _SelCNo) _RCount++;
            }
            _履歴PicArr = [];
            for (var i = 1; i <= _RCount; i++) {
                if($gameSystem._使用履歴[_SNo]._RArr.indexOf(i) != -1){ 
                    var _FileName = $gameSystem._使用履歴[_SNo]._CNo + "_" + i;
                } else {
                    var _FileName = "Not";
                }
                var k = i - 1;
                var _XCnt = 0;
                var _YCnt = 0;
                switch(k){
                    case 0:
                        _XCnt = 0; _YCnt = 0;
                        break;
                    case 1:
                        _XCnt = 1; _YCnt = 0;
                        break;
                    case 2:
                        _XCnt = 2; _YCnt = 0;
                        break;
                    case 3:
                        _XCnt = 0; _YCnt = 1;
                        break;
                    case 4:
                        _XCnt = 1; _YCnt = 1;
                        break;
                    case 5:
                        _XCnt = 0; _YCnt = 2;
                        break;
                    case 6:
                        _XCnt = 1; _YCnt = 2;
                        break;
                }
                var _PsX = 857 + 132 * _XCnt;
                var _PsY = 460 + 85 * _YCnt + 19;
                this.SetPictFIn( PN_mKisPic + k ,MenuPicPath + "Kata/Kaiso/" + _FileName , _PsX , _PsY , 0 , 0 , 15 , 255 , 50 , 50);
                _履歴PicArr.push(PN_mKisPic + k);
            }
        }
        if(_SNo != -1){
            var _ImgName = MenuPicPath + "Point/PN_mPChara_" + $gameSystem._使用履歴[_SNo]._CNo;
            this.SetPict(PN_mkRBajji, _ImgName, _KrPos._x + 300, _KrPos._y + 460, 0);
        }
    } else {
        for (var i = 0; i <= RirekiArr.length - 1; i++) {
            if (RirekiArr[i][1] == _SelCNo) {
                this.SetPicStr(PN_mkNameTxt, SCol.Blk0 + " -未発見- ", 24, _KrPos._x + 28, _KrPos._y + 41, 0);
                if (LngMode == "en") {
                    this.SetPicStr(PN_mkNameTxt, SCol.Blk0 + " undescribed ", 24, _KrPos._x + 28, _KrPos._y + 41, 0);
                }
                if (LngMode == "cn") {
                    this.SetPicStr(PN_mkNameTxt, SCol.Blk0 + " undescribed ", 24, _KrPos._x + 28, _KrPos._y + 41, 0);
                }
                var _SetPicStr = CataPicPath + "Chara_" + _SelCNo;
                if(_SyokaiNo > 0){
                    if(RirekiCngArr.indexOf(_SelCNo) != -1) _SetPicStr + "_c";
                }
                this.SetPict(PN_mkPhoto, _SetPicStr, _KrPos._x + 258, _KrPos._y + 32, 0);
                this.PicCngColor(PN_mkPhoto, [-255,-255,-255]);
                break;
            }
        }
        this.DelPict(PN_mkRBajji);
    }
    this.MKataJohoView(_SelCNo);
    for (var i = 0; i <= ViewPicArr.length - 1; i++) {
        this.MovePict(ViewPicArr[i], true, true, 15 , 255, true , true);
    }
}
var KataCBtnArr = []; 
for (var i = 0; i <= 10; i++) {
    KataCBtnArr.push(PN_mkCBtn + i);
}
var MobSmnPicArr = [];
for (var i = 0; i <= 25 - 1; i++) {
    MobSmnPicArr.push(PN_mbSmn + i);
}
var _MKataSkip_flame = 0;
var _MKataLayer = 0;
Game_Interpreter.prototype.MKataUpdate = function () {
    if(_MKataSkip_flame > 0){
        _MKataSkip_flame--;
        return;
    }
    if(Menu_EditLayer > 2) Menu_EditLayer = 2;
    switch(_MKataLayer){
        case 0:
            this.MKataUpdate_L0();
            break;
        case 1:
            this.MKataUpdate_L1();
            break;
        case 2:
            this.MKataUpdate_L2();
            break;
    }
}
var _MKataNo = -1;
var _MKata情報Arr = null;
Game_Interpreter.prototype.MKataUpdate_L0 = function () {
    var _upFlg = false;
    if (Input.isTriggered('up')) {
        if (!_KPageSelFlg) {
            _KSelectY--; _upFlg = true;
            if(!_MobPageFlg){
                if (_KSelectY < 0) _KSelectY = 4;
            } else {
                if (_KSelectY < 0) _KSelectY = 4;
            }
        } else {
            _KPageCNo--; _upFlg = true;
            if(_MobPageFlg) {
                _KPageCNo = _KPageMax - 1;
                _MobPageFlg = false;
            } 
            if (_KPageCNo < 0){
                _MobPageFlg = true;
            }
            _KSelectX = 0;
        }
    }
    if (Input.isTriggered('down')) {
        if (!_KPageSelFlg) {
            _KSelectY++; _upFlg = true;
            if(!_MobPageFlg){
                if (_KSelectY > 4) _KSelectY = 0;
            } else {
                if (_KSelectY > 4) _KSelectY = 0;
            }
        } else {
            _KPageCNo++; _upFlg = true;
            if(_MobPageFlg){
                _KPageCNo = 0;
                _MobPageFlg = false;
            } 
            if (_KPageCNo >= _KPageMax){
                _MobPageFlg = true;
            } 
            _KSelectX = 0;
        }
    }
    if (Input.isTriggered('left')) {
        if (!_KPageSelFlg) {
            _KSelectX--; _upFlg = true;
            if (_KSelectX < 0) _KPageSelFlg = true;
        }
    }
    if (Input.isTriggered('right')) {
        if (!_KPageSelFlg) {
            _KSelectX++; _upFlg = true;
            if(!_MobPageFlg){
                if (_KSelectX > 1) _KSelectX = 1;
            } else {
                if (_KSelectX > 4) _KSelectX = 4;
            }
        } else {
            _KSelectX = 0; _upFlg = true;
            _KPageSelFlg = false;
        }
    }
    var _okFlg = false;
    if (Input.isTriggered('ok')) {
        _okFlg = true;
        this.PlaySe("_Select");
    }
    if(!_MobPageFlg){
        var _CkNo = overPointerCkArr(KataCBtnArr);
        if (_CkNo != -1) {
            _KPageSelFlg = false;
            var _CNo = _CkNo - PN_mkCBtn;
            _KSelectY = Math.floor(_CNo / 2);
            _KSelectX = _CNo - _KSelectY * 2;
            _upFlg = (_KSelectCNo != 2 * _KSelectY + _KSelectX);
            if (TouchInput.isTriggered()){
                _okFlg = true;
            } 
        }
    } else {
        var _CkNo = overPointerCkArr(MobSmnPicArr);
        if (_CkNo != -1) {
            _KPageSelFlg = false;
            var _CNo = _CkNo - PN_mbSmn;
            _KSelectX = _CNo % 5;
            _KSelectY = Math.floor(_CNo / 5);
            _upFlg = (_KSelectCNo != _CNo);
            if(_upFlg) _KSelectCNo = _CNo;
            if (TouchInput.isTriggered()) _okFlg = true;
        }
    }
    var _CkNo_p = overPointerCkArr(_KPageTcPic);
    if (_CkNo_p != -1 && !_okFlg) {
        if (TouchInput.isTriggered()) {
            _KPageSelFlg = false;
            _KPageCNo = _CkNo_p - PN_mkPg; 
            _KSelectX = 0; _KSelectY = 0;
            _upFlg = true;
            _MobPageFlg = false;
            this._KPageView();
            this._KRirekiView();
        }
    }
    if(overPointerCk(PN_mkMob) && !_okFlg){
        if (TouchInput.isTriggered()) {
            _KPageCNo = _KPageMax - 1;
            _MobPageFlg = true;
            _upFlg = true;
            this._KPageView();
        }
    }
    if (_okFlg) {
        if (_MobPageFlg) {
            var _SelCNo = (_KSelectY * 5) + _KSelectX;
            if($gameSystem.MobFuckList.indexOf(_SelCNo) != -1 && !_KPageSelFlg){
                _MKataLayer = 2;
                _MenuCkCancel = 2;
                D_Text_Cng_font = "Makinas"; 
                this.SetPict( PN_mKisoCk ,  MenuPicPath + "Kata/PN_mKisoCk" , 0 , 0);
                this.SetPict( PN_mKisoSmn ,  MenuPicPath + "Kata/Mob_Kaiso/Mob_" + _SelCNo , 582 , 182);
                var _履歴説明Txt = "街の女" + (_SelCNo + 1);
                if (LngMode == "en") _履歴説明Txt = "Mob ";
                if (LngMode == "cn") _履歴説明Txt = "女人 ";
                this.SetPicStrC(PN_mKisoTxt, _履歴説明Txt, 24, 703,365);
                MKata_L2Sel = 0;
                this.MKataSelMove(548 + (MKata_L2Sel * 192) , 464);
                D_Text_Cng_font = ""; 
            }
            return;
        } 
        _KSelectCNo = _KSelectY * 2 + _KSelectX;
        var _SelCNo = _KSelectCNo + 1 + (_KPageCNo * 10);
        if($gameSystem._FuckList.indexOf(_SelCNo) == -1) {
            return;
        }
        _MenuCkCancel = 1;
        _MKataLayer = 1;
        _MKata情報Arr = null;
        _SyokaiNo = 0;
        this.SetPict(PN_kCSelectH, MenuPicPath + "Kata/PN_KataSelH", 814 , 119, 255);
        this.SetPict(PN_KataWinBlack, MenuPicPath + "Kata/PN_KataWinBlack", 0 , 0, 255);
        for (var i = 0; i <= $gameSystem._使用履歴.length - 1; i++) {
            if ($gameSystem._使用履歴[i]._CNo == _SelCNo) {
                _MKataNo = i;
                _MKata情報Arr = $gameSystem._使用履歴[_MKataNo]._JoFlg.slice();
                this.MKataSelMove(849 + (_SyokaiNo * 72) , 425 + 19);
            }
        }
        return;
    }
    if (_upFlg) {
        this.PlaySe("_Select_Card");
        _SyokaiNo = 0;
        if (!_KPageSelFlg) {
            if (_MobPageFlg) {
                this.MKataSelMove(545 + (_KSelectX * 180) , 143 + 90 + (_KSelectY * 120));
                return;
            }
            this._KRirekiView();
            this.MKataSelMove(572 + (_KSelectX * 143) , 234 + (_KSelectY * 121));
        } else {
            if (_MobPageFlg) {
                this._KPageView();
                return;
            }
            this._KPageView();
            this._KRirekiView();
        }
    }
}
var _RirekiFlg = false; 
var _RirekiX = 0; var _RirekiY = 0;
var _BefCNo = -1;
Game_Interpreter.prototype.MKataUpdate_L1 = function () {
    var _upFlg = false;
    var _Ymv = 0; var _Xmv = 0; 
    var _okFlg = false;
    if (Input.isTriggered('up')) _Ymv = -1;
    if (Input.isTriggered('down'))_Ymv = 1;
    if (Input.isTriggered('left')) _Xmv = -1;
    if (Input.isTriggered('right'))_Xmv = 1;
    if (Input.isTriggered('ok')) _okFlg = true;
    if(_Ymv != 0 || _Xmv != 0){
        _upFlg = true;
        this.PlaySe("_Select_Card");
    }
    var _Bef_SyokaiNo = _SyokaiNo;
    var _CNo = overPointerCkArr(_情報PicArr);
    if(_CNo != -1){
        if(_BefCNo != _CNo){
            _BefCNo = _CNo;
            this.PlaySe("_Select_Card");
        }
        _CNo -= PN_mkJoBtn;
        _RirekiX = _CNo
        _SyokaiNo = _CNo;
        _RirekiFlg = false;
        _upFlg = true;
    }
    var _CNo = overPointerCkArr(_履歴PicArr);
    if(_CNo != -1){
        if(_BefCNo != _CNo){
            _BefCNo = _CNo;
            this.PlaySe("_Select_Card");
        }
        _CNo -= PN_mKisPic;
        _RirekiX = _CNo; _RirekiY = 0;
        if(_CNo >= 3){
            var _CkNo = _CNo - 3;
            _RirekiX = _CkNo % 2;
            _RirekiY = Math.floor(_CkNo / 2) + 1;
        }
        _RirekiFlg = true;
        _upFlg = true;
        if(TouchInput.isTriggered()) _okFlg = true;
    }
    if(_upFlg) {
        if(!_RirekiFlg){
            this.DelPictSpan(PN_mKisoSetu , PN_mKisoSetu + 1);
            if(_Xmv != 0){
                _SyokaiNo += _Xmv;
                if(_Xmv > 0){
                    if (_SyokaiNo == 1 && !_MKata情報Arr[1]) _SyokaiNo++;
                    if (_SyokaiNo == 2 && !_MKata情報Arr[2]) _SyokaiNo++;
                    if (_SyokaiNo >= 3) _SyokaiNo = 0;
                }
                if(_Xmv < 0){
                    if (_SyokaiNo < 0) _SyokaiNo = 2;
                    if (_SyokaiNo == 2 && !_MKata情報Arr[2]) _SyokaiNo--;
                    if (_SyokaiNo == 1 && !_MKata情報Arr[1]) _SyokaiNo--;
                }
            }
            this.MKataSelMove(849 + (_SyokaiNo * 72) , 425 + 19);
            if(_Bef_SyokaiNo != _SyokaiNo){
                this.MKataJohoView($gameSystem._使用履歴[_MKataNo]._CNo);
            }
            if(_Ymv == 1){
                _RirekiFlg = true;
                _RirekiX = 0; 
                _RirekiY = 0;
                this.MKataSelMove(868 , 529 + 19);
                var _psX = 868 + (_RirekiX * 132); 
                var _psY = 529 + (_RirekiY * 85) + 19; 
                var _キャラNo = $gameSystem._使用履歴[_MKataNo]._CNo;
                var _No = _RirekiX + (_RirekiY * 2);
                this.KRirekiSetuDraw(_キャラNo , _No + 1, _psX - 32 , _psY - 111); 
            }
        } else {
            this.DelPictSpan(PN_mKisoSetu , PN_mKisoSetu + 1);
            if(_RirekiY == 0 && _Ymv == -1) { 
                _RirekiFlg = false;
                this.MKataSelMove(849 + (_SyokaiNo * 72) , 425 + 19);
                return;
            }
            _RirekiX += _Xmv;
            _RirekiY += _Ymv;
            if (_RirekiX < 0) _RirekiX = 2;
            if (_RirekiX > 2) _RirekiX = 0;
            if (_RirekiY > 2) _RirekiY = 2;
            if (_RirekiY > 0 && _RirekiX == 2){
                _RirekiX = 1;
            }
            var _No = _RirekiX + (_RirekiY * 2);
            if(_RirekiY > 0) _No += 1;
            if($gameSystem._使用履歴[_MKataNo]._RArr.length <= _No) {
                _No = $gameSystem._使用履歴[_MKataNo]._RArr.length - 1;
                if(_No >= 3){
                    var _CkNo = _No - 3;
                    _RirekiX = _CkNo % 2;
                    _RirekiY = Math.floor(_CkNo / 2) + 1;
                }
            }
            if($gameSystem._使用履歴[_MKataNo]._RArr.length <= 3 && _RirekiY > 0){
                _RirekiX = 2;
                _RirekiY = 0;
            } 
            if($gameSystem._使用履歴[_MKataNo]._RArr.length <= 5 && _RirekiY > 1){
                _RirekiX = 2;
                _RirekiY = 1;
            } 
            if($gameSystem._使用履歴[_MKataNo]._RArr.length <= _RirekiX){
                _RirekiX = $gameSystem._使用履歴[_MKataNo]._RArr.length - 1;
            }
            var _psX = 868 + (_RirekiX * 132); 
            var _psY = 529 + (_RirekiY * 85) + 19; 
            this.MKataSelMove(_psX , _psY);
            var _キャラNo = $gameSystem._使用履歴[_MKataNo]._CNo;
            this.KRirekiSetuDraw(_キャラNo , _No + 1, _psX - 32 , _psY - 111); 
        }
    }
    if (Input.isTriggered('menu') || TouchInput.isCancelled()) {
        this.DelPict(PN_KataWinBlack);
        this.DelPictSpan(PN_mKisoSetu , PN_mKisoTxt);
        this.PN_kCSelectH_Draw(255);
        this.MKataSelMove(545 + (_KSelectX * 180) , 143 + 90 + (_KSelectY * 120));
        _MKataSkip_flame = 5;
        _MKataLayer--;
        _RirekiFlg = false;
        _KPageSelFlg = false;
        _MenuCkCancel = 1;
        Menu_EditLayer = 2;
    }
    if(_okFlg){
        this.PlaySe("_Select");
        if(_RirekiFlg){
            _MKataLayer = 2;
            _MenuCkCancel = 2;
            D_Text_Cng_font = "Makinas"; 
            this.SetPict( PN_mKisoCk ,  MenuPicPath + "Kata/PN_mKisoCk" , 0 , 0);
            var _キャラNo = $gameSystem._使用履歴[_MKataNo]._CNo;
            var _SNo = _RirekiX + (_RirekiY * 2) + 1;
            if(_RirekiY > 0) _SNo++;
            this.SetPict( PN_mKisoSmn ,  MenuPicPath + "Kata/Kaiso/" + _キャラNo + "_" + _SNo , 582 , 182);
            this.SetPicStrC(PN_mKisoTxt, _履歴説明Txt, 24, 703,365);
            MKata_L2Sel = 0;
            this.MKataSelMove(548 + (MKata_L2Sel * 192) , 464);
            D_Text_Cng_font = ""; 
        }
    }
}
var _KataCBArr = [
    [528,428,150,46],
    [528 + 201,428,150,46]
];
var MKata_L2Sel = 0; 
var 回想Flg = false;
const CN_回想 = 400;
const CN_Mob回想 = 450;
var 回想EndFlg = false;
Game_Interpreter.prototype.MKataUpdate_L2 = function () {
    var _mvFlg = false;
    var _okFlg = false;
    var _CNo = overPicClickable( PN_mKisoCk , _KataCBArr);
    if(_CNo != -1 && MKata_L2Sel != _CNo) {
        MKata_L2Sel = _CNo;
        _mvFlg = true;
    }
    if(_CNo != -1 && TouchInput.isTriggered()) _okFlg = true;
    if (Input.isTriggered('left')){
        MKata_L2Sel = 0; _mvFlg = true;
    } 
    if (Input.isTriggered('right')){
        MKata_L2Sel = 1; _mvFlg = true;
    }
    if(_mvFlg){
        this.MKataSelMove(548 + (MKata_L2Sel * 192) , 464);
    }
    if (Input.isTriggered('ok')) _okFlg = true;
    var _canselFlg = false;
    if(_okFlg ){
        switch(MKata_L2Sel){
            case 0: 
                this.PlaySe("_Kettei");
                NaGCUpFlg = true; 
                _FImgPos._x = 0;
                _FImgPos._y = 0;
                回想Flg = true;
                if(_MobPageFlg){
                    回想キャラNo = (_KSelectY * 5) + _KSelectX;
                    this.SetCmnEventSc(CN_Mob回想); 
                } else {
                    this.SetCmnEventSc(CN_回想);
                }
                fuki_vflg = true; 
                break;
            case 1: 
                this.PlaySe("_Select_Card");
                _canselFlg = true;
                break;
        }
    }
    if (Input.isTriggered('menu') || TouchInput.isCancelled() || _canselFlg) {
        this.回想選択戻り();
        _MenuL2CancelCancel = true;
        _Wait_MenuL1 = 5;
        _Wait_MenuL2 = 5;
        Menu_EditLayer = 2;
    }
}
var _履歴説明Txt = "";
var 回想キャラNo = 0;
var 回想シーンNo = 0;
Game_Interpreter.prototype.KRirekiSetuDraw = function (_CNo , _SNo , _psX , _PsY) {
    D_Text_Cng_font = "Makinas"; 
    _履歴説明Txt = "";
    this.SetPict( PN_mKisoSetu , MenuPicPath + "Kata/PN_mKisoSetu" , _psX , _PsY , 255);
    for (var i = 0; i <= _履歴説明Arr.length - 1; i++) {
        if(_履歴説明Arr[i]._CNo == _CNo && _履歴説明Arr[i]._SNo == _SNo){
            var _Str = _履歴説明Arr[i]._Name;
            _履歴説明Txt = _Str;
            this.SetPicStrC( PN_mKisoSetu + 1 , _Str , 20 , _psX + 101 , _PsY + 14);
        }
    }
    回想キャラNo = _CNo;
    回想シーンNo = _SNo;
    D_Text_Cng_font = ""; 
}
Game_Interpreter.prototype._KRirekiView = function () {
    _KSelectCNo = 2 * _KSelectY + _KSelectX;
    var _vx = 614 + (_KSelectX * 143);
    var _vy = 187 + (_KSelectY * 121);
    if (!_KPageSelFlg) {
        this.SetPictC(PN_kCSelectH, MenuPicPath + "Kata/PN_kCSelectH", _vx, _vy + 3, 0);
    }
    this.MovePict(PN_kCSelectH, true, true, 15, 255);
    this.MKataChrView(); 
}
Game_Interpreter.prototype._KPageView = function () {
    var _vx = 521;
    var _vy = 177 + (94 * _KPageCNo) - 59;
    if(_MobPageFlg) _vy = 177 + (94 * 5) - 59;
    this.MKataView();
    this.SetPictR(PN_kCSelectH, MenuPicPath + "Kata/PN_PgSelectH", _vx, _vy, 255);
    this.MKataSelMove(_vx - 100 , _vy + 100);
}
Game_Interpreter.prototype.回想戻り処理 = function () {
    回想Flg = false;
    回想EndFlg = false;
    this.回想選択戻り();
    var args = new Array("on");
    this.pluginCommand("waitBlur", args);
}
Game_Interpreter.prototype.回想選択戻り = function () {
    this.DelPictSpan(PN_mKisoCk , PN_mKisoTxt);
    if(!_MobPageFlg){
        var _psX = 868 + (_RirekiX * 132); 
        var _psY = 529 + (_RirekiY * 85) + 19; 
        this.MKataSelMove(_psX , _psY);
        _MKataLayer = 1;
        _MenuCkCancel = 1;
    } else {
        _MKataSkip_flame = 5;
        this.MKataSelMove(545 + (_KSelectX * 180) , 143 + 90 + (_KSelectY * 120));
        _MKataLayer = 0;
        _MenuCkCancel = 1;
    }
}
var PN_TitleBack = 100;
var PN_TBackSelecter = PN_TitleBack + 1;
var _mTBackSelNo = 1;
var mTpos = new Pos2D(361,483);
var mTSaX = 397;
var _mTflame = 0;
Game_Interpreter.prototype.MTitleView = function () {
    this.SetPictFIn( PN_TitleBack , MenuPicPath + "PN_TitleBack" , 0 , 0 , 0 , 0 , 10);
    var _SetPsX = mTpos._x + (mTSaX * _mTBackSelNo);
    this.SetPictFInC( PN_TBackSelecter , MenuPicPath + "PN_TBackSelecter" , _SetPsX , mTpos._y , 0 , 0 , 10);
    _mTflame = 0;
}
var mTCMap = [
    [387,442,250,90],
    [786,442,250,90]
];
Game_Interpreter.prototype.MTitle_Update = function () {
    _mTflame++;
    if(_mTflame <= 10) return;
    var _okFlg = false;
    var _mvFlg = false;
    if (Input.isTriggered('left')){
        _mTBackSelNo = 0; _mvFlg = true;
    }
    if (Input.isTriggered('right')){
        _mTBackSelNo = 1; _mvFlg = true;
    }
    var _CNo = overPicClickable(PN_TitleBack , mTCMap);
    if(_CNo != -1){
        _mTBackSelNo = _CNo;
        _mvFlg = true;
        if(TouchInput.isTriggered()) _okFlg = true;
    }
    if (Input.isTriggered('ok')) _okFlg = true;
    if(_mvFlg) {
        var _SetPsX = mTpos._x + (mTSaX * _mTBackSelNo);
        this.MovePict(PN_TBackSelecter , _SetPsX , mTpos._y , 5);
    }
    if(_okFlg){
        switch(_mTBackSelNo){
            case 0:
                GameResetFlame = 1; 
                break;
            case 1:
                Menu_EditLayer = 1;
                _Wait_MenuL1 = 5;
                if(_MenuCkCancel > 0) return;
                this.MenuPicDelL2(); 
                break;
        }
    }
}
var MeneExitOkFlg = false;      
var MenuFlgSwich = false;       
var N_LoadSuccessFlg = false;   
var Menu_RclickStopFlg = false; 
var Nupu_MenuUpdate = Game_Interpreter.prototype.NUpdate;
Game_Interpreter.prototype.NUpdate = function () {
    if (N_LoadSuccessFlg) { 
        this.NupuLoadPicDel();
        N_LoadSuccessFlg = false;
    }
    Nupu_MenuUpdate.call(this);
    if (MenuFlgSwich) {
        if (MenuFlame == 0) {
            this.NupuMenuStart(); 
        }
        this.NupuMenuUpdate(); 
    } else {
        if (MeneExitOkFlg) { 
            MenuFlgSwich = false;
            this.NupuMenuEnd();
            MeneExitOkFlg = false; 
        }
    }
}
var MenuFlgSwich = false; 
var Menu_RclickStopFlg = false; 
(function () {
    Scene_Map.prototype.isMenuCalled = function () {
        if (Input.isTriggered('menu') || TouchInput.isCancelled()) {
            if ($gameSystem.isMenuEnabled()) { 
                if (MenuFlame == 0) {
                    MenuFlgSwich = true;
                }
            }
            if (MeneExitOkFlg && !Menu_RclickStopFlg) { 
                if (Menu_EditLayer <= 1) {
                    MenuFlgSwich = false;
                } else {
                    if(_MenuCkCancel > 0){
                        _MenuCkCancel--;
                    } else {
                        Menu_EditLayer--;
                    }
                }
            }
        }
        return false; 
    };
    Scene_Base.prototype.checkGameover = function () {
        if ($gameParty.isAllDead()) {
            //SceneManager.goto(Scene_Gameover);
            //$gameScreen.startFadeOut(30); //フェードアウトするぜ
            //$gameSwitches.setValue(switchId, true); //全滅したぜ
            //$gameParty.reviveBattleMembers(); //みんな生き返るぜ
        }
    };
})();
var Nupu_Game_Player_triggerAction = Game_Player.prototype.triggerAction;
Game_Player.prototype.triggerAction = function () {
    if (!MenuFlgSwich) { 
        Nupu_Game_Player_triggerAction.call(this);
    }
    return false;
};
