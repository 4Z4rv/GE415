/*:ja
 * @plugindesc 
 */
let PL_direction = 0;   
let PL_realX = 0;   
let PL_realY = 0;   
let PL_MouseX = 0;  
let PL_MouseY = 0;  
class Pos2D {
    constructor(_setposx ,_setposy) {
        this._x = _setposx;
        this._y = _setposy;
    }
}
let Pos2DSaGet = function(_Pos1 , _Pos2){
    let _SaX = Math.abs(_Pos1._x - _Pos2._x);
    let _SaY = Math.abs(_Pos1._y - _Pos2._y);
    return _SaX + _SaY;
}
let NUpdateFlame = 0; 
let Bef_PL_MouseX = 0; let Bef_PL_MouseY = 0;
let MouseStopFlame = 0; 
Game_Interpreter.prototype.NUpdate = function () {
    PL_direction = this.character(-1)._direction;
    PL_realX = this.character(-1)._realX;
    PL_realY = this.character(-1)._realY;
    PL_MouseX = TouchInput.mouseX;
    PL_MouseY = TouchInput.mouseY;
    if (PL_MouseX == Bef_PL_MouseX && PL_MouseY == Bef_PL_MouseY) {
        MouseStopFlame++; 
    } else {
        Bef_PL_MouseX = PL_MouseX;
        Bef_PL_MouseY = PL_MouseY;
        MouseStopFlame = 0;
    }
    NUpdateFlame++;
}
let NBB_performTransfer = Game_Player.prototype.performTransfer;
Game_Player.prototype.performTransfer = function () {
    NBB_performTransfer.call(this);
    NUpdateFlame = 0;
}
let NBB_Flame = 0;
let _NBB_Game_Screen_update = Game_Screen.prototype.update;
Game_Screen.prototype.update = function () {
    _NBB_Game_Screen_update.call(this);
    NBB_Flame++;
};
let _Nsprite_Skip = false;
Game_Interpreter.prototype.NUpdateSc = function () {
    try {
        if(!_Nsprite_Skip){
            this.spCmp_Update();
        }
    } catch(e) {
        console.log("_Nsprite_Skip:Err");
        _Nsprite_Skip = true;
    }
}
let NBB_Flame_ck = 0;
let Nupu_Base_update = Game_Interpreter.prototype.update;
Game_Interpreter.prototype.update = function () {
    Nupu_Base_update.call(this);
    if (NBB_Flame_ck != NBB_Flame){
        this.NUpdateSc(); 
        NBB_Flame_ck = NBB_Flame;
    }
    if (!MapInterpreterFlg) return; 
    this.NUpdate(); 
}
let MapInterpreterFlg = false;
let NupuBase_Game_Map_updateInterpreter = Game_Map.prototype.updateInterpreter;
Game_Map.prototype.updateInterpreter = function () {
    MapInterpreterFlg = true;
    NupuBase_Game_Map_updateInterpreter.call(this);
    MapInterpreterFlg = false;
}
let Nupu_Base_reserveTransfer = Game_Player.prototype.reserveTransfer;
Game_Player.prototype.reserveTransfer = function (mapId, x, y, d, fadeType) {
    Nupu_Base_reserveTransfer.call(this, mapId, x, y, d, fadeType);
    NUpdateFlame = 0; 
};
let CopyArr = function (_copyArr) {
    return _copyArr.slice(0 , _copyArr.length);
};
let ShuffleArr = function (_SetArr) {
    for (let i = _SetArr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let tmp = _SetArr[i];
        _SetArr[i] = _SetArr[j];
        _SetArr[j] = tmp;
    }
}
function ArrGetRandData(arrayData) {
    let arrayIndex = Math.floor(Math.random() * arrayData.length);
    return arrayData[arrayIndex];
}
function ArrGetRandArr(arrayData, count) {
    count = count || 1;
    let result = [];
    for (let i = 0; i < count; i++) {
        let arrayIndex = Math.floor(Math.random() * arrayData.length);
        result[i] = arrayData[arrayIndex];
        arrayData.splice(arrayIndex, 1);
    }
    return result;
}
Game_Interpreter.prototype.SetCmnEvent = function (CmnNo) {
    //$gameTemp.reserveCommonEvent(CmnNo);
    try {
        this.setupChild($dataCommonEvents[CmnNo].list, 0);
    }catch(ex){
        console.log("SetCmnEvent:Err");
    }
};
Game_Interpreter.prototype.SetCmnEventSc = function (CmnNo) {
    try {
        $gameTemp.reserveCommonEvent(CmnNo);
    } catch (ex) {
        console.log("SetCmnEventSc:Err");
    }
};
Game_Interpreter.prototype.LblJump = function (LblName) {
    for (let i = 0; i < this._list.length; i++) {
        if (this._list[i].parameters[0] == LblName) {
            this.jumpTo(i)
        }
    }
};
//■指定した文字(seq)の文字位置を調べる■■■■■
let counter = function (str, seq) {
    try {
        return str.split(seq).length - 1;
    } catch (e) { return -1; }
};
function isNumber(numVal) {
    let pattern = /^[-]?([1-9]\d*|0)(\.\d+)?$/;
    return pattern.test(numVal);
}
(function () {
    'use strict';
    let _TouchInput__onMouseMove = TouchInput._onMouseMove;
    TouchInput._onMouseMove = function (event) {
        _TouchInput__onMouseMove.apply(this, arguments);
        this.mouseX = Graphics.pageToCanvasX(event.pageX);
        this.mouseY = Graphics.pageToCanvasY(event.pageY);
    };
})();
TouchInput._onWheel = function (event) {
    try {
        this._events.wheelX += event.deltaX;
        this._events.wheelY += event.deltaY;
        //event.preventDefault();
    } catch(e) {
        console.log(e);
    }
};
Game_Interpreter.prototype.SetVN_Arr = function(_Arr , _Var) {
    for (let i = 0; i <= _Arr.length - 1; i++) {
        $gameVariables.setValue(_Arr[i] ,_Var)
    }
}
Game_Interpreter.prototype.SetVN_Span = function(_StartVn , _EndVn , _Var) {
    for (let i = _StartVn; i <= _EndVn; i++) {
        $gameVariables.setValue(i ,_Var)
    }
}
class N_Func {
    constructor(_Siki , _Func) {
        this._Siki = _Siki;
        this._Func = _Func;
    }
}
let RPG_NFunc_Function = function (_script) {
    let _Func = new Function("_ck_this" , _script.replace(/this./g, '_ck_this.'));
    let _NFunc = new N_Func(_script , _Func);
    return _NFunc;
}
let RPG_NFunc_Return = function (_script) {
    let _Func = new Function("_ck_this" , "return " + _script.replace(/this./g, '_ck_this.'));
    let _NFunc = new N_Func(_script , _Func);
    return _NFunc;
}
let _Cmd355_FuncArr = []; 
Game_Interpreter.prototype.command355 = function() {
    let script = this.currentCommand().parameters[0] + '\n';
    while (this.nextEventCode() === 655) {
        this._index++;
        script += this.currentCommand().parameters[0] + '\n';
    }
    try {
        for (let i = 0; i <= _Cmd355_FuncArr.length - 1; i++) {
            if(_Cmd355_FuncArr[i]._Siki == script) {
                _Cmd355_FuncArr[i]._Func(this);
                _Cmd355_FuncArr.unshift(_Cmd355_FuncArr[i]);
                _Cmd355_FuncArr.splice(i + 1 , 1);
                return true;
            }
        }
        let _NFunc = RPG_NFunc_Function(script)
        _NFunc._Func(this);
        _Cmd355_FuncArr.unshift(_NFunc);
    } catch (e) {
        Yanfly.Util.displayError(e, script, 'SCRIPT CALL ERROR');
    }
    return true;
};
let _Cmd122_FuncArr = []; 
Yanfly.Core.Game_Interpreter_command122 = Game_Interpreter.prototype.command122;
Game_Interpreter.prototype.command122 = function() {
    switch (this._params[3]) {
        case 4:  
            let value = 0;
            let code = this._params[4];
            try {
                //eval(script); //nupu::evalを使うとメモリに残り続けるため対応
                let _AddFlg = true;
                for (let i = 0; i <= _Cmd122_FuncArr.length - 1; i++) {
                    if(_Cmd122_FuncArr[i]._Siki == code) {
                        value = _Cmd122_FuncArr[i]._Func(this);
                        _Cmd122_FuncArr.unshift(_Cmd122_FuncArr[i]);
                        _Cmd122_FuncArr.splice(i + 1 , 1);
                        _AddFlg = false;
                    }
                }
                if(_AddFlg){
                    let _NFunc = RPG_NFunc_Return(code)
                    _Cmd122_FuncArr.unshift(_NFunc);
                    value = _NFunc._Func(this);
                }
            } catch (e) {
                Yanfly.Util.displayError(e, code, 'CONTROL VARIABLE SCRIPT ERROR');
            }
            for (let i = this._params[0]; i <= this._params[1]; i++) {
                this.operateVariable(i, this._params[2], value);
            }
            return true;
    }
    return Yanfly.Core.Game_Interpreter_command122.call(this);
};
let _MoveCmd_FuncArr = []; 
Yanfly.Core.Game_Character_processMoveCommand = Game_Character.prototype.processMoveCommand;
Game_Character.prototype.processMoveCommand = function(command) {
    let gc = Game_Character;
    let params = command.parameters;
    switch (command.code) {
        case gc.ROUTE_SCRIPT:
            try {
                let code = params[0];
                //eval(script); //nupu::evalを使うとメモリに残り続けるため対応
                let _AddFlg = true;
                for (let i = 0; i <= _MoveCmd_FuncArr.length - 1; i++) {
                    if(_MoveCmd_FuncArr[i]._Siki == code) {
                        value = _MoveCmd_FuncArr[i]._Func(this);
                        _MoveCmd_FuncArr.unshift(_MoveCmd_FuncArr[i]);
                        _MoveCmd_FuncArr.splice(i + 1 , 1);
                        _AddFlg = false;
                    }
                }
                if(_AddFlg){
                    let _NFunc = RPG_NFunc_Function(code)
                    _MoveCmd_FuncArr.unshift(_NFunc);
                    value = _NFunc._Func(this);
                }
            } catch (e) {
                Yanfly.Util.displayError(e, params[0], 'MOVE ROUTE SCRIPT ERROR');
            }
            return;
    }
    return Yanfly.Core.Game_Character_processMoveCommand.call(this, command);
};
//使用方法 this.N_Plgin([プラグインコマンドをカンマ区切り])
Game_Interpreter.prototype.N_Plgin = function (_CmndStr,_PlginArr) {
    let args = [];
    for (let i = 0; i <= _PlginArr.length - 1; i++) {
        args.push(String(_PlginArr[i]));
    }
    this.pluginCommand(String(_CmndStr), args);
}
let MetaChecker = function (_Obj, _metaStr, _undefineVal) {
    _undefineVal = typeof _undefineVal !== 'undefined' ? _undefineVal : "";
    try {
        if (_Obj.meta[_metaStr] == undefined) return _undefineVal;
        return _Obj.meta[_metaStr];
    }catch(ex){
        return _undefineVal;
    }
}
let factorial = function(_Var , _回数){
    _RtnVar = _Var;
    for (let i = 0; i <= _回数 - 1; i++) {
        _RtnVar *= _Var;
    }
    return _RtnVar;
}
let _以降文字削除 = function(_RtnStr , _ckStr) {
    let _Str = _RtnStr.split(_ckStr)[0];
    return _Str;
}
let EventMetaGet = function (_EvID, _Tag, _undefineVal) {
    _undefineVal = typeof _undefineVal !== 'undefined' ? _undefineVal : "";
    if ($dataMap.events[_EvID].meta[_Tag] == undefined) {
        return _undefineVal;
    }
    return $dataMap.events[_EvID].meta[_Tag];
}
let _NB_isNearTheScreen = Game_CharacterBase.prototype.isNearTheScreen;
Game_CharacterBase.prototype.isNearTheScreen = function() {
    if(this._customResource == 'Parallax') return true; 
    return _NB_isNearTheScreen.call(this);
}
/*---------------------------------------------------------------------------*
 * 2019/09/26 kido
 * Ver.1.0 古いPCでフィルタすると画面が拡大するのを抑止
 *---------------------------------------------------------------------------*/
Sprite.voidFilter.padding = 0;
