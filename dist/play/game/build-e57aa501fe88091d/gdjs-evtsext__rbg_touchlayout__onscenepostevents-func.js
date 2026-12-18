
if (typeof gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents !== "undefined") {
  gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents = {};
gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.idToCallbackMap = new Map();


gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.userFunc0x1a68820 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
// Menu layout only. No actor geometry, game rules, ownership or StoreKit state.
const game = runtimeScene.getGame();
const canvas = game.getRenderer().getCanvas();
const rect = canvas.getBoundingClientRect();
const height = game.getGameResolutionHeight();
const scale = rect.height / height;
if (!scale || typeof document === 'undefined') return;
let probe = document.getElementById('rbg-device-safe-area');
if (!probe) {
  probe = document.createElement('div');
  probe.id = 'rbg-device-safe-area';
  probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
  document.body.appendChild(probe);
}
const css = getComputedStyle(probe);
const inset = parseFloat(css.paddingBottom) || 0;
const overlap = Math.max(0, rect.bottom - (window.innerHeight - inset));
const bottom = Math.min(672, height - (overlap + 12) / scale);
const tap = Math.max(80, Math.ceil(46 / scale));
const footerTop = bottom - tap;
const scene = runtimeScene.getName();
const objects = name => runtimeScene.getObjects(name);
const one = name => objects(name)[0];
const move = (name, x, y) => { for (const o of objects(name)) { o.setX(x); o.setY(y); } };
const box = (name, x, y, w, h) => { for (const o of objects(name)) { o.setPosition(x, y); o.setWidth(w); o.setHeight(h); } };
// Text objects supply the existing click conditions. A line-height equal to the
// button height expands their real hit rectangle without changing event bindings.
const text = (name, x, cy, w, h, size = 24) => {
  for (const o of objects(name)) {
    const key = [o.getString(), w, h, size].join('|');
    if (o.__rbgTextFitKey !== key) {
      o.setWrapping(false); o.setLineHeight(0); o.setCharacterSize(size);
      let fitted = size;
      while (o.getWidth() > w - 24 && fitted > 18) o.setCharacterSize(--fitted);
      o.__rbgTextFitSize = fitted; o.__rbgTextFitKey = key;
    }
    if (o.getCharacterSize() !== o.__rbgTextFitSize) o.setCharacterSize(o.__rbgTextFitSize);
    o.setTextAlignment('center'); o.setVerticalTextAlignment('center');
    o.setWrapping(true); o.setWrappingWidth(w); o.setLineHeight(h / o.getString().split('\n').length);
    o.setPosition(x, cy);
  }
};
// Keep the artwork proportional inside the larger label/touch rectangle.
const art = (o, x, y, w, h, ratio) => {
  const aw = Math.min(w, h * ratio), ah = aw / ratio;
  o.setWidth(aw); o.setHeight(ah); o.setPosition(x + (w-aw)/2, y + (h-ah)/2);
};
const pair = (bg, label, x, y, w, h = tap, size = 24) => {
  const ratio = bg === 'StartButtonBG' ? 560/102 : bg === 'MenuButtonBG2' ? 303/65 :
    /ToggleBG$|^RBG_Orbit(Prev|Next)$/.test(bg) ? 0 : 656/144;
  if (ratio) { for (const o of objects(bg)) art(o,x,y,w,h,ratio); } else box(bg,x,y,w,h);
  const faceWidth = ratio ? Math.min(w, h * ratio) : w; text(label, x + (w-faceWidth)/2, y + h / 2, faceWidth, h, size);
};
runtimeScene.__rbgTouchLayout = { bottom, tap, scale, inset, scene };

// Use the visible frame as the anchor, including scenes that move it after creation.
const centerLabel = (frameName, labelName) => {
  const frame = one(frameName);
  if (frame) text(labelName, frame.getCenterXInScene()-frame.getWidth()/2,
    frame.getCenterYInScene(), frame.getWidth(), frame.getHeight(), 24);
};
if (scene === 'Addons') {
  centerLabel('RBPC_BackBG', 'RBPC_BackButton');
  centerLabel('RBPC_GoBG', 'RBPC_GoButton');
}
if (['LevelSelect', 'FlightRewards', 'ExtrasPack'].includes(scene)) centerLabel('RBG_BackButton','RBG_BackLabel');
if (scene === 'LevelSelect') centerLabel('RBG_PlayButton','RBG_PlayLabel');
if (scene === 'TitleScreen') {
  const footerY = footerTop + tap / 2;
  // Centre the actual uppercase lettering within the artwork. Font line boxes
  // include space for descenders, even on labels consisting entirely of capitals.
  const titleLabel = (name, cx, cy, width, height, size) => {
    text(name, cx - width / 2, cy, width, height, size);
    const label = one(name);
    if (!label) return;
    const rendered = label.getRendererObject();
    const key = [label.getString(), label.getCharacterSize(), height, rendered.resolution].join('|');
    if (label.__titleInkKey !== key) {
      rendered.updateText(true);
      const surface = rendered.canvas;
      if (!surface) return;
      const pixels = surface.getContext('2d').getImageData(0, 0, surface.width, surface.height).data;
      let top = surface.height, bottom = -1;
      for (let y = 0; y < surface.height; ++y) {
        for (let x = 0; x < surface.width; ++x) {
          if (pixels[(y * surface.width + x) * 4 + 3] > 96) {
            top = Math.min(top, y); bottom = y; break;
          }
        }
      }
      if (bottom < top) return;
      label.__titleInkShift = (rendered.texture.orig.height - (top + bottom + 1) / rendered.resolution) / 2;
      label.__titleInkKey = key;
    }
    label.setY(cy + label.__titleInkShift + 6);
  };
  text('SkipIntroButton', 524.5, footerY, 231, tap, 30);
  const playY = footerTop - 64;
  for (const frame of objects('StartButtonBG')) art(frame, 425, playY - 46, 430, 92, 560/102);
  titleLabel('StartButton', 640, playY, 430, 92, 58);
  const frameWidth = 400, frameHeight = frameWidth * 65/549;
  const sideFaceWidth = frameWidth * 303/549;
  const leftCenter = 14 + frameWidth - sideFaceWidth / 2;
  for (const frame of objects('MenuButtonBG')) {
    const x = frame.isFlippedX() ? 1280 - 14 - frameWidth : 14;
    art(frame, x, footerTop, frameWidth, tap, 549/65);
  }
  for (const frame of objects('MenuButtonBG2')) art(frame, 640 - sideFaceWidth/2, footerY - frameHeight/2, sideFaceWidth, frameHeight, 303/65);
  titleLabel('CreditsButton', leftCenter, footerY, sideFaceWidth, tap, 26);
  titleLabel('RBPC_AddonsButton', 640, footerY, sideFaceWidth, tap, 26);
  titleLabel('SettingsButton', 1280 - leftCenter, footerY, sideFaceWidth, tap, 26);
}
if (scene === 'Addons') {
  pair('RBG_AccountBG', 'RBG_AccountLabel', 32, footerTop, 360, tap, 23);
  pair('RBPC_RestoreBG', 'RBPC_RestoreButton', 424, footerTop, 376, tap, 23);
  pair('RBPC_BuyBG', 'RBPC_BuyButton', 832, footerTop, 408, tap, 23);
  const oldLoadout = one('RBPC_Loadout');
  if (oldLoadout) oldLoadout.hide();
  move('RBPC_UI_LoadoutLabel', 24, footerTop - 47);
  const slots = [
    ['RBPC_UI_LoadShip', 'RBPC_ShipName'],
    ['RBPC_UI_LoadMis', 'RBPC_MisName'],
    ['RBPC_UI_LoadShield', 'RBPC_ShieldName']
  ];
  for (const [index, [iconName, variable]] of slots.entries()) {
    const x = 115 + index * 177;
    const icon = one(iconName);
    if (!icon) continue;
    if (index === 2) {
      const equipped = gdjs.evtsExt__RBPC_PaidContent__RBPC_GetWeaponSkin.func(runtimeScene, 'shield', null);
      const animation = gdjs.evtsExt__RBPC_PaidContent__RBPC_GetResource.func(runtimeScene, equipped, null);
      icon.setAnimationName(animation || 'Shield');
    }
    icon.setCenterPositionInScene(x + 20, footerTop - 37);
    const label = icon.__equippedLabel || (icon.__equippedLabel = runtimeScene.createObject('RBG_EquippedStyleName'));
    label.setLayer(icon.getLayer()); label.setString(runtimeScene.getVariables().get(variable).getAsString());
    label.setPosition(x + 45, footerTop - 37 - label.getHeight()/2);
    label.setZOrder(icon.getZOrder()+1);
  }
  text('RBPC_UI_StoreStatus', 680, footerTop - 18, 560, 24, 14);
  // The native store status already states that this is a one-time purchase.
  for (const o of objects('RBPC_UI_OneTime')) o.hide();
  move('RBPC_ErrorText', 32, footerTop - 96);
}
if (scene === 'ExtrasPack') {
  const restoreY = bottom - tap - 34;
  const buyY = restoreY - tap - 14;
  pair('RBPC_BuyBG', 'RBPC_BuyButton', 740, buyY, 460, tap, 24);
  pair('RBPC_RestoreBG', 'RBPC_RestoreButton', 740, restoreY, 460, tap, 24);
  move('RBG_Ownership', 740, buyY - 24);
  move('RBG_PriceNote', 740, bottom - 18);
  move('RBPC_UI_StoreStatus', 56, bottom - 18);
  move('RBPC_ErrorText', 56, Math.min(578, bottom - 68));
}
if (scene === 'LevelSelect') {
  // Footer links use the left column; objectives have two full-height rows.
  pair('RBG_HangarButton', 'RBG_HangarLabel', 32, footerTop, 290, tap, 23);
  pair('RBG_ViewPackButton', 'RBG_ViewPackLabel', 346, footerTop, 294, tap, 21);
  move('RBG_FreeNotice', 32, footerTop - 18);
  pair('RBG_OrbitPrev', 'RBG_OrbitPrevLabel', 48, footerTop - 90, 84, tap, 30);
  pair('RBG_OrbitNext', 'RBG_OrbitNextLabel', 540, footerTop - 90, 84, tap, 30);
  for (let i = 0; i < 4; i++) {
    const planet = one('RBG_OrbitPlanet' + i), label = one('RBG_OrbitLabel' + i);
    if (planet) planet.setY(planet.getY() - 70);
    if (label) label.setY(label.getY() - 70);
  }
  for (let i = 0; i < 4; i++) {
    const x = i % 2 ? 968 : 680, y = i < 2 ? 190 : 310;
    box('RBG_LevelCardZone' + i, x, y, 272, 110);
    const planet = one('RBG_LevelCardPlanet' + i);
    if (planet) { planet.setPosition(x + 112, y + 8); planet.setWidth(48); planet.setHeight(48); }
    const title = ['RBG_OriginalLevelTitle','RBG_PremiumLevelTitle','RBG_LevelCardTitle2','RBG_LevelCardTitle3'][i];
    text(title, x + 12, y + 60, 248, 22, 18);
    const button = ['RBG_OriginalSelectButton','RBG_LevelCardButton1','RBG_LevelCardButton2','RBG_LevelCardButton3'][i];
    box(button, x + 12, y + 70, 248, 26);
    const label = ['RBG_OriginalSelectLabel','RBG_LevelCardAction1','RBG_LevelCardAction2','RBG_LevelCardAction3'][i];
    text(label, x + 12, y + 83, 248, 22, 16);
    const badge = ['RBG_OriginalLevelBadge','RBG_PremiumLevelBadge','RBG_LevelCardBadge2','RBG_LevelCardBadge3'][i];
    move(badge, x + 18, y + 94);
  }
  move('RBG_ObjectivesTitle', 680, 438);
  move('RBG_ObjectivesInfo', 910, 438);
  const y1 = bottom - tap * 2 - 12, y2 = bottom - tap;
  for (const [kind, x, y] of [['None',680,y1],['Goldrush',968,y1],['Defender',680,y2],['Survivor',968,y2]]) {
    box('RBG_' + kind + 'Button', x, y, 272, tap);
    for (const o of objects('RBG_' + kind + 'Label')) o.setString(o.getString().replace(/(?: - |: )SELECTED/g, '\nSELECTED'));
    text('RBG_' + kind + 'Label', x + 8, y + (kind === 'None' ? tap / 2 : tap * .33), 256, kind === 'None' ? tap : 46, 18);
    if (kind !== 'None') text('RBG_' + kind + 'Info', x + 8, y + tap * .79, 256, 22, 14);
  }
}
if (scene === 'Settings') {
  text('SettingsTitle',352,109,576,52,38);
  for (const [label, frame, value, cy] of [["MusicLabel", "MusicToggleBG", "MusicButton", 182], ["VolumeLabel", "VolumeToggleBG", "VolumeButton", 265], ["SoundLabel", "SoundToggleBG", "SFXButton", 348], ["ControlsLabel", "ControlsToggleBG", "ControlsButton", 431]]) {
    const heading = one(label);
    if (heading) { heading.setVerticalTextAlignment('center'); heading.setCharacterSize((label === 'ControlsLabel' || label === 'RBG_DesktopControlLabel') ? 18 : 24); heading.setPosition(375,cy); }
    pair(frame,value,680,cy-30,270,60,26);
  }
  for (const n of ['RBG_DesktopControlLabel','RBG_DesktopControlBG','RBG_DesktopControlButton']) for (const o of objects(n)) o.hide();
  pair('BackBG','BackButton',505,514,270,60,26);
  text('ControlText',296,610,688,36,17);
}
// GameOver uses its editor positions (user-arranged); no runtime repositioning.
if (scene === 'FlightRewards') {
  pair('RBG_NoneButton', 'RBG_NoneLabel', 40, footerTop - 14, 340, tap, 22);
  move('RBG_Completed', 410, footerTop + 26);
  move('RBG_Status', 40, bottom - 4);
}
if (scene === 'EnterName') text('ContinueButton', 470, 400, 340, tap, 30);
if (scene === 'Game') {
  // Gameplay controls use the positions authored in the scene editor.
  text('PauseAddonsText', 476, 522, 328, tap, 28);
}
};
gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.userFunc0x1a68820(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.func = function(runtimeScene, parentEventsFunctionContext) {
let scopeInstanceContainer = null;
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("RBG_TouchLayout"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("RBG_TouchLayout"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.registeredGdjsCallbacks = [];
gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.registeredGdjsCallbacks.push((runtimeScene) => {
    gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.func(runtimeScene, runtimeScene);
})
gdjs.registerRuntimeScenePostEventsCallback(gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.registeredGdjsCallbacks[gdjs.evtsExt__RBG_TouchLayout__onScenePostEvents.registeredGdjsCallbacks.length - 1]);
