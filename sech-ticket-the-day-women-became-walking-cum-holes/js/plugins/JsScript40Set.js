var NC_SaveValue = Game_System.prototype.initialize;
Game_System.prototype.initialize = function () {
    NC_SaveValue.call(this);
    this._FuckList = []; 
    if(LngMode == "en") _履歴説明Arr = _履歴説明Arr_En;
    if(LngMode == "cn") _履歴説明Arr = _履歴説明Arr_Cn;
};
Game_Interpreter.prototype.FuckListAdd = function(_No , _記録No) {
    var _記録No = typeof _記録No !== 'undefined' ? _記録No : 1;
    if($gameSystem._FuckList.indexOf(_No) == -1){
        $gameSystem._FuckList.push(_No);
        var _SetUse = new _UseRrk(_No,[],1)
        $gameSystem._使用履歴.push(_SetUse);
    }
    for (var i = 0; i <= $gameSystem._使用履歴.length - 1; i++) {
        if($gameSystem._使用履歴[i]._CNo == _No){
            if($gameSystem._使用履歴[i]._RArr.indexOf(_記録No) == -1){
                for (var j = 0; j <= _履歴説明Arr.length - 1; j++) {
                    if(_No == _履歴説明Arr[j]._CNo && _記録No == _履歴説明Arr[j]._SNo) {
                        $gameSystem._使用履歴[i]._RArr.push(_記録No);
                    }
                }
            }
        }
    }
    this.Fuck_情報開示(_No , _記録No);
    this.SetCmnEvent(CN_FuckAfCk);
}
Game_Interpreter.prototype.Fuck_情報開示 = function(_No , _開示情報No){
    var CkStrArr = [];
    for (var i = 0; i <= $gameSystem._使用履歴.length - 1; i++) {
        if($gameSystem._使用履歴[i]._CNo == _No){
            for (var j = 0; j <= RirekiArr.length - 1; j++) {
                if(RirekiArr[j][1] == _No) {
                    switch(_開示情報No){
                        case 1:
                            CkStrArr = RirekiArr[j][3];
                            break;
                        case 2:
                            CkStrArr = RirekiArr[j][5];
                            break;
                        case 3:
                            CkStrArr = RirekiArr[j][6];
                            break;
                    }
                    break; 
                }
            }
            var _CkStr = "";
            for (var j = 0; j <= CkStrArr.length - 1; j++) {
                _CkStr += CkStrArr[j];
            }
            if(_CkStr.replace(" " , "").replace("　" , "") != ""){
                $gameSystem._使用履歴[i]._JoFlg[_開示情報No - 1] = true;
            }
            break; 
        }
    }
}
const VN_StoryNo = 1; 
const VN_シルバー進行度No = 4; 
const VN_ゴールド進行度No = 5; 
const VN_エンディング進行度No = 6; 
const VN_Yobi = 10;     
const VN_Day = 22;   
const VN_FuckChr = 23;  
const VN_CardRank = 24; 
const SW_夜間 = 7;
const SW_アンテナ外 = 16; 
const SW_シルバー会員 = 29; 
const SW_ゴールド会員 = 30; 
const CN_FuckAfCk = 1;
const FkCharaCnt = 35; 
const TitlePicPath = "pictures/Title/"; 
const MenuPicPath = "pictures/Menu/";   
const CataPicPath = "pictures/H_Scene/Catalog/";   
const ADV_PicPath = "pictures/ADV/"; 
const PN_Tback = 2;     
const PN_KisoBlack = 2; 
const PN_AdvHaike = 3; 
const PN_AdvBack = PN_AdvHaike + 1; 
const PN_TTBbar = 10;   
const PN_TTitle = 15;   
const PN_TSel = 25;     
const PN_TBtn = PN_TSel + 1;     
const PN_TrnBack = PN_TBtn + 4;  
const PN_TrnBtn = PN_TrnBack + 1;   
const PN_TrnBtn_Sel = PN_TrnBtn + 4;    
const PN_TFiction = 50; 
const PN_TalkBack = 10; 
const PN_HScene = 35;   
const PN_UnderBlack = 40;
const PN_TEnsyutu = 260;    
const PN_Ensyutu = 270; 
const PN_Staff = PN_Ensyutu + 1; 
const PN_Fuki = 280;    
const PN_MBase = 49;   
const PN_MBbar = PN_MBase + 1; 
const PN_mPoint = 53;    
const PN_mPChara = PN_mPoint + 1; 
const PN_CardSelTxt  = PN_mPChara + 21; 
const PN_LeftCardBtn  = PN_CardSelTxt + 1; 
const PN_RightCardBtn  = PN_LeftCardBtn + 1; 
const PN_KakusiP  = PN_RightCardBtn + 1; 
const PN_MSelect = 83 
const PN_MBtn = PN_MSelect + 1;     
const PN_MTkt = PN_MBtn + 4;        
const PN_AntnOn = PN_MTkt + 5;      
const PN_YrTxt = PN_AntnOn + 1;     
const PN_DayTxt = PN_YrTxt + 2;     
const PN_MBase_2 = 99;              
const PN_ML2Base = 100;             
const PN_mSSelect = PN_ML2Base;     
const PN_mSBar = PN_mSSelect + 1;   
const PN_mSBase = PN_mSBar + 1;     
const PN_Save_RClick = 133;         
const PN_MoSel = PN_ML2Base;        
const PN_MOBase = PN_MoSel + 1;     
const PN_MOBar = PN_MOBase + 1;     
const PN_MOTxt = PN_MOBar + 6;      
const PN_MOoffTxt = PN_MOTxt + 4;   
const PN_mkPg = PN_ML2Base + 2;     
const PN_mkBase = PN_mkPg + 10;     
const PN_mkBox = PN_mkBase + 1;     
const PN_mkCBtn = PN_mkBox + 1;     
const PN_kCSelectH = 145;           
const PN_mkCWin = 150;              
const PN_mkPhoto = PN_mkCWin + 1;   
const PN_mkNameTxt = PN_mkPhoto + 1; 
const PN_mkStTxt = PN_mkNameTxt + 1; 
const PN_mkRrkTxt = PN_mkStTxt + 8; 
const PN_mkRBajji = PN_mkRrkTxt + 15; 
const PN_mkJoBtn = PN_mkRBajji + 1;
const PN_KataWinBlack = PN_mkJoBtn + 3; 
const PN_mKisPic = PN_KataWinBlack + 1; 
const PN_mKisoSetu = PN_mKisPic + 7;    
const PN_mKisoCk = PN_mKisoSetu + 2;    
const PN_mKisoSmn = PN_mKisoCk + 1;     
const PN_mKisoTxt = PN_mKisoSmn + 1;    
const PN_KataNoDisp = 195;
const PN_mSelCrl = 200; 
_LngImgArr.push("AutoBtn");
_LngImgArr.push("Map_Off");
_LngImgArr.push("Map_On");
_LngImgArr.push(MenuPicPath + "M_Btn1");
_LngImgArr.push(MenuPicPath + "M_Btn2");
_LngImgArr.push(MenuPicPath + "M_Btn3");
_LngImgArr.push(MenuPicPath + "M_Btn4");
_LngImgArr.push(MenuPicPath + "PN_CardSelTxt");
_LngImgArr.push(MenuPicPath + "PN_TitleBack");
_LngImgArr.push(MenuPicPath + "Kata/PN_mkBase");
_LngImgArr.push(MenuPicPath + "Kata/PN_mbBase");
_LngImgArr.push(MenuPicPath + "Kata/PN_mbBase_2");
_LngImgArr.push(MenuPicPath + "Kata/PN_mKisoCk");
_LngImgArr.push(MenuPicPath + "Kata/PN_mkCWin");
_LngImgArr.push(MenuPicPath + "M_Base");
_LngImgArr.push(MenuPicPath + "Kata/jBtn_1");
_LngImgArr.push(MenuPicPath + "Kata/jBtn_1b");
_LngImgArr.push(MenuPicPath + "Kata/jBtn_2");
_LngImgArr.push(MenuPicPath + "Kata/jBtn_2b");
_LngImgArr.push(MenuPicPath + "Kata/jBtn_3");
_LngImgArr.push(MenuPicPath + "Kata/jBtn_3b");
_LngImgArr.push(MenuPicPath + "Kata/PN_KataWinBlack");
_LngImgArr.push(MenuPicPath + "Kata/M_Base");
_LngImgArr.push(MenuPicPath + "Kata/PN_KataNoDisp");
_LngImgArr.push(MenuPicPath + "Save/PN_Save_RClick");
_LngImgArr.push(MenuPicPath + "Opt/M_Opt");
_LngImgArr.push(MenuPicPath + "Point/PN_mPoint");
_LngImgArr.push(MenuPicPath + "Point/PN_mPoint_0");
_LngImgArr.push(MenuPicPath + "Point/PN_mPoint_2");
_LngImgArr.push(MenuPicPath + "Point/PN_mPoint_3");
_LngImgArr.push(TitlePicPath + "T_Title");
_LngImgArr.push(TitlePicPath + "T_Btn1a");
_LngImgArr.push(TitlePicPath + "T_Btn2a");
_LngImgArr.push(TitlePicPath + "T_Btn2b");
_LngImgArr.push(TitlePicPath + "T_Btn3a");
_LngImgArr.push(TitlePicPath + "T_Btn4a");
_LngImgArr.push("pictures/self/self_1");
_LngImgArr.push("pictures/self/self_2");
_LngImgArr.push("pictures/self/self_3");
_LngImgArr.push("PN_TFiction");
