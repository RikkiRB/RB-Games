
if (typeof gdjs.evtsExt__RBG_Progression__AwardDiamonds !== "undefined") {
  gdjs.evtsExt__RBG_Progression__AwardDiamonds.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__RBG_Progression__AwardDiamonds = {};
gdjs.evtsExt__RBG_Progression__AwardDiamonds.idToCallbackMap = new Map();


gdjs.evtsExt__RBG_Progression__AwardDiamonds.userFunc0x1a68820 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
  const accepted = runtimeScene.getGame().__rbgProgression.awardDiamonds(eventsFunctionContext.getArgument("OwnerId"), Number(eventsFunctionContext.getArgument("Amount")), String(eventsFunctionContext.getArgument("ClaimId")));
runtimeScene.getGame().getVariables().get("RBG_LastDiamondAwardAccepted").setNumber(accepted ? 1 : 0);
};
gdjs.evtsExt__RBG_Progression__AwardDiamonds.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__RBG_Progression__AwardDiamonds.userFunc0x1a68820(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__RBG_Progression__AwardDiamonds.func = function(runtimeScene, OwnerId, Amount, ClaimId, parentEventsFunctionContext) {
let scopeInstanceContainer = null;
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("RBG_Progression"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("RBG_Progression"),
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
if (argName === "OwnerId") return OwnerId;
if (argName === "Amount") return Amount;
if (argName === "ClaimId") return ClaimId;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__RBG_Progression__AwardDiamonds.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__RBG_Progression__AwardDiamonds.registeredGdjsCallbacks = [];