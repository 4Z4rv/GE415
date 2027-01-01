/*:ja
 * @plugindesc 
 */
var DbgFlg = false;          
var _体験版Flg = false;     
const DbgPNo = [];          
const MouseMukoFlame = 180; 
const VN_BefSaveNo = 49;    
const VN_SaveStr = 50;      
const VN_SaveZure = 51;     
const SW_体験版クリア = 280;
const SW_Ending = 12;
const SW_YakanLFlg = 278
const VoiceMuteSwNo = 11; 
const MasterVolVarNo = 44; 
const VoiceVolVarNo = 45; 
const F_MasterVol = 70; 
const F_BGMVol = 70;    
const F_SEVol = 70;     
const F_VoiceVol = 70;  
utakata.CommonSaveManager._targetSwitchList = [VoiceMuteSwNo , SW_体験版クリア , SW_Ending , SW_YakanLFlg];  
utakata.CommonSaveManager._targetVariableList = [MasterVolVarNo, VoiceVolVarNo, VN_BefSaveNo, VN_SaveStr , VN_SaveZure]; 
const N_Ptcls = [
["Antena_1","---",""]
,["TameAtk","character","溜め攻撃準備"]
,["Ticket_Make","character","チケット作竜"]
];
const N_PtcSe = [
["File_Name",5,"audio"]
,["C_RaviCrg",15,"battle_filed"]
];
Window_Base.prototype.standardFontFace = function() {
    if (LngMode == "cn" || LngMode == "tc") {
        return 'GameFont_CN';
    } else {
        return 'GameFont';
    }
};
Game_System.prototype.initMessageFontSettings = function() {
    if (LngMode == "cn" || LngMode == "tc") {
        this._msgFontName = 'GameFont_CN';
    } else {
        this._msgFontName = 'GameFont';
    }
    this._msgFontSize = Yanfly.Param.MSGFontSize;
    this._msgFontOutline = Yanfly.Param.MSGFontOutline;
};
