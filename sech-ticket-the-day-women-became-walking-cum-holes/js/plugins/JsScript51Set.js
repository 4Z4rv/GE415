const _ttlStartCmn = 7; 
var _ttlFlame = 0;      
var _ttlBtnSelect = 0;  
var tbPos = new Pos2D(720, 484); 
var BefSaveNo = -1; 
const _btnsa = 70;  
Game_Interpreter.prototype.NTitleUpdate = function () {
    if (_ttlFlame == 0) {
        BefSaveNo = $gameVariables.value(VN_BefSaveNo) - 1; 
        _ttlBtnSelect = 0;
        $gamePlayer.setTransparent(true); 
        this.SetPict(PN_Tback, TitlePicPath + "T_back", 0, 0, 255);
        this.SetPict(PN_TTBbar + 0, TitlePicPath + "T_bbar", 0, -75, 255);
        this.MovePict(PN_TTBbar + 0, 0, 0, 30, 255);
        this.SetPict(PN_TTBbar + 1, TitlePicPath + "T_bbar", 0, Graphics.height, 255);
        this.MovePict(PN_TTBbar + 1, 0, Graphics.height - 75, 30, 255);
    }
    if (_ttlFlame == 15) {
        var _LogoImg = "T_Title";
        if(_体験版Flg) _LogoImg = "T_Title_Tkb";
        if(DbgFlg) _LogoImg = "T_Title_Dbg";
        this.SetPict(PN_TTitle, TitlePicPath + _LogoImg, 0, -15, 0);
        this.MovePict(PN_TTitle, 0, 0, 75, 255);
        this.SetPictC(PN_TSel, TitlePicPath + "T_Selecter", tbPos._x - 15, tbPos._y, 0);
        this.MovePict(PN_TSel, tbPos._x, tbPos._y, 45, 255);
    }
    if (_ttlFlame == 30) {
        this.SetPictC(PN_TBtn + 0, TitlePicPath + "T_Btn1a", tbPos._x, tbPos._y + (0 * _btnsa), 0);
        this.MovePict(PN_TBtn + 0, tbPos._x, tbPos._y + (0 * _btnsa), 30, 255);
        this.SetPictC(PN_TBtn + 1, TitlePicPath + "T_Btn2a", tbPos._x, tbPos._y + (1 * _btnsa), 0);
        if (BefSaveNo >= 0) {
            this.MovePict(PN_TBtn + 1, tbPos._x, tbPos._y + (1 * _btnsa), 30, 255);
        } else {
            this.MovePict(PN_TBtn + 1, tbPos._x, tbPos._y + (1 * _btnsa), 30, 100);
        }
        this.SetPictC(PN_TBtn + 2, TitlePicPath + "T_Btn3a", tbPos._x, tbPos._y + (2 * _btnsa), 0);
        this.MovePict(PN_TBtn + 2, tbPos._x, tbPos._y + (2 * _btnsa), 30, 255);
        var _BtnStr = "T_Btn4a";
        if(LngMode == "en") _BtnStr = "T_Btn4a_en";
        if(LngMode == "cn") _BtnStr = "T_Btn4a_cn";
        this.SetPictC(PN_TBtn + 3, TitlePicPath + _BtnStr , tbPos._x, tbPos._y + (3 * _btnsa), 0);
        this.MovePict(PN_TBtn + 3, tbPos._x, tbPos._y + (3 * _btnsa), 30, 255);
    }
    if (_ttlFlame >= 60) { 
        this.NTitleKeyUpdate();
    }
    _ttlFlame++;
};
var _TitleMode = 0; 
var _BefSelNo = 0;
var _Ttl_layer = 1;
Game_Interpreter.prototype.NTitleKeyUpdate = function () {
    switch (_Ttl_layer) {
        case 1:
            this.NTitle_L1_Update();
            break;
        case 2:
            this.NTitle_L2_Update();
            break;
        case 3:
            this.NTitle_L3_Update();
            break;
    }
};
Game_Interpreter.prototype.NTitle_L1_Update = function () {
    if (Input.isTriggered('up')) {
        this.PlaySe("_Select");
        _ttlBtnSelect--;
        if (BefSaveNo <= -1 && _ttlBtnSelect == 1) _ttlBtnSelect--; 
    }
    if (Input.isTriggered('down')) {
        this.PlaySe("_Select");
        _ttlBtnSelect++;
        if (BefSaveNo <= -1 && _ttlBtnSelect == 1) _ttlBtnSelect++; 
    }
    if (Input.isTriggered('ok')) { 
        this.PlaySe("_Menu_Open");
        this.NttlOkkey();
    }
    if (_ttlBtnSelect < 0) _ttlBtnSelect = 3;
    if (_ttlBtnSelect > 3) _ttlBtnSelect = 0;
    var _TcPicArr = [];
    _TcPicArr.push(PN_TBtn + 0);
    if (BefSaveNo != -1) _TcPicArr.push(PN_TBtn + 1); 
    _TcPicArr.push(PN_TBtn + 2);
    _TcPicArr.push(PN_TBtn + 3);
    var _ckNo = overPointerCkArr(_TcPicArr);
    if (_ckNo != -1) {
        _ttlBtnSelect = _ckNo - PN_TBtn;
        if (TouchInput.isPressed()) this.NttlOkkey();
    }
    if (_BefSelNo != _ttlBtnSelect) {
        this.MovePict(PN_TSel, tbPos._x, tbPos._y + (_ttlBtnSelect * _btnsa), 3, 255);
        _BefSelNo = _ttlBtnSelect;
    }
}
var TitleStartFlg = false;
Game_Interpreter.prototype.NttlOkkey = function () {
    if (TitleStartFlg) return;
    TitleVFlg = true;
    switch (_ttlBtnSelect) {
        case 0: 
            this.SetCmnEvent(_ttlStartCmn);
            TitleStartFlg = true;
            break;
        case 1: 
            _Ttl_layer = 2;
            _ckNo = -1;
            _sHSelNo = 0;
            this.MSaveView(true);
            break;
        case 2: 
            this.MOptiView(true);
            _Ttl_layer = 2;
            break;
        case 3: 
            this.NTitle_L3_Cng();
            _Ttl_layer = 3;
            break;
    }
}
Game_Interpreter.prototype.NTitle_L2_Update = function () {
    switch (_ttlBtnSelect){
        case 1:
            this.MSaveUpdate();
            break;
        case 2:
            this.MOptiUpdate();
            break;
        case 3:
            this.MKataUpdate();
            break;
    }
    if (Input.isTriggered('menu') || TouchInput.isCancelled()) {
        _Ttl_layer = 1;
        this.MenuPicDelL2(); 
    }
}
var _LngSelNo = 0;
Game_Interpreter.prototype.NTitle_L3_Cng = function () {
    _LngSelNo = 0;
    if(LngMode == "en") _LngSelNo = 1;
    if(LngMode == "cn") _LngSelNo = 2;
    this.SetPictFIn( PN_TrnBack , TitlePicPath + "PN_TrnBack" , 0 , 0 , 0 , 0 , 10 , 255);
    var _setOpi = 255;
    _LngSelNo == 0 ? _setOpi = 255 : _setOpi = 180;
    this.SetPictFIn( PN_TrnBtn + 0 , TitlePicPath + "PN_TrnBtn1" , 604 , 264 + 81 * 0 , 0 , 0 , 10 , _setOpi);
    _LngSelNo == 1 ? _setOpi = 255 : _setOpi = 180;
    this.SetPictFIn( PN_TrnBtn + 1 , TitlePicPath + "PN_TrnBtn2" , 604 , 264 + 81 * 1 , 0 , 0 , 10 , _setOpi);
    _LngSelNo == 2 ? _setOpi = 255 : _setOpi = 180;
    this.SetPictFIn( PN_TrnBtn + 2 , TitlePicPath + "PN_TrnBtn3" , 604 , 264 + 81 * 2 , 0 , 0 , 10 , _setOpi);
    this.SetPictFIn( PN_TrnBtn_Sel , TitlePicPath + "PN_TrnBtn_Sel" , 604 , 264 + 81 * _LngSelNo , 0 , 0 , 10 , 255);
}
Game_Interpreter.prototype.NTitle_L3_Update = function () {
    var _mvflg = false;
    var _okflg = false;
    if (Input.isTriggered('up')) {
        this.PlaySe("_Select");
        _LngSelNo--; _mvflg = true;
    }
    if (Input.isTriggered('down')) {
        this.PlaySe("_Select");
        _LngSelNo++; _mvflg = true;
    }
    if(_LngSelNo < 0) _LngSelNo = 2;
    if(_LngSelNo > 2) _LngSelNo = 0;
    var _CkNo = overPointerCkArr([PN_TrnBtn + 0 , PN_TrnBtn + 1 , PN_TrnBtn + 2]);
    if(_CkNo != -1){
        _CkNo -= PN_TrnBtn;
        if(_LngSelNo != _CkNo){
            _LngSelNo = _CkNo; _mvflg = true;
        } 
        if (TouchInput.isPressed()) _okflg = true;
    }
    if (Input.isTriggered('ok')) _okflg = true;
    if(_mvflg) {
        this.MovePict(PN_TrnBtn_Sel , 604 , 264 + 81 * _LngSelNo , 5);
    }
    if (_okflg) { 
        var _CngLngStr = "jp";
        if(_LngSelNo == 1) _CngLngStr = "en";
        if(_LngSelNo == 2) _CngLngStr = "cn";
        if(LngMode == _CngLngStr) return;
        this.PlaySe("_Menu_Open");
        var fs = require('fs');
        var stream = fs.createWriteStream("lng.txt");
        stream.write(_CngLngStr, 'utf-8');
        stream.end("");
        LngMode = _CngLngStr;
        GameResetFlame = 1; 
    }
    if (Input.isTriggered('menu') || TouchInput.isCancelled()) {
        _Ttl_layer = 1;
        this.MenuPicDelL3(); 
    }
}
Game_Interpreter.prototype.MenuPicDelL3 = function () {
    this.DelPictArr([PN_TrnBack , PN_TrnBtn + 0 , PN_TrnBtn + 1 , PN_TrnBtn + 2 , PN_TrnBtn_Sel]);
}
Game_Interpreter.prototype.TttlDelPic = function () {
    var _DelArr = [PN_Tback, PN_TTBbar, PN_TTitle, PN_TSel];
    _DelArr.push(PN_TBtn + 0);
    _DelArr.push(PN_TBtn + 1);
    _DelArr.push(PN_TBtn + 2);
    _DelArr.push(PN_TBtn + 3);
    this.DelPictArr(_DelArr);
}
