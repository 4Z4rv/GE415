//=============================================================================
// Cheat.js
//=============================================================================

/*:
 * @target MZ
 * @plugindesc Menu cheat: nút nhỏ góc trái trên, menu vuông góc (không bo tròn).
 * @author Cheat
 *
 * @help Cheat.js
 *
 * Có 1 nút vuông nhỏ "C" ở góc trái trên màn hình. Bấm (chuột hoặc chạm)
 * để mở menu cheat. Nút tự mờ còn 10% sau 5 giây không bấm.
 * Khi menu mở, game được tạm dừng.
 *
 * Không có tham số hay plugin command.
 */

(() => {
    "use strict";

    const FADE_DELAY = 5000;   // ms không bấm thì mờ
    const FADE_OPACITY = 0.1;  // độ mờ sau khi tự mờ

    //-------------------------------------------------------------------------
    // Trạng thái cheat
    //-------------------------------------------------------------------------
    const cheat = {
        god: false,      // bất tử
        noCost: false,   // skill không tốn MP/TP
        oneHit: false,   // đánh 1 hit chết
        noEnc: false,    // không gặp quái
        noclip: false,   // xuyên tường
        speed: 0         // cộng tốc độ di chuyển
    };
    let menuOpen = false;

    //-------------------------------------------------------------------------
    // Hook vào engine
    //-------------------------------------------------------------------------
    const _gainHp = Game_Battler.prototype.gainHp;
    Game_Battler.prototype.gainHp = function(value) {
        if (cheat.god && this.isActor() && value < 0) return;
        _gainHp.call(this, value);
    };

    const _addState = Game_Battler.prototype.addState;
    Game_Battler.prototype.addState = function(stateId) {
        if (cheat.god && this.isActor() && stateId === this.deathStateId()) return;
        _addState.call(this, stateId);
    };

    const _paySkillCost = Game_BattlerBase.prototype.paySkillCost;
    Game_BattlerBase.prototype.paySkillCost = function(skill) {
        if (cheat.noCost && this.isActor()) return;
        _paySkillCost.call(this, skill);
    };

    const _makeDamageValue = Game_Action.prototype.makeDamageValue;
    Game_Action.prototype.makeDamageValue = function(target, critical) {
        const value = _makeDamageValue.call(this, target, critical);
        if (cheat.oneHit && value > 0 && this.isHpEffect() &&
            this.subject().isActor() && target.isEnemy()) {
            return Math.max(value, target.hp);
        }
        return value;
    };

    const _canEncounter = Game_Player.prototype.canEncounter;
    Game_Player.prototype.canEncounter = function() {
        return !cheat.noEnc && _canEncounter.call(this);
    };

    const _isDebugThrough = Game_Player.prototype.isDebugThrough;
    Game_Player.prototype.isDebugThrough = function() {
        return cheat.noclip || _isDebugThrough.call(this);
    };

    const _realMoveSpeed = Game_CharacterBase.prototype.realMoveSpeed;
    Game_Player.prototype.realMoveSpeed = function() {
        return _realMoveSpeed.call(this) + cheat.speed;
    };

    // Tạm dừng game khi menu mở
    const _updateScene = SceneManager.updateScene;
    SceneManager.updateScene = function() {
        if (menuOpen) return;
        _updateScene.call(this);
    };

    //-------------------------------------------------------------------------
    // Hành động cheat
    //-------------------------------------------------------------------------
    const inGame = () =>
        !!(window.$gameParty && $gameParty.members().length > 0);

    const isDummyName = name => /^[\-=＝－─━\s]+$/.test(name);

    function fillItems(list, filter) {
        for (const item of list) {
            if (!item || !item.name || isDummyName(item.name)) continue;
            if (filter && !filter(item)) continue;
            const need = 99 - $gameParty.numItems(item);
            if (need > 0) $gameParty.gainItem(item, need);
        }
    }

    const actions = {
        gold() {
            $gameParty.gainGold($gameParty.maxGold() - $gameParty.gold());
            return "Đã set tiền tối đa";
        },
        items() {
            fillItems($dataItems, it => it.itypeId !== 2); // bỏ Key Item
            fillItems($dataWeapons);
            fillItems($dataArmors);
            return "Đã thêm tất cả vật phẩm x99 (trừ Key Item)";
        },
        heal() {
            for (const a of $gameParty.members()) {
                a.recoverAll();
                a.setTp(a.maxTp());
            }
            return "Đã hồi đầy + xóa trạng thái cả đội";
        },
        level() {
            for (const a of $gameParty.members()) {
                a.changeLevel(a.maxLevel(), false);
            }
            return "Đã lên cấp tối đa cả đội";
        }
    };

    //-------------------------------------------------------------------------
    // Giao diện (DOM, vuông góc)
    //-------------------------------------------------------------------------
    let btn, overlay, panel, status, fadeTimer;
    const refreshers = [];

    function injectStyle() {
        const style = document.createElement("style");
        style.textContent = `
#cheat-btn, #cheat-overlay, #cheat-overlay * {
    box-sizing: border-box;
    border-radius: 0 !important;
    font-family: sans-serif;
}
#cheat-btn {
    position: fixed;
    left: env(safe-area-inset-left, 0px);
    top: env(safe-area-inset-top, 0px);
    width: 28px; height: 28px;
    padding: 0;
    background: #000; color: #fff;
    border: 1px solid #fff;
    font-size: 14px; font-weight: bold; line-height: 26px;
    text-align: center;
    cursor: pointer;
    opacity: 1;
    transition: opacity 0.5s;
    z-index: 2147483000;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
}
#cheat-overlay {
    position: fixed; left: 0; top: 0; right: 0; bottom: 0;
    display: none;
    align-items: center; justify-content: center;
    background: rgba(0, 0, 0, 0.55);
    z-index: 2147483001;
}
#cheat-panel {
    width: min(92vw, 360px);
    max-height: 88vh;
    overflow-y: auto;
    background: #101418;
    color: #fff;
    border: 1px solid #9aa;
    font-size: 14px; line-height: 1.3;
    -webkit-overflow-scrolling: touch;
}
#cheat-panel .ch-title {
    display: flex; align-items: center; justify-content: space-between;
    padding: 6px 6px 6px 10px;
    background: #1d2630;
    font-weight: bold;
    position: sticky; top: 0;
}
#cheat-panel button, #cheat-panel input {
    border: 1px solid #556;
    background: #1c232b;
    color: #fff;
    font-size: 14px;
    min-height: 40px;
    margin: 0;
}
#cheat-panel button {
    display: block; width: 100%;
    padding: 0 10px; text-align: left;
    cursor: pointer;
    touch-action: manipulation;
}
#cheat-panel button:active { background: #2e3b49; }
#cheat-panel button.on { border-left: 6px solid #4c4; }
#cheat-panel .ch-title button {
    width: 40px; text-align: center; padding: 0;
}
#cheat-panel .ch-sec {
    padding: 6px 10px 2px; font-size: 12px; color: #9ab;
}
#cheat-panel .ch-row { display: flex; }
#cheat-panel .ch-row input { flex: 1; min-width: 0; padding: 0 8px; }
#cheat-panel .ch-row button { width: auto; flex: none; text-align: center; }
#cheat-status {
    padding: 8px 10px; min-height: 34px;
    font-size: 12px; color: #9e9;
    border-top: 1px solid #334;
}`;
        document.head.appendChild(style);
    }

    function isolate(node, events) {
        for (const ev of events) {
            node.addEventListener(ev, e => e.stopPropagation());
        }
    }

    function say(text) {
        status.textContent = text;
    }

    function addTitle() {
        const bar = document.createElement("div");
        bar.className = "ch-title";
        bar.appendChild(document.createTextNode("CHEAT"));
        const close = document.createElement("button");
        close.textContent = "X";
        close.addEventListener("click", closeMenu);
        bar.appendChild(close);
        panel.appendChild(bar);
    }

    function addSection(text) {
        const d = document.createElement("div");
        d.className = "ch-sec";
        d.textContent = text;
        panel.appendChild(d);
    }

    function addAction(label, key) {
        const b = document.createElement("button");
        b.textContent = label;
        b.addEventListener("click", () => {
            if (!inGame()) { say("Hãy vào game trước (New Game / Load)"); return; }
            try { say(actions[key]()); } catch (e) { say("Lỗi: " + e.message); }
        });
        panel.appendChild(b);
    }

    function addToggle(label, key) {
        const b = document.createElement("button");
        const refresh = () => {
            b.textContent = label + ": " + (cheat[key] ? "BẬT" : "TẮT");
            b.classList.toggle("on", !!cheat[key]);
        };
        b.addEventListener("click", () => {
            cheat[key] = !cheat[key];
            refresh();
            say(label + (cheat[key] ? " đã BẬT" : " đã TẮT"));
        });
        refresh();
        refreshers.push(refresh);
        panel.appendChild(b);
    }

    function addSpeed() {
        const b = document.createElement("button");
        const refresh = () => {
            b.textContent = "Tốc độ di chuyển: +" + cheat.speed;
            b.classList.toggle("on", cheat.speed > 0);
        };
        b.addEventListener("click", () => {
            cheat.speed = (cheat.speed + 1) % 4;
            refresh();
            say("Tốc độ di chuyển +" + cheat.speed);
        });
        refresh();
        refreshers.push(refresh);
        panel.appendChild(b);
    }

    function numInput(placeholder) {
        const i = document.createElement("input");
        i.type = "number";
        i.inputMode = "numeric";
        i.placeholder = placeholder;
        return i;
    }

    function addSwitchVar() {
        // Công tắc
        const r1 = document.createElement("div");
        r1.className = "ch-row";
        const sid = numInput("ID công tắc");
        const on = document.createElement("button");
        on.textContent = "ON";
        const off = document.createElement("button");
        off.textContent = "OFF";
        const setSwitch = value => {
            const id = parseInt(sid.value, 10);
            if (!inGame()) { say("Hãy vào game trước"); return; }
            if (!(id > 0)) { say("ID công tắc không hợp lệ"); return; }
            $gameSwitches.setValue(id, value);
            say("Công tắc " + id + " = " + (value ? "ON" : "OFF"));
        };
        on.addEventListener("click", () => setSwitch(true));
        off.addEventListener("click", () => setSwitch(false));
        r1.append(sid, on, off);
        panel.appendChild(r1);

        // Biến
        const r2 = document.createElement("div");
        r2.className = "ch-row";
        const vid = numInput("ID biến");
        const val = numInput("Giá trị");
        const set = document.createElement("button");
        set.textContent = "Đặt";
        set.addEventListener("click", () => {
            const id = parseInt(vid.value, 10);
            const v = Number(val.value);
            if (!inGame()) { say("Hãy vào game trước"); return; }
            if (!(id > 0) || val.value === "" || isNaN(v)) {
                say("ID hoặc giá trị không hợp lệ");
                return;
            }
            $gameVariables.setValue(id, v);
            say("Biến " + id + " = " + v);
        });
        r2.append(vid, val, set);
        panel.appendChild(r2);
    }

    function buildMenu() {
        overlay = document.createElement("div");
        overlay.id = "cheat-overlay";
        panel = document.createElement("div");
        panel.id = "cheat-panel";
        status = document.createElement("div");
        status.id = "cheat-status";

        addTitle();
        addSection("TÀI NGUYÊN");
        addAction("Tiền tối đa", "gold");
        addAction("Tất cả vật phẩm x99", "items");
        addSection("NHÂN VẬT");
        addAction("Hồi đầy HP/MP/TP + xóa trạng thái", "heal");
        addAction("Lên cấp tối đa cả đội", "level");
        addToggle("Bất tử", "god");
        addToggle("Skill không tốn MP/TP", "noCost");
        addToggle("Đánh 1 hit chết", "oneHit");
        addSection("DI CHUYỂN");
        addToggle("Không gặp quái", "noEnc");
        addToggle("Xuyên tường", "noclip");
        addSpeed();
        addSection("CÔNG TẮC / BIẾN");
        addSwitchVar();
        panel.appendChild(status);

        overlay.appendChild(panel);
        overlay.addEventListener("click", e => {
            if (e.target === overlay) closeMenu();
        });
        document.body.appendChild(overlay);

        // Không cho sự kiện chuột/chạm lọt xuống game
        isolate(overlay, [
            "mousedown", "mouseup", "mousemove", "touchstart", "touchmove",
            "touchend", "touchcancel", "pointerdown", "pointerup",
            "pointermove", "wheel", "contextmenu"
        ]);
    }

    function wake() {
        btn.style.opacity = "1";
        clearTimeout(fadeTimer);
        if (!menuOpen) {
            fadeTimer = setTimeout(() => {
                btn.style.opacity = String(FADE_OPACITY);
            }, FADE_DELAY);
        }
    }

    function openMenu() {
        menuOpen = true;
        for (const r of refreshers) r();
        status.textContent = "";
        overlay.style.display = "flex";
        wake();
    }

    function closeMenu() {
        menuOpen = false;
        overlay.style.display = "none";
        wake();
    }

    function buildButton() {
        btn = document.createElement("div");
        btn.id = "cheat-btn";
        btn.textContent = "C";
        btn.addEventListener("click", () => {
            if (menuOpen) closeMenu(); else openMenu();
        });
        btn.addEventListener("pointerdown", wake);
        isolate(btn, [
            "mousedown", "mouseup", "touchstart", "touchend",
            "touchcancel", "pointerdown", "pointerup", "contextmenu"
        ]);
        document.body.appendChild(btn);
        wake();
    }

    // Khi menu mở: chặn bàn phím lọt xuống game (Esc để đóng)
    function blockKeys(e) {
        if (!menuOpen) return;
        if (e.type === "keydown" && e.key === "Escape") closeMenu();
        e.stopImmediatePropagation();
    }

    function init() {
        injectStyle();
        buildMenu();
        buildButton();
        window.addEventListener("keydown", blockKeys, true);
        window.addEventListener("keyup", blockKeys, true);
    }

    if (document.body) {
        init();
    } else {
        window.addEventListener("DOMContentLoaded", init);
    }
})();