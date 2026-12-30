/*:
 * @target MZ
 * @plugindesc Adds a stylized, interactive Ko-fi support button to the Title Screen.
 * @author Linandino
 *
 * @help
 * Displays a separate, interactive Ko-fi button on the Title Screen that
 * harmonizes with the Aphrodisiac Apartment night-violet & pink-glow palette.
 * Clicking opens https://ko-fi.com/linandino in the default browser.
 */

(() => {
    "use strict";

    const KOFI_URL = "https://ko-fi.com/linandino";
    const BTN_X = 26;
    const BTN_Y = 278;
    const BTN_W = 198;
    const BTN_H = 40;
    const PAD = 12; // extra canvas margin for soft outer glow (zero clipping)

    function openExternalUrl(url) {
        try {
            if (typeof nw !== "undefined" && nw.Shell && nw.Shell.openExternal) {
                nw.Shell.openExternal(url);
                return;
            }
            if (typeof require === "function") {
                const gui = require("nw.gui");
                if (gui && gui.Shell && gui.Shell.openExternal) {
                    gui.Shell.openExternal(url);
                    return;
                }
            }
        } catch (_e) {
            // fall through to window.open
        }
        try {
            window.open(url, "_blank", "noopener,noreferrer");
        } catch (_e2) {
            // ignore
        }
    }

    function drawRoundedRectPath(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    function drawKofiCup(ctx, cx, cy, hovered) {
        ctx.save();
        ctx.translate(cx, cy);
        // Cup body
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(-10, -7);
        ctx.lineTo(6, -7);
        ctx.lineTo(6, 2);
        ctx.quadraticCurveTo(6, 9, -2, 9);
        ctx.quadraticCurveTo(-10, 9, -10, 2);
        ctx.closePath();
        ctx.fill();

        // Cup handle
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(6.5, -1.5, 4.2, -Math.PI * 0.45, Math.PI * 0.45, false);
        ctx.stroke();

        // Pink-magenta heart inside cup
        ctx.fillStyle = hovered ? "#ff4fb8" : "#e8459e";
        ctx.beginPath();
        ctx.moveTo(-2, 4.2);
        ctx.bezierCurveTo(-2, 4.2, -6.4, 1.4, -6.4, -1.2);
        ctx.bezierCurveTo(-6.4, -3.2, -4.4, -3.8, -2, -2.0);
        ctx.bezierCurveTo(0.4, -3.8, 2.4, -3.2, 2.4, -1.2);
        ctx.bezierCurveTo(2.4, 1.4, -2, 4.2, -2, 4.2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function createKofiBitmap(hovered) {
        const bmp = new Bitmap(BTN_W + PAD * 2, BTN_H + PAD * 2);
        const ctx = bmp.context;
        ctx.save();

        const x = PAD;
        const y = PAD;
        const r = 10;

        // Soft outer pink-violet glow
        ctx.shadowColor = hovered ? "rgba(255, 110, 215, 0.78)" : "rgba(205, 85, 185, 0.48)";
        ctx.shadowBlur = hovered ? 12 : 7;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        // Translucent dark-plum glass fill
        const grad = ctx.createLinearGradient(x, y, x, y + BTN_H);
        if (hovered) {
            grad.addColorStop(0, "rgba(68, 24, 84, 0.90)");
            grad.addColorStop(1, "rgba(38, 14, 54, 0.92)");
        } else {
            grad.addColorStop(0, "rgba(36, 15, 50, 0.78)");
            grad.addColorStop(1, "rgba(20, 9, 32, 0.84)");
        }
        drawRoundedRectPath(ctx, x, y, BTN_W, BTN_H, r);
        ctx.fillStyle = grad;
        ctx.fill();

        // Subtle inner top highlight
        ctx.shadowBlur = 0;
        drawRoundedRectPath(ctx, x + 1, y + 1, BTN_W - 2, BTN_H - 2, r - 1);
        ctx.strokeStyle = hovered ? "rgba(255, 165, 232, 0.95)" : "rgba(225, 125, 205, 0.72)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Ko-fi cup icon
        drawKofiCup(ctx, x + 26, y + BTN_H / 2 + 1, hovered);

        // Label text
        ctx.font = "600 15px 'Noto Serif', Georgia, serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "rgba(195, 75, 170, 0.55)";
        ctx.shadowBlur = hovered ? 6 : 4;
        ctx.fillStyle = "#ffffff";
        ctx.fillText("Support on Ko-fi", x + 48, y + BTN_H / 2 + 0.5);

        ctx.restore();
        bmp._baseTexture.update();
        return bmp;
    }

    class Sprite_TitleKofiButton extends Sprite {
        initialize() {
            super.initialize();
            this._normalBitmap = createKofiBitmap(false);
            this._hoverBitmap = createKofiBitmap(true);
            this.bitmap = this._normalBitmap;
            this.x = BTN_X - PAD;
            this.y = BTN_Y - PAD;
            this._hovered = false;
            this._wasPressed = false;
        }

        isPointInside(tx, ty) {
            return tx >= BTN_X && tx <= BTN_X + BTN_W && ty >= BTN_Y && ty <= BTN_Y + BTN_H;
        }

        update() {
            super.update();
            const tx = TouchInput.x;
            const ty = TouchInput.y;
            const inside = this.isPointInside(tx, ty);

            if (inside !== this._hovered) {
                this._hovered = inside;
                this.bitmap = inside ? this._hoverBitmap : this._normalBitmap;
                if (document && document.body) {
                    document.body.style.cursor = inside ? "pointer" : "";
                }
            }

            if (inside && TouchInput.isTriggered()) {
                this._wasPressed = true;
            }
            if (this._wasPressed && TouchInput.isReleased()) {
                this._wasPressed = false;
                if (inside) {
                    SoundManager.playOk();
                    openExternalUrl(KOFI_URL);
                }
            }
            if (!TouchInput.isPressed()) {
                this._wasPressed = false;
            }
        }

        destroy(options) {
            if (document && document.body) {
                document.body.style.cursor = "";
            }
            if (this._normalBitmap) this._normalBitmap.destroy();
            if (this._hoverBitmap) this._hoverBitmap.destroy();
            super.destroy(options);
        }
    }

    const _Scene_Title_createForeground = Scene_Title.prototype.createForeground;
    Scene_Title.prototype.createForeground = function() {
        _Scene_Title_createForeground.call(this);
        this._kofiButton = new Sprite_TitleKofiButton();
        this.addChild(this._kofiButton);
    };

    // === Larger, Crisp Dialogue Font Size (34px) for Window_Message Only ===
    const DIALOGUE_FONT_SIZE = 34;
    const DIALOGUE_LINE_HEIGHT = 40;

    Window_Message.prototype.lineHeight = function() {
        return DIALOGUE_LINE_HEIGHT;
    };

    const _Window_Message_resetFontSettings = Window_Message.prototype.resetFontSettings;
    Window_Message.prototype.resetFontSettings = function() {
        _Window_Message_resetFontSettings.call(this);
        this.contents.fontSize = DIALOGUE_FONT_SIZE;
    };

    const _Window_Message_calcTextHeight = Window_Message.prototype.calcTextHeight;
    Window_Message.prototype.calcTextHeight = function(textState) {
        const h = _Window_Message_calcTextHeight.call(this, textState);
        return Math.max(h, DIALOGUE_LINE_HEIGHT);
    };

    const _Scene_Message_messageWindowRect = Scene_Message.prototype.messageWindowRect;
    Scene_Message.prototype.messageWindowRect = function() {
        const rect = _Scene_Message_messageWindowRect.call(this);
        rect.height = DIALOGUE_LINE_HEIGHT * 4 + $gameSystem.windowPadding() * 2;
        return rect;
    };

    // === Safe Bitmap.getAlphaPixel / getPixel Guard ===
    // Prevents NW.js/Chromium "TypeError: Failed to execute 'getImageData' on
    // 'CanvasRenderingContext2D': Value is not of type 'long'." when PictureCallCommon,
    // CharacterPictureManager, or ColorManager passes NaN/Infinity/undefined coordinates.
    const _Bitmap_getAlphaPixel = Bitmap.prototype.getAlphaPixel;
    Bitmap.prototype.getAlphaPixel = function(x, y) {
        if (!Number.isFinite(x) || !Number.isFinite(y) || !this.context || this.width <= 0 || this.height <= 0) {
            return 0;
        }
        const ix = Math.floor(x);
        const iy = Math.floor(y);
        if (ix < 0 || iy < 0 || ix >= this.width || iy >= this.height) {
            return 0;
        }
        return _Bitmap_getAlphaPixel.call(this, ix, iy);
    };

    const _Bitmap_getPixel = Bitmap.prototype.getPixel;
    Bitmap.prototype.getPixel = function(x, y) {
        if (!Number.isFinite(x) || !Number.isFinite(y) || !this.context || this.width <= 0 || this.height <= 0) {
            return "#ffffff";
        }
        const ix = Math.max(0, Math.min(this.width - 1, Math.floor(x)));
        const iy = Math.max(0, Math.min(this.height - 1, Math.floor(y)));
        return _Bitmap_getPixel.call(this, ix, iy);
    };
})();
