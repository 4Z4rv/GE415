class FuckData {
    constructor(_CNo, _Name, _Data, _Hint) {
        this._CNo = _CNo;       
        this._Name = _Name;     
        this._Data = _Data;     
        this._Hint = _Hint;     
        this._UseDataArr = [];  
        this._fuckCnt = 0;  
    }
};
var NM_Save_Ini = Game_System.prototype.initialize;
Game_System.prototype.initialize = function () {
    NM_Save_Ini.call(this);
    this.FuckDataArr = []; 
    this.FuckDataArr.push(new FuckData("キツめギャル",
        "テストテストテストテスト\nテストテストテストテスト",
        "コンビニによく現れるらしい。"));
    this.FuckDataArr.push(new FuckData("巴 まどか",
        "テストテストテストテスト\nテストテストテストテスト",
        "近くのコンビニでバイトしているらしい"));
    this.FuckDataArr.push(new FuckData("陸上子（俊子）",
        "テストテストテストテスト\nテストテストテストテスト",
        "近くの公園で休憩をしている事があるらしい"));
    this.FuckDataArr.push(new FuckData("ヤンキー（いおり",
        "テストテストテストテスト\nテストテストテストテスト",
        "近くの公園で休憩をしている事があるらしい"));
    this.FuckDataArr.push(new FuckData("ちえちゃん",
        "テストテストテストテスト\nテストテストテストテスト",
        "近くの公園で休憩をしている事があるらしい"));
    this.FuckDataArr.push(new FuckData("社会人",
        "テストテストテストテスト\nテストテストテストテスト",
        "近くの公園で休憩をしている事があるらしい"));
};
