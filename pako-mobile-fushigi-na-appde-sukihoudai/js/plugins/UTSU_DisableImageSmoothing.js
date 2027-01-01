//=============================================================================
// UTSU_DisableImageSmoothing.js
// ----------------------------------------------------------------------------
// Copyright (c) 2020 Utsuda Shinou
// This software is released under the MIT License.
// http://opensource.org/licenses/mit-license.php
// ----------------------------------------------------------------------------
// Version
// 1.0.0 2020/02/17 Release
// ----------------------------------------------------------------------------
// [GitHub] : https://github.com/utsudashinou
//=============================================================================


(function() {
  'use strict';

  var _ImageManager_loadTileset = ImageManager.loadTileset;
  ImageManager.loadTileset = function(filename) {
    var bitmap = _ImageManager_loadTileset.call(this, filename);
    bitmap.smooth = false;
    return bitmap;
  };

  var _ImageManager_loadCharacter = ImageManager.loadCharacter;
  ImageManager.loadCharacter = function(filename) {
    var bitmap = _ImageManager_loadCharacter.call(this, filename);
    bitmap.smooth = false;
    return bitmap;
  };

  var _Bitmap__updateScaleMode = Bitmap.prototype._updateScaleMode;
  Bitmap.prototype._updateScaleMode = function() {
    _Bitmap__updateScaleMode.call(this);
    if (this._baseTexture && this._smooth === false) {
      this._baseTexture.scaleMode = PIXI.SCALE_MODES.NEAREST;
    }
  };

}());