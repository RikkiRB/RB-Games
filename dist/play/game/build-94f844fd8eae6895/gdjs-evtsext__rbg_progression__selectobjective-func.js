
if (typeof gdjs.evtsExt__RBG_Progression__SelectObjective !== "undefined") {
  gdjs.evtsExt__RBG_Progression__SelectObjective.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__RBG_Progression__SelectObjective = {};
gdjs.evtsExt__RBG_Progression__SelectObjective.idToCallbackMap = new Map();


gdjs.evtsExt__RBG_Progression__SelectObjective.userFunc0x32ef3e0 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
  runtimeScene.getGame().__rbgProgression.selectObjective(eventsFunctionContext.getArgument("OwnerId"), String(eventsFunctionContext.getArgument("ObjectiveId")));
};
gdjs.evtsExt__RBG_Progression__SelectObjective.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__RBG_Progression__SelectObjective.userFunc0x32ef3e0(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__RBG_Progression__SelectObjective.func = function(runtimeScene, OwnerId, ObjectiveId, parentEventsFunctionContext) {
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
if (argName === "ObjectiveId") return ObjectiveId;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__RBG_Progression__SelectObjective.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__RBG_Progression__SelectObjective.registeredGdjsCallbacks = [];