
if (typeof gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeProduct !== "undefined") {
  gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeProduct.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeProduct = {};
gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeProduct.idToCallbackMap = new Map();


gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeProduct.userFunc0x2e872b8 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
const id = eventsFunctionContext.getArgument("id");
const variableName = eventsFunctionContext.getArgument("variableName");
if (window.RBGStorefront) {
  runtimeScene.getVariables().get(variableName).fromJSObject(window.RBGStorefront.snapshot(id));
  window.RBGStorefront.attach(runtimeScene);
} else gdjs.evtsExt__InAppPurchase__GetProduct.func(runtimeScene, id, variableName);
};
gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeProduct.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeProduct.userFunc0x2e872b8(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeProduct.func = function(runtimeScene, id, variableName, parentEventsFunctionContext) {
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
if (argName === "id") return id;
if (argName === "variableName") return variableName;
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeProduct.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__RBPC_PaidContent__RBPC_NativeProduct.registeredGdjsCallbacks = [];