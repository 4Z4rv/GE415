//=============================================================================
// OnshortCOMMAND.js
//=============================================================================
/*:
 * @target MZ
 * @plugindesc OnevASSISTANTと連携し、数値演出と繰り返しコモンイベントを制御します。
 * @author Onmoremind
 * @base OnevASSISTANT
 * @orderAfter OnevASSISTANT
 *
 * @param DefaultBounceHeight
 * @text 既定バウンド高さ(px)
 * @type number
 * @min 0
 * @default 12
 *
 * @param DefaultBounceDuration
 * @text 既定バウンド時間(frame)
 * @type number
 * @min 1
 * @default 18
 *
 * @param DefaultBounceInterval
 * @text 既定桁遅延(frame)
 * @type number
 * @min 0
 * @default 3
 *
 * @param DefaultBounceScale
 * @text 既定スケール差分
 * @type number
 * @decimals 2
 * @default 0.10
 *
 * @param DefaultRampStepsPerFrame
 * @text 既定増加ステップ/フレーム
 * @type number
 * @min 1
 * @default 1
 *
 * @param DefaultRampDuration
 * @text 既定完了時間(frame)
 * @type number
 * @min 0
 * @default 0
 *
 * @command QuickNumberSequence
 * @text 数値ショート演出
 * @desc 変数を加減してUIの数字へバウンド演出を行います。
 *
 * @arg uiName
 * @text UI名
 * @type string
 * @default
 *
 * @arg variableId
 * @text 対象変数
 * @type variable
 * @default 0
 *
 * @arg operation
 * @text 加減方法
 * @type select
 * @option 加算 @value add
 * @option 減算 @value sub
 * @default add
 *
 * @arg amount
 * @text 加減値
 * @type number
 * @default 0
 *
 * @arg rampStepsPerFrame
 * @text 1フレームあたりの増分回数
 * @type number
 * @min 1
 * @default 1
 *
 * @arg rampDuration
 * @text 完了までのフレーム数
 * @type number
 * @min 0
 * @default 0
 *
 * @arg seSetting
 * @text 進行SE設定
 * @type struct<SeSetting>
 *
 * @arg completeSeSetting
 * @text 完了SE設定
 * @type struct<SeSetting>
 *
 * @arg bounceHeight
 * @text バウンド高さ
 * @type number
 * @min 0
 * @default 12
 *
 * @arg bounceDuration
 * @text バウンド時間
 * @type number
 * @min 1
 * @default 18
 *
 * @arg bounceInterval
 * @text 桁遅延
 * @type number
 * @min 0
 * @default 3
 *
 * @arg bounceScale
 * @text スケール差分
 * @type number
 * @decimals 2
 * @default 0.10
 *
 * @command RepeatCommonEvents
 * @text 繰り返しコモン実行
 * @desc 準備→リスト→終了の順でコモンイベントをループ実行します。
 *
 * @arg preparationCommon
 * @text 準備コモンイベント
 * @type common_event
 * @default 0
 *
 * @arg executeWait
 * @text 開始前ウェイト
 * @type number
 * @min 0
 * @default 0
 *
 * @arg commonList
 * @text 実行リスト
 * @type struct<RepeatCommonEntry>[]
 *
 * @arg loopWait
 * @text ループ間ウェイト
 * @type number
 * @min 0
 * @default 0
 *
 * @arg fastLoopWait
 * @text 高速化中ループ間ウェイト
 * @desc 決定キー/左クリック長押し中のウェイト(0で通常と同じ)
 * @type number
 * @min 0
 * @default 0
 *
 * @arg loopCount
 * @text ループ回数(0で無限)
 * @type number
 * @min 0
 * @default 1
 *
 * @arg fastLoopCount
 * @text 高速化中ループ回数
 * @desc 決定キー/左クリック長押し中の1フレームあたりのループ回数(0で通常と同じ)
 * @type number
 * @min 0
 * @default 0
 *
 * @arg endingCommon
 * @text 終了コモンイベント
 * @type common_event
 * @default 0
 *
 * @arg endingWait
 * @text 終了ウェイト
 * @type number
 * @min 0
 * @default 0
 *
 * @command RepeatCommonEventsSimple
 * @text 繰り返しコモン(簡易)
 * @desc 準備・終了なしでリストを連続実行します。
 *
 * @arg executeWait
 * @text 開始前ウェイト
 * @type number
 * @min 0
 * @default 0
 *
 * @arg commonList
 * @text 実行リスト
 * @type struct<RepeatCommonEntry>[]
 *
 * @arg loopWait
 * @text ループ間ウェイト
 * @type number
 * @min 0
 * @default 0
 *
 * @arg fastLoopWait
 * @text 高速化中ループ間ウェイト
 * @desc 決定キー/左クリック長押し中のウェイト(0で通常と同じ)
 * @type number
 * @min 0
 * @default 0
 *
 * @arg loopCount
 * @text ループ回数(0で無限)
 * @type number
 * @min 0
 * @default 1
 *
 * @arg fastLoopCount
 * @text 高速化中ループ回数
 * @desc 決定キー/左クリック長押し中の1フレームあたりのループ回数(0で通常と同じ)
 * @type number
 * @min 0
 * @default 0
 *
 * @command AbortRepeatCommonLoop
 * @text ループコモン中断
 * @desc 実行中の繰り返しコモンを現在の周回終了で止めます。
 *
 * @command SetSelfSwitch
 * @text セルフスイッチ操作
 * @desc 指定したマップIDのイベントIDのセルフスイッチを操作します。リストで複数まとめて実行可能。
 *
 * @arg selfSwitchList
 * @text セルフスイッチリスト
 * @type struct<SelfSwitchEntry>[]
 * @desc 操作するセルフスイッチのリスト
 */

/*~struct~SeSetting:
 * @param Name
 * @text ファイル名
 * @type file
 * @dir audio/se
 *
 * @param Volume
 * @text 音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param Pitch
 * @text ピッチ
 * @type number
 * @min 50
 * @max 150
 * @default 100
 *
 * @param Pan
 * @text パン
 * @type number
 * @min -100
 * @max 100
 * @default 0
 */

/*~struct~RepeatCommonEntry:
 * @param commonEventId
 * @text コモンイベントID
 * @type common_event
 * @default 0
 */

/*~struct~SelfSwitchEntry:
 * @param mapId
 * @text マップID
 * @type number
 * @min 1
 * @default 1
 * @desc 対象のマップID
 *
 * @param eventId
 * @text イベントID
 * @type number
 * @min 1
 * @default 1
 * @desc 対象のイベントID
 *
 * @param switchKey
 * @text セルフスイッチ
 * @type select
 * @option A
 * @option B
 * @option C
 * @option D
 * @default A
 * @desc 操作するセルフスイッチ(A/B/C/D)
 *
 * @param value
 * @text ON/OFF
 * @type boolean
 * @on ON
 * @off OFF
 * @default true
 * @desc セルフスイッチの状態
 */

(() => {
  "use strict";

  const PLUGIN_NAME = "OnshortCOMMAND";
  const params = PluginManager.parameters(PLUGIN_NAME);
  const defaults = {
    height: Math.max(0, Number(params.DefaultBounceHeight || 12)),
    duration: Math.max(1, Number(params.DefaultBounceDuration || 18)),
    interval: Math.max(0, Number(params.DefaultBounceInterval || 3)),
    scale: Number(params.DefaultBounceScale || 0.1),
    rampSteps: Math.max(1, Number(params.DefaultRampStepsPerFrame || 1)),
    rampDuration: Math.max(0, Number(params.DefaultRampDuration || 0)),
  };

  const ensureDependency = () => {
    if (typeof OnevASSISTANT === "undefined") {
      console.warn(
        `[${PLUGIN_NAME}] OnevASSISTANT が見つかりません。プラグイン順序を確認してください。`
      );
      return false;
    }
    return true;
  };

  const toNumber = (value, fallback) => {
    if (value === undefined || value === null || value === "") {
      return fallback;
    }
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  };

  const parseSeSetting = (raw) => {
    if (!raw) return null;
    let data = null;
    try {
      data = JSON.parse(raw);
    } catch (err) {
      console.warn(`[${PLUGIN_NAME}] SE設定の解析に失敗しました`, err);
      return null;
    }
    if (!data || !data.Name) return null;
    return {
      name: String(data.Name),
      volume: toNumber(data.Volume, 90),
      pitch: toNumber(data.Pitch, 100),
      pan: toNumber(data.Pan, 0),
    };
  };

  const playSeIfNeeded = (seSetting) => {
    if (!seSetting || !seSetting.name) return;
    AudioManager.playSe({
      name: seSetting.name,
      volume: seSetting.volume,
      pitch: seSetting.pitch,
      pan: seSetting.pan,
    });
  };

  const rampQueues = [];
  const repeatCommonTasks = [];
  const activeCommonInterpreters = [];

  const computeStepSize = (delta) => {
    const absDelta = Math.abs(delta);
    if (absDelta === 0) return 0;
    const digits = Math.floor(Math.log10(absDelta)) + 1;
    const pow = Math.max(0, digits - 3);
    return Math.max(1, Math.pow(10, pow));
  };

  const startCommonEvent = (eventId) => {
    const id = Number(eventId);
    if (!id) return null;
    const data = $dataCommonEvents && $dataCommonEvents[id];
    if (!data || !data.list || !data.list.length) {
      console.warn(`[${PLUGIN_NAME}] コモンイベント ${id} が見つかりません。`);
      return null;
    }
    const interpreter = new Game_Interpreter();
    interpreter.setup(data.list, 0);
    activeCommonInterpreters.push(interpreter);
    return interpreter;
  };

  const parseRepeatCommonList = (raw) => {
    if (!raw) return [];
    let parsed = [];
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      console.warn(`[${PLUGIN_NAME}] 繰り返しコモンリストの解析に失敗しました`, err);
      return [];
    }
    if (!Array.isArray(parsed)) return [];
    const normalizeEntry = (entry) => {
      if (typeof entry === "number") {
        return { commonEventId: entry };
      }
      if (typeof entry === "string") {
        const trimmed = entry.trim();
        if (!trimmed) return { commonEventId: 0 };
        try {
          // RMMZでは構造体配列が文字列化されることがあるため再パースする
          const parsedEntry = JSON.parse(trimmed);
          return normalizeEntry(parsedEntry);
        } catch (_) {
          const numeric = Number(trimmed);
          return {
            commonEventId: Number.isFinite(numeric) ? numeric : 0,
          };
        }
      }
      if (entry && typeof entry === "object") {
        return { commonEventId: Number(entry.commonEventId || 0) };
      }
      return { commonEventId: 0 };
    };
    return parsed
      .map((entry) => normalizeEntry(entry))
      .filter((entry) => entry.commonEventId > 0);
  };

  const enqueueRepeatCommonTask = (payload) => {
    const entries = (payload.entries || []).filter((entry) => entry.commonEventId > 0);
    if (
      !entries.length &&
      !Number(payload.preparationId || 0) &&
      !Number(payload.endingId || 0)
    ) {
      return;
    }
    const loopCount = Math.max(0, Math.floor(Number(payload.loopCount || 0)));
    const isInfinite = loopCount <= 0;
    const task = {
      state: "init",
      preparationId: Number(payload.preparationId || 0),
      preparationDone: false,
      executeWait: Math.max(0, Number(payload.executeWait || 0)),
      waitTimer: 0,
      entries,
      entryIndex: 0,
      loopWait: Math.max(0, Number(payload.loopWait || 0)),
      fastLoopWait: Math.max(0, Number(payload.fastLoopWait || 0)),
      fastLoopCount: Math.max(0, Number(payload.fastLoopCount || 0)),
      loopInfinite: isInfinite,
      loopsRemaining: isInfinite ? 1 : loopCount,
      endingId: Number(payload.endingId || 0),
      endingWait: Math.max(0, Number(payload.endingWait || 0)),
      endingStarted: false,
      currentInterpreter: null,
      abortRequested: false,
    };
    repeatCommonTasks.push(task);
  };

  const enqueueVariableRamp = (
    uiName,
    variableId,
    delta,
    bounceOptions,
    stepsPerFrame,
    durationFrames,
    progressSe,
    completeSe
  ) => {
    if (!delta) return;
    const current = Number($gameVariables.value(variableId)) || 0;
    const target = current + delta;
    const normalizedInterval = Math.max(1, stepsPerFrame || 1);
    if (durationFrames > 0) {
      rampQueues.push({
        mode: "duration",
        uiName,
        variableId,
        target,
        diff: delta,
        duration: durationFrames,
        elapsed: 0,
        fraction: 0,
        bounce: bounceOptions,
        progressSe,
        progressInterval: normalizedInterval,
        progressTick: 0,
        completeSe,
      });
    } else {
      const stepMagnitude = computeStepSize(delta);
      const step = delta > 0 ? stepMagnitude : -stepMagnitude;
      rampQueues.push({
        mode: "step",
        uiName,
        variableId,
        target,
        step,
        bounce: bounceOptions,
        stepsPerFrame: normalizedInterval,
        progressSe,
        progressInterval: normalizedInterval,
        progressTick: 0,
        completeSe,
      });
    }
  };

  const bounceState = {
    prototypeReady: false,
    wrapInstalled: false,
  };

  const getFrameCount = () =>
    typeof Graphics !== "undefined" ? Graphics.frameCount : 0;

  const definePrototypeExtensions = (proto) => {
    if (!proto || proto.startOnshortBounce) {
      if (proto && proto.startOnshortBounce) bounceState.prototypeReady = true;
      return;
    }
    const originalUpdate = proto.update;
    if (typeof originalUpdate !== "function") return;

    proto.startOnshortBounce = function (opts) {
      this._onshortBounceQueue = {
        height: Math.max(0, opts.height),
        duration: Math.max(1, opts.duration),
        interval: Math.max(0, opts.interval),
        scale: opts.scale || 0,
        waitSync: opts.waitSync !== false,
      };
    };

    proto._updateOnshortBounceQueue = function () {
      const queue = this._onshortBounceQueue;
      if (!queue) return;
      const currentValue = $gameVariables.value(this._varId);
      if (queue.waitSync && this._value !== currentValue) {
        return;
      }
      if (!this._glyphSprites || !this._glyphSprites.length) {
        return;
      }
      const digits = this._glyphSprites.filter(
        (glyph) => glyph && glyph.visible && glyph._glyphType === "digit"
      );
      if (!digits.length) return;
      const frame = getFrameCount();
      let delay = 0;
      for (let i = digits.length - 1; i >= 0; i--) {
        const glyph = digits[i];
        const baseY =
          glyph._onshortBaseY !== undefined && glyph._onshortBaseY !== null
            ? glyph._onshortBaseY
            : glyph.y;
        const baseScaleX =
          glyph._onshortBaseScaleX !== undefined &&
          glyph._onshortBaseScaleX !== null
            ? glyph._onshortBaseScaleX
            : glyph.scale.x;
        const baseScaleY =
          glyph._onshortBaseScaleY !== undefined &&
          glyph._onshortBaseScaleY !== null
            ? glyph._onshortBaseScaleY
            : glyph.scale.y;
        glyph._onshortBounceData = {
          start: frame + delay,
          duration: queue.duration,
          amplitude: queue.height,
          scale: queue.scale,
          baseY,
          baseScaleX,
          baseScaleY,
        };
        glyph._onshortBaseY = baseY;
        glyph._onshortBaseScaleX = baseScaleX;
        glyph._onshortBaseScaleY = baseScaleY;
        delay += queue.interval;
      }
      this._onshortBounceQueue = null;
    };

    proto._updateOnshortBounceAnimation = function () {
      if (!this._glyphSprites) return;
      const frame = getFrameCount();
      for (let i = 0; i < this._glyphSprites.length; i++) {
        const glyph = this._glyphSprites[i];
        if (!glyph || !glyph._onshortBounceData) continue;
        const data = glyph._onshortBounceData;
        const elapsed = frame - data.start;
        if (elapsed < 0) continue;
        const progress = Math.min(1, elapsed / data.duration);
        const curve = Math.sin(Math.PI * progress);
        glyph.y = data.baseY - curve * data.amplitude;
        if (data.scale) {
          const delta = curve * data.scale;
          glyph.scale.x = data.baseScaleX + delta;
          glyph.scale.y = data.baseScaleY + delta;
        }
        if (progress >= 1) {
          glyph.y = data.baseY;
          glyph.scale.x = data.baseScaleX;
          glyph.scale.y = data.baseScaleY;
          glyph._onshortBounceData = null;
        }
      }
    };

    proto.update = function () {
      originalUpdate.call(this);
      if (typeof this._onshortBounceQueue !== "undefined") {
        this._updateOnshortBounceQueue();
        this._updateOnshortBounceAnimation();
      }
    };

    bounceState.prototypeReady = true;
  };

  const ensureBouncePrototype = (sprite) => {
    if (bounceState.prototypeReady) return;
    if (!sprite) return;
    const proto = Object.getPrototypeOf(sprite);
    if (!proto) return;
    definePrototypeExtensions(proto);
  };

  const wrapCreateNumberSprites = () => {
    if (bounceState.wrapInstalled) return;
    if (!ensureDependency()) return;
    const original = OnevASSISTANT.createNumberSprites;
    if (typeof original !== "function") return;
    OnevASSISTANT.createNumberSprites = function (parentSprite, defs) {
      const sprites = original.call(this, parentSprite, defs);
      sprites.forEach((sprite) => ensureBouncePrototype(sprite));
      return sprites;
    };
    bounceState.wrapInstalled = true;
  };

  const installBounceSupport = () => {
    if (!ensureDependency()) return;
    wrapCreateNumberSprites();
    if (bounceState.prototypeReady) return;
    const active = OnevASSISTANT._activeSprites || {};
    const uiNames = Object.keys(active);
    for (let i = 0; i < uiNames.length; i++) {
      const root = active[uiNames[i]];
      if (!root) continue;
      const numbers = root._onevNumberChildren || [];
      for (let j = 0; j < numbers.length; j++) {
        if (numbers[j]) {
          ensureBouncePrototype(numbers[j]);
          if (bounceState.prototypeReady) return;
        }
      }
    }
  };

  const requestBounce = (uiName, variableId, options) => {
    if (!ensureDependency()) return;
    installBounceSupport();
    const activeSprites = OnevASSISTANT._activeSprites || {};
    const root = activeSprites[uiName];
    if (!root) {
      console.warn(`[${PLUGIN_NAME}] UI "${uiName}" が表示されていません。`);
      return;
    }
    const targets = (root._onevNumberChildren || []).filter(
      (sprite) => sprite && sprite._varId === variableId
    );
    if (!targets.length) {
      console.warn(
        `[${PLUGIN_NAME}] UI "${uiName}" 内に変数ID ${variableId} のNumberSpriteが見つかりません。`
      );
      return;
    }
    targets.forEach((sprite) => {
      ensureBouncePrototype(sprite);
      if (typeof sprite.startOnshortBounce === "function") {
        sprite.startOnshortBounce(options);
      }
    });
  };

  const processStepRamp = (task) => {
    const perFrame = Math.max(1, task.stepsPerFrame || 1);
    const finish = () => {
      if (task.completeSe) playSeIfNeeded(task.completeSe);
      requestBounce(task.uiName, task.variableId, task.bounce);
      return true;
    };
    for (let stepIndex = 0; stepIndex < perFrame; stepIndex++) {
      const current = Number($gameVariables.value(task.variableId)) || 0;
      const reached =
        (task.step > 0 && current >= task.target) ||
        (task.step < 0 && current <= task.target);
      if (reached) {
        if (current !== task.target) {
          $gameVariables.setValue(task.variableId, task.target);
        }
        return finish();
      }
      const nextValue = current + task.step;
      const clamped =
        task.step > 0 ? Math.min(nextValue, task.target) : Math.max(nextValue, task.target);
      if (clamped !== current) {
        $gameVariables.setValue(task.variableId, clamped);
      }
      if (clamped === task.target) {
        return finish();
      }
    }
    return false;
  };

  const processDurationRamp = (task) => {
    if (task.duration <= 0) {
      const latest = Number($gameVariables.value(task.variableId)) || 0;
      if (latest !== task.target) {
        $gameVariables.setValue(task.variableId, task.target);
      }
      if (task.completeSe) playSeIfNeeded(task.completeSe);
      requestBounce(task.uiName, task.variableId, task.bounce);
      return true;
    }
    task.elapsed = (task.elapsed || 0) + 1;
    const perFrame = task.diff / task.duration;
    task.fraction = (task.fraction || 0) + perFrame;
    const current = Number($gameVariables.value(task.variableId)) || 0;
    let deltaInt = 0;
    if (task.diff >= 0) {
      deltaInt = Math.floor(task.fraction);
    } else {
      deltaInt = Math.ceil(task.fraction);
    }
    if (deltaInt !== 0) {
      task.fraction -= deltaInt;
      let newValue = current + deltaInt;
      if (task.diff >= 0) {
        newValue = Math.min(newValue, task.target);
      } else {
        newValue = Math.max(newValue, task.target);
      }
      if (newValue !== current) {
        $gameVariables.setValue(task.variableId, newValue);
      }
    }
    if (task.elapsed >= task.duration) {
      const latest = Number($gameVariables.value(task.variableId)) || 0;
      if (latest !== task.target) {
        $gameVariables.setValue(task.variableId, task.target);
      }
      if (task.completeSe) playSeIfNeeded(task.completeSe);
      requestBounce(task.uiName, task.variableId, task.bounce);
      return true;
    }
    return false;
  };

  const tickProgressSe = (task) => {
    if (!task.progressSe) return;
    task.progressTick = (task.progressTick || 0) + 1;
    if (task.progressTick >= (task.progressInterval || 1)) {
      playSeIfNeeded(task.progressSe);
      task.progressTick = 0;
    }
  };

  const updateVariableRamps = () => {
    if (!rampQueues.length) return;
    for (let i = rampQueues.length - 1; i >= 0; i--) {
      const task = rampQueues[i];
      tickProgressSe(task);
      const finished =
        task.mode === "duration"
          ? processDurationRamp(task)
          : processStepRamp(task);
      if (finished) {
        rampQueues.splice(i, 1);
      }
    }
  };

  const updateActiveCommonInterpreters = () => {
    if (!activeCommonInterpreters.length) return;
    for (let i = activeCommonInterpreters.length - 1; i >= 0; i--) {
      const interpreter = activeCommonInterpreters[i];
      interpreter.update();
      if (!interpreter.isRunning()) {
        activeCommonInterpreters.splice(i, 1);
      }
    }
  };

  const isFastForwardPressed = () => {
    return (typeof Input !== "undefined" && Input.isPressed("ok")) ||
           (typeof TouchInput !== "undefined" && TouchInput.isPressed());
  };

  const getEffectiveWait = (task, baseWait) => {
    if (isFastForwardPressed() && task.fastLoopWait > 0) {
      return task.fastLoopWait;
    }
    return baseWait;
  };

  const decrementWaitTimer = (task) => {
    if (task.waitTimer <= 0) return true;
    if (isFastForwardPressed() && task.fastLoopWait > 0) {
      // 高速化中: fastLoopWait以下になったら即終了
      if (task.waitTimer <= task.fastLoopWait) {
        task.waitTimer = 0;
        return true;
      }
      // 通常より速くデクリメント
      const skipAmount = Math.max(1, Math.floor((task.loopWait - task.fastLoopWait) / 10) || 1);
      task.waitTimer = Math.max(0, task.waitTimer - skipAmount);
    } else {
      task.waitTimer--;
    }
    return task.waitTimer <= 0;
  };

  const transitionToEndingPhase = (task) => {
    task.waitTimer = task.endingWait;
    task.state = task.waitTimer > 0 ? "waitEnding" : "ending";
    task.currentInterpreter = null;
  };

  const advanceRepeatTaskState = (task) => {
    switch (task.state) {
      case "init": {
        if (!task.preparationDone && task.preparationId > 0) {
          if (!task.currentInterpreter) {
            task.currentInterpreter = startCommonEvent(task.preparationId);
            if (!task.currentInterpreter) {
              task.preparationDone = true;
            }
            break;
          }
          if (task.currentInterpreter.isRunning()) {
            break;
          }
          task.currentInterpreter = null;
          task.preparationDone = true;
        }
        task.waitTimer = task.executeWait;
        task.state = task.waitTimer > 0 ? "waitBeforeLoop" : "loop";
        break;
      }
      case "waitBeforeLoop": {
        if (!decrementWaitTimer(task)) {
          break;
        }
        task.state = "loop";
        break;
      }
      case "loopDelay": {
        if (!decrementWaitTimer(task)) {
          break;
        }
        task.state = "loop";
        // ウェイト終了後、すぐに次のコモンイベントを開始するため、continueで再処理
        // break;
      }
      case "loop": {
        if (task.currentInterpreter) {
          if (task.currentInterpreter.isRunning()) {
            break;
          }
          task.currentInterpreter = null;
          task.entryIndex++;
          
          // リスト内のイベント間のウェイト（最後のイベント後は除く）
          if (task.entryIndex < task.entries.length && task.loopWait > 0) {
            task.waitTimer = task.loopWait;
            task.state = "loopDelay";
            break;
          }
          
          // リストの最後に到達した場合
          if (task.entryIndex >= task.entries.length) {
            task.entryIndex = 0;
            if (task.abortRequested) {
              task.loopInfinite = false;
              task.loopsRemaining = 0;
            } else if (!task.loopInfinite && task.loopsRemaining > 0) {
              task.loopsRemaining--;
            }
            if (!task.loopInfinite && task.loopsRemaining <= 0) {
              transitionToEndingPhase(task);
              break;
            }
            // 次のループ開始前のウェイト
            if (task.loopWait > 0) {
              task.waitTimer = task.loopWait;
              task.state = "loopDelay";
              break;
            }
          }
        }

        if (!task.entries.length) {
          transitionToEndingPhase(task);
          break;
        }
        // 無限ループではなく、残り回数が0の場合のみ終了
        // ただし、currentInterpreterがnullの時のみチェック（初回実行を妨げない）
        if (!task.loopInfinite && task.loopsRemaining <= 0 && !task.currentInterpreter) {
          transitionToEndingPhase(task);
          break;
        }

        const entry = task.entries[task.entryIndex];
        if (!entry || !entry.commonEventId) {
          task.entryIndex++;
          if (task.entryIndex >= task.entries.length) {
            task.entryIndex = 0;
          }
          break;
        }
        const interpreter = startCommonEvent(entry.commonEventId);
        if (interpreter) {
          task.currentInterpreter = interpreter;
        } else {
          task.entryIndex++;
          if (task.entryIndex >= task.entries.length) {
            task.entryIndex = 0;
          }
        }
        break;
      }
      case "waitEnding": {
        if (task.waitTimer > 0) {
          task.waitTimer--;
          break;
        }
        task.state = "ending";
        break;
      }
      case "ending": {
        if (!task.endingStarted) {
          if (task.endingId > 0) {
            const interpreter = startCommonEvent(task.endingId);
            task.currentInterpreter = interpreter;
            task.endingStarted = true;
            if (interpreter) {
              break;
            }
          } else {
            task.endingStarted = true;
          }
        }
        if (task.currentInterpreter) {
          if (task.currentInterpreter.isRunning()) {
            break;
          }
          task.currentInterpreter = null;
        }
        task.state = "done";
        break;
      }
      default:
        break;
    }
  };

  const updateRepeatCommonTasks = () => {
    if (!repeatCommonTasks.length) return;
    for (let i = repeatCommonTasks.length - 1; i >= 0; i--) {
      if (repeatCommonTasks[i].state === "done") {
        repeatCommonTasks.splice(i, 1);
      }
    }
    if (!repeatCommonTasks.length) return;
    const currentTask = repeatCommonTasks[0];
    
    // 高速化中は複数回ループを実行
    const loopCount = isFastForwardPressed() && currentTask.fastLoopCount > 0
      ? currentTask.fastLoopCount
      : 1;
    
    for (let i = 0; i < loopCount; i++) {
      advanceRepeatTaskState(currentTask);
      // タスクが終了したら抜ける
      if (currentTask.state === "done") break;
      // インタプリタが実行中なら抜ける（待機が必要）
      if (currentTask.currentInterpreter && currentTask.currentInterpreter.isRunning()) break;
      // ウェイト中なら抜ける
      if (currentTask.waitTimer > 0) break;
    }
  };

  const aliasSceneUpdateMain = SceneManager.updateMain;
  SceneManager.updateMain = function () {
    aliasSceneUpdateMain.call(this);
    updateVariableRamps();
    updateRepeatCommonTasks();
    updateActiveCommonInterpreters();
  };

  const normalizedBounceOptions = (args) => {
    return {
      height: Math.max(0, toNumber(args.bounceHeight, defaults.height)),
      duration: Math.max(1, toNumber(args.bounceDuration, defaults.duration)),
      interval: Math.max(0, toNumber(args.bounceInterval, defaults.interval)),
      scale: toNumber(args.bounceScale, defaults.scale),
      waitSync: true,
    };
  };

  PluginManager.registerCommand(PLUGIN_NAME, "QuickNumberSequence", (args) => {
    if (!ensureDependency()) return;
    const uiName = String(args.uiName || "").trim();
    const variableId = Number(args.variableId || 0);
    const operation = args.operation === "sub" ? "sub" : "add";
    const amount = toNumber(args.amount, 0);
    const stepsPerFrame = Math.max(
      1,
      Math.floor(toNumber(args.rampStepsPerFrame, defaults.rampSteps))
    );
    const durationFrames = Math.max(
      0,
      Math.floor(toNumber(args.rampDuration, defaults.rampDuration))
    );
    const progressSe = parseSeSetting(args.seSetting);
    const completeSe = parseSeSetting(args.completeSeSetting);

    if (!uiName || variableId <= 0) {
      console.warn(`[${PLUGIN_NAME}] UI名または変数IDが正しく設定されていません。`);
      return;
    }

    let signedDelta = 0;
    if (amount > 0) {
      signedDelta = operation === "sub" ? -amount : amount;
    } else if (amount < 0) {
      signedDelta = amount;
    }
    if (signedDelta !== 0) {
      enqueueVariableRamp(
        uiName,
        variableId,
        signedDelta,
        normalizedBounceOptions(args),
        stepsPerFrame,
        durationFrames,
        progressSe,
        completeSe
      );
    }
  });

  PluginManager.registerCommand(PLUGIN_NAME, "RepeatCommonEvents", (args) => {
    const entries = parseRepeatCommonList(args.commonList || "[]");
    enqueueRepeatCommonTask({
      preparationId: args.preparationCommon,
      executeWait: toNumber(args.executeWait, 0),
      entries,
      loopWait: toNumber(args.loopWait, 0),
      fastLoopWait: toNumber(args.fastLoopWait, 0),
      loopCount: toNumber(args.loopCount, 1),
      fastLoopCount: toNumber(args.fastLoopCount, 0),
      endingId: args.endingCommon,
      endingWait: toNumber(args.endingWait, 0),
    });
  });

  PluginManager.registerCommand(
    PLUGIN_NAME,
    "RepeatCommonEventsSimple",
    (args) => {
      const entries = parseRepeatCommonList(args.commonList || "[]");
      enqueueRepeatCommonTask({
        executeWait: toNumber(args.executeWait, 0),
        entries,
        loopWait: toNumber(args.loopWait, 0),
        fastLoopWait: toNumber(args.fastLoopWait, 0),
        loopCount: toNumber(args.loopCount, 1),
        fastLoopCount: toNumber(args.fastLoopCount, 0),
      });
    }
  );

  PluginManager.registerCommand(PLUGIN_NAME, "AbortRepeatCommonLoop", () => {
    const activeTask = repeatCommonTasks.find((task) => task.state !== "done");
    if (activeTask) {
      activeTask.abortRequested = true;
    }
  });

  // セルフスイッチリストのパース
  const parseSelfSwitchList = (raw) => {
    if (!raw) return [];
    let parsed = [];
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      console.warn(`[${PLUGIN_NAME}] セルフスイッチリストの解析に失敗しました`, err);
      return [];
    }
    if (!Array.isArray(parsed)) return [];
    
    return parsed.map((entry) => {
      if (typeof entry === "string") {
        try {
          entry = JSON.parse(entry);
        } catch (_) {
          return null;
        }
      }
      if (!entry || typeof entry !== "object") return null;
      
      const mapId = Number(entry.mapId || 0);
      const eventId = Number(entry.eventId || 0);
      const switchKey = String(entry.switchKey || "A").toUpperCase();
      // boolean型の解析: "true"/"false"文字列やtrue/false値に対応
      let value = entry.value;
      if (typeof value === "string") {
        value = value.toLowerCase() === "true";
      } else {
        value = Boolean(value);
      }
      
      if (mapId <= 0 || eventId <= 0) return null;
      if (!["A", "B", "C", "D"].includes(switchKey)) return null;
      
      return { mapId, eventId, switchKey, value };
    }).filter((entry) => entry !== null);
  };

  // セルフスイッチ操作コマンド
  PluginManager.registerCommand(PLUGIN_NAME, "SetSelfSwitch", (args) => {
    const entries = parseSelfSwitchList(args.selfSwitchList || "[]");
    
    if (!entries.length) {
      console.warn(`[${PLUGIN_NAME}] セルフスイッチリストが空または無効です。`);
      return;
    }
    
    for (const entry of entries) {
      const key = [entry.mapId, entry.eventId, entry.switchKey];
      $gameSelfSwitches.setValue(key, entry.value);
    }
  });

  installBounceSupport();
})();
