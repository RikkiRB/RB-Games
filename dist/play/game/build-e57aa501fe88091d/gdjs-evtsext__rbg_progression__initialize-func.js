
if (typeof gdjs.evtsExt__RBG_Progression__Initialize !== "undefined") {
  gdjs.evtsExt__RBG_Progression__Initialize.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__RBG_Progression__Initialize = {};
gdjs.evtsExt__RBG_Progression__Initialize.idToCallbackMap = new Map();


gdjs.evtsExt__RBG_Progression__Initialize.userFunc0x1a68820 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
  // PERIGEE PANIC: local-player progression service.
  // Paid entitlements and shared multiplayer match state are deliberately separate.
  // Future multiplayer must submit verified local-player rewards through this boundary.
  (function installRBGProgression(runtimeScene) {
    const game = runtimeScene.getGame();
    if (game.__rbgProgression && game.__rbgProgression.version === 2) return;
    const variables = game.getVariables();
    const catalogue = Object.freeze({
      trail_original: Object.freeze({name:"Original", price:0}),
      trail_nebula: Object.freeze({name:"Nebula", price:50}),
      trail_aurora: Object.freeze({name:"Rainbow", price:100}),
      trail_solar: Object.freeze({name:"Solar", price:150})
    });
    const objectives = Object.freeze({
      none: Object.freeze({name:"No objective", reward:0}),
      goldrush: Object.freeze({name:"Gold Rush", reward:20}),
      defender: Object.freeze({name:"Rock Defender", reward:15}),
      survivor: Object.freeze({name:"Orbit Keeper", reward:15})
    });
    const profiles = new Map();
    let activeId = "";
    let active = null;
    let message = "";
    let saveOK = true;
    let runSerial = 0;
    let storage = null;
    try { storage = globalThis.localStorage; } catch (error) { saveOK = false; }
    const integer = (value) => {
      const number = Number(value);
      return Number.isFinite(number) ? Math.max(0, Math.min(1000000000, Math.floor(number))) : 0;
    };
    const keyFor = (id) => "RB_GAMES_PERIGEE_PROGRESS_V1:" + encodeURIComponent(id);
    const defaultProfile = () => ({
      schemaVersion:1, gold:0, collected:0, completed:0, diamonds:0, diamondsCollected:0,
      unlocks:{trail_original:true, trail_nebula:false, trail_aurora:false, trail_solar:false},
      selectedTrail:"trail_original", selectedObjective:"none", claims:[]
    });
    const sanitise = (raw) => {
      const clean = defaultProfile();
      if (!raw || typeof raw !== "object" || raw.schemaVersion !== 1) return clean;
      clean.gold = integer(raw.gold);
    clean.diamonds = integer(raw.diamonds);
    clean.diamondsCollected = integer(raw.diamondsCollected);
      clean.collected = integer(raw.collected);
      clean.completed = integer(raw.completed);
      for (const id of Object.keys(catalogue)) {
        if (id !== "trail_original") clean.unlocks[id] = !!(raw.unlocks && raw.unlocks[id] === true);
      }
      if (typeof raw.selectedTrail === "string" && clean.unlocks[raw.selectedTrail] === true)
        clean.selectedTrail = raw.selectedTrail;
      if (Object.prototype.hasOwnProperty.call(objectives, raw.selectedObjective))
        clean.selectedObjective = raw.selectedObjective;
      if (Array.isArray(raw.claims))
        clean.claims = raw.claims.filter((id) => typeof id === "string" && id.length <= 300).slice(-1024);
      return clean;
    };
    const n = (name, value) => variables.get(name).setNumber(value);
    const s = (name, value) => variables.get(name).setString(value);
    function mirror() {
      if (!active) return;
      n("RBG_LocalGold", active.gold);
    n("RBG_LocalDiamonds", active.diamonds);
    n("RBG_LocalDiamondsCollected", active.diamondsCollected);
      n("RBG_LocalCollected", active.collected);
      n("RBG_LocalCompleted", active.completed);
      n("RBG_LocalSaveOK", saveOK ? 1 : 0);
      n("RBG_LocalOwnedNebula", active.unlocks.trail_nebula ? 1 : 0);
      n("RBG_LocalOwnedAurora", active.unlocks.trail_aurora ? 1 : 0);
      n("RBG_LocalOwnedSolar", active.unlocks.trail_solar ? 1 : 0);
      n("RBG_PriceNebula", catalogue.trail_nebula.price);
      n("RBG_PriceAurora", catalogue.trail_aurora.price);
      n("RBG_PriceSolar", catalogue.trail_solar.price);
      s("RBG_LocalTrail", active.selectedTrail);
      s("RBG_LocalObjective", active.selectedObjective);
      s("RBG_LocalStatus", saveOK ? message : "Progress cannot be saved on this device right now.");
    }
    function useProfile(profileId) {
      const id = String(profileId || "local").trim().slice(0, 200) || "local";
      if (id === activeId && active) { mirror(); return; }
      activeId = id;
      message = "";
      if (!profiles.has(id)) {
        let data = null;
        try {
          const raw = storage && storage.getItem(keyFor(id));
          if (raw) data = JSON.parse(raw);
        } catch (error) {
          saveOK = false;
        }
        profiles.set(id, sanitise(data));
      }
      active = profiles.get(id);
      mirror();
    }
    function reject(text) {
      message = text;
      mirror();
      return false;
    }
    function ownerAllowed(ownerId) {
      return active && String(ownerId) === activeId;
    }
    function commit(next, text) {
      try {
        if (!storage) throw new Error("Local save unavailable");
        storage.setItem(keyFor(activeId), JSON.stringify(next));
        saveOK = true;
      } catch (error) {
        // Keep earned progress for this session and tell the player it is unsaved.
        saveOK = false;
      }
      active = next;
      profiles.set(activeId, next);
      message = text;
      mirror();
      return true;
    }
    function claim(ownerId, claimId, mutate, text) {
      if (!ownerAllowed(ownerId)) return reject("Reward belongs to a different player.");
      if (typeof claimId !== "string" || !claimId || claimId.length > 300)
        return reject("Invalid reward claim.");
      if (active.claims.indexOf(claimId) !== -1) return false;
      const next = JSON.parse(JSON.stringify(active));
      mutate(next);
      next.claims.push(claimId);
      next.claims = next.claims.slice(-1024);
      return commit(next, text);
    }
    function awardGold(ownerId, amount, claimId) {
      const count = Number(amount);
      if (!Number.isInteger(count) || count <= 0 || count > 1000000)
        return reject("Invalid gold reward.");
      return claim(ownerId, claimId, (next) => {
        next.gold = integer(next.gold + count);
        next.collected = integer(next.collected + count);
      }, "Collected " + count + " gold.");
    }
    function awardDiamonds(ownerId, amount, claimId) {
    const count = Number(amount);
    if (!Number.isInteger(count) || count <= 0 || count > 1000000)
      return reject("Invalid cosmic diamond reward.");
    return claim(ownerId, claimId, (next) => {
      next.diamonds = integer(next.diamonds + count);
      next.diamondsCollected = integer(next.diamondsCollected + count);
    }, "Collected " + count + " cosmic diamonds.");
  }
  function unlockTrail(ownerId, trailId) {
      if (!ownerAllowed(ownerId)) return reject("This reward belongs to a different player.");
      if (!Object.prototype.hasOwnProperty.call(catalogue, trailId))
        return reject("This item is not in the earned trail collection.");
      if (active.unlocks[trailId]) return reject("Already unlocked. Choose Equip to use it.");
      const cost = catalogue[trailId].price;
      if (active.gold < cost) return reject("Collect " + (cost - active.gold) + " more gold.");
      const next = JSON.parse(JSON.stringify(active));
      next.gold -= cost;
      next.unlocks[trailId] = true;
      return commit(next, catalogue[trailId].name + " unlocked. Choose Equip to use it.");
    }
    function equipTrail(ownerId, trailId) {
      if (!ownerAllowed(ownerId)) return reject("This reward belongs to a different player.");
      if (!Object.prototype.hasOwnProperty.call(catalogue, trailId) || !active.unlocks[trailId])
        return reject("Unlock this earned trail before equipping it.");
      const next = JSON.parse(JSON.stringify(active));
      next.selectedTrail = trailId;
      return commit(next, catalogue[trailId].name + " trail equipped.");
    }
    function selectObjective(ownerId, objectiveId) {
      if (!ownerAllowed(ownerId)) return reject("This objective belongs to a different player.");
      if (!Object.prototype.hasOwnProperty.call(objectives, objectiveId))
        return reject("Unknown objective.");
      const next = JSON.parse(JSON.stringify(active));
      next.selectedObjective = objectiveId;
      return commit(next, objectiveId === "none" ? "Objectives turned off for the next run."
        : objectives[objectiveId].name + " selected for your next run.");
    }
    function completeObjective(ownerId, objectiveId, claimId) {
      if (!Object.prototype.hasOwnProperty.call(objectives, objectiveId) || objectiveId === "none")
        return false;
      const reward = objectives[objectiveId].reward;
      return claim(ownerId, claimId, (next) => {
        next.gold = integer(next.gold + reward);
        next.completed = integer(next.completed + 1);
      }, "Objective complete! +" + reward + " gold.");
    }
    function startRun(scene) {
      useProfile(variables.get("RBG_LocalProfileId").getAsString());
      const sv = scene.getVariables();
      const runId = activeId + ":single:" + Date.now() + ":" + (++runSerial);
      sv.get("RBG_RunId").setString(runId);
      sv.get("RBG_CurrentObjective").setString(active.selectedObjective);
      for (const name of ["RBG_RunGold", "RBG_RunKills", "RBG_GoalTime", "RBG_GoalState",
        "RBG_MeteorCount", "RBG_DropSerial", "RBG_RunDiamonds", "RBG_DiamondMeteorAssigned", "RBG_DiamondDropSerial"]) sv.get(name).setNumber(0);
      n("RBG_LastRunGold", 0);
    n("RBG_LastRunDiamonds", 0);
      n("RBG_LastRunBonus", 0);
    }
    game.__rbgProgression = {
      version:2, useProfile, awardGold, awardDiamonds, unlockTrail, equipTrail, selectObjective,
      completeObjective, startRun,
      getProfileSnapshot:() => active ? JSON.parse(JSON.stringify(active)) : null
    };
  })(runtimeScene);
  runtimeScene.getGame().__rbgProgression.useProfile(
    runtimeScene.getGame().getVariables().get("RBG_LocalProfileId").getAsString()
  );
};
gdjs.evtsExt__RBG_Progression__Initialize.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__RBG_Progression__Initialize.userFunc0x1a68820(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__RBG_Progression__Initialize.func = function(runtimeScene, parentEventsFunctionContext) {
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
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__RBG_Progression__Initialize.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__RBG_Progression__Initialize.registeredGdjsCallbacks = [];