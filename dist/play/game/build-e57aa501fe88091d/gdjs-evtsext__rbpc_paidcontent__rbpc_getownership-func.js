
if (typeof gdjs.evtsExt__RBPC_PaidContent__RBPC_GetOwnership !== "undefined") {
  gdjs.evtsExt__RBPC_PaidContent__RBPC_GetOwnership.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__RBPC_PaidContent__RBPC_GetOwnership = {};
gdjs.evtsExt__RBPC_PaidContent__RBPC_GetOwnership.idToCallbackMap = new Map();


gdjs.evtsExt__RBPC_PaidContent__RBPC_GetOwnership.userFunc0x1a68820 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
const nativeOwnership = eventsFunctionContext.globalVariablesForExtension.get("RBPC_Ownership").getAsString();
eventsFunctionContext.returnValue = nativeOwnership === "Owned" || window.RBGAccount?.isOwned() ? "Owned" : nativeOwnership;
};
gdjs.evtsExt__RBPC_PaidContent__RBPC_GetOwnership.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__RBPC_PaidContent__RBPC_GetOwnership.userFunc0x1a68820(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__RBPC_PaidContent__RBPC_GetOwnership.func = function(runtimeScene, parentEventsFunctionContext) {
let scopeInstanceContainer = null;
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("RBPC_PaidContent"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("RBPC_PaidContent"),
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


gdjs.evtsExt__RBPC_PaidContent__RBPC_GetOwnership.eventsList0(runtimeScene, eventsFunctionContext);


return "" + eventsFunctionContext.returnValue;
}

gdjs.evtsExt__RBPC_PaidContent__RBPC_GetOwnership.registeredGdjsCallbacks = [];