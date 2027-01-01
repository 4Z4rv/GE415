let _LngImgArr = [];
let Lng_FileSet = function(_FileName) {
    if(_LngImgArr.indexOf(_FileName) != -1) {
        if (LngMode == "en") _FileName += "_en";
        if (LngMode == "cn") _FileName += "_cn";
    }
    return _FileName;
}
let Nlng_SetPict = SetPict;
SetPict = function (PicNo, FileName, setx, sety, opi, mx, my, _blend) {
    FileName = Lng_FileSet(FileName);
    Nlng_SetPict.apply(this, arguments);
}
let Nlng_FileNameGet = _FileNameGet;
_FileNameGet = function(_Path){
    FileName = Lng_FileSet(_Path);
    Nlng_FileNameGet.apply(this, arguments);
    if(FileName.lastIndexOf("/") == -1) return FileName;
    return FileName.slice(FileName.lastIndexOf("/") + 1);
}
