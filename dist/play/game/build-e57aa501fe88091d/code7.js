gdjs.LeaderboardCode = {};
gdjs.LeaderboardCode.localVariables = [];
gdjs.LeaderboardCode.idToCallbackMap = new Map();
gdjs.LeaderboardCode.GDPlanetObjects1= [];
gdjs.LeaderboardCode.GDPlanetObjects2= [];
gdjs.LeaderboardCode.GDPlanetIntroObjects1= [];
gdjs.LeaderboardCode.GDPlanetIntroObjects2= [];
gdjs.LeaderboardCode.GDCommanderPortraitObjects1= [];
gdjs.LeaderboardCode.GDCommanderPortraitObjects2= [];
gdjs.LeaderboardCode.GDCommsPanelObjects1= [];
gdjs.LeaderboardCode.GDCommsPanelObjects2= [];
gdjs.LeaderboardCode.GDCommanderNameTextObjects1= [];
gdjs.LeaderboardCode.GDCommanderNameTextObjects2= [];
gdjs.LeaderboardCode.GDCommsDialogueTextObjects1= [];
gdjs.LeaderboardCode.GDCommsDialogueTextObjects2= [];
gdjs.LeaderboardCode.GDbuttonBGObjects1= [];
gdjs.LeaderboardCode.GDbuttonBGObjects2= [];
gdjs.LeaderboardCode.GDpanelBGObjects1= [];
gdjs.LeaderboardCode.GDpanelBGObjects2= [];
gdjs.LeaderboardCode.GDDebrisParticleObjects1= [];
gdjs.LeaderboardCode.GDDebrisParticleObjects2= [];
gdjs.LeaderboardCode.GDLargeDebrisParticleObjects1= [];
gdjs.LeaderboardCode.GDLargeDebrisParticleObjects2= [];
gdjs.LeaderboardCode.GDAsteroidDebugObjects1= [];
gdjs.LeaderboardCode.GDAsteroidDebugObjects2= [];
gdjs.LeaderboardCode.GDMobiledebugObjects1= [];
gdjs.LeaderboardCode.GDMobiledebugObjects2= [];
gdjs.LeaderboardCode.GDRBPC_9595BuyButtonObjects1= [];
gdjs.LeaderboardCode.GDRBPC_9595BuyButtonObjects2= [];
gdjs.LeaderboardCode.GDRBPC_9595RestoreButtonObjects1= [];
gdjs.LeaderboardCode.GDRBPC_9595RestoreButtonObjects2= [];
gdjs.LeaderboardCode.GDRBPC_9595BuyBGObjects1= [];
gdjs.LeaderboardCode.GDRBPC_9595BuyBGObjects2= [];
gdjs.LeaderboardCode.GDRBPC_9595RestoreBGObjects1= [];
gdjs.LeaderboardCode.GDRBPC_9595RestoreBGObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595NebulaButtonObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595NebulaButtonObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595AuroraButtonObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595AuroraButtonObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595SolarButtonObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595SolarButtonObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595OriginalButtonObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595OriginalButtonObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595AccountBGObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595AccountBGObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595AccountLabelObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595AccountLabelObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595BackButtonObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595BackButtonObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595GoldrushButtonObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595GoldrushButtonObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595DefenderButtonObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595DefenderButtonObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595SurvivorButtonObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595SurvivorButtonObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595NoneButtonObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595NoneButtonObjects2= [];
gdjs.LeaderboardCode.GDRBG_9595HangarBackdropObjects1= [];
gdjs.LeaderboardCode.GDRBG_9595HangarBackdropObjects2= [];


gdjs.LeaderboardCode.userFunc0x356d428 = function GDJSInlineCode(runtimeScene) {
"use strict";
const sound = gdjs.evtTools.sound;
const globals = runtimeScene.getGame().getVariables();
const level = globals.get('MusicVolume').getAsNumber() * globals.get('MusicEnabled').getAsNumber();
if (!sound.isSoundOnChannelPlaying(runtimeScene, 1)) {
  sound.playSoundOnChannel(runtimeScene, 'orbit_breaker_title_loop.wav', 1, true, level * 0.60, 1);
} else {
  sound.setSoundOnChannelVolume(runtimeScene, 1, level * 0.60);
}
sound.setSoundOnChannelVolume(runtimeScene, 2, level * 0.32);
};
gdjs.LeaderboardCode.eventsList0 = function(runtimeScene) {

{


gdjs.LeaderboardCode.userFunc0x356d428(runtimeScene);

}


};gdjs.LeaderboardCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtsExt__RBG_Onboarding__Initialize.func(runtimeScene, null);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.leaderboards.displayLeaderboard(runtimeScene, "9b4b3660-faa2-4f22-99aa-39df3eaf65a6", true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.leaderboards.hasPlayerJustClosedLeaderboardView();
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "TitleScreen", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 3);
}
{gdjs.evtTools.sound.stopSoundOnChannel(runtimeScene, 4);
}

{ //Subevents
gdjs.LeaderboardCode.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.LeaderboardCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LeaderboardCode.GDPlanetObjects1.length = 0;
gdjs.LeaderboardCode.GDPlanetObjects2.length = 0;
gdjs.LeaderboardCode.GDPlanetIntroObjects1.length = 0;
gdjs.LeaderboardCode.GDPlanetIntroObjects2.length = 0;
gdjs.LeaderboardCode.GDCommanderPortraitObjects1.length = 0;
gdjs.LeaderboardCode.GDCommanderPortraitObjects2.length = 0;
gdjs.LeaderboardCode.GDCommsPanelObjects1.length = 0;
gdjs.LeaderboardCode.GDCommsPanelObjects2.length = 0;
gdjs.LeaderboardCode.GDCommanderNameTextObjects1.length = 0;
gdjs.LeaderboardCode.GDCommanderNameTextObjects2.length = 0;
gdjs.LeaderboardCode.GDCommsDialogueTextObjects1.length = 0;
gdjs.LeaderboardCode.GDCommsDialogueTextObjects2.length = 0;
gdjs.LeaderboardCode.GDbuttonBGObjects1.length = 0;
gdjs.LeaderboardCode.GDbuttonBGObjects2.length = 0;
gdjs.LeaderboardCode.GDpanelBGObjects1.length = 0;
gdjs.LeaderboardCode.GDpanelBGObjects2.length = 0;
gdjs.LeaderboardCode.GDDebrisParticleObjects1.length = 0;
gdjs.LeaderboardCode.GDDebrisParticleObjects2.length = 0;
gdjs.LeaderboardCode.GDLargeDebrisParticleObjects1.length = 0;
gdjs.LeaderboardCode.GDLargeDebrisParticleObjects2.length = 0;
gdjs.LeaderboardCode.GDAsteroidDebugObjects1.length = 0;
gdjs.LeaderboardCode.GDAsteroidDebugObjects2.length = 0;
gdjs.LeaderboardCode.GDMobiledebugObjects1.length = 0;
gdjs.LeaderboardCode.GDMobiledebugObjects2.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595BuyButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595BuyButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595RestoreButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595RestoreButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595BuyBGObjects1.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595BuyBGObjects2.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595RestoreBGObjects1.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595RestoreBGObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595NebulaButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595NebulaButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AuroraButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AuroraButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595SolarButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595SolarButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595OriginalButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595OriginalButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AccountBGObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AccountBGObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AccountLabelObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AccountLabelObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595BackButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595BackButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595GoldrushButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595GoldrushButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595DefenderButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595DefenderButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595SurvivorButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595SurvivorButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595NoneButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595NoneButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595HangarBackdropObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595HangarBackdropObjects2.length = 0;

gdjs.LeaderboardCode.eventsList1(runtimeScene);
gdjs.LeaderboardCode.GDPlanetObjects1.length = 0;
gdjs.LeaderboardCode.GDPlanetObjects2.length = 0;
gdjs.LeaderboardCode.GDPlanetIntroObjects1.length = 0;
gdjs.LeaderboardCode.GDPlanetIntroObjects2.length = 0;
gdjs.LeaderboardCode.GDCommanderPortraitObjects1.length = 0;
gdjs.LeaderboardCode.GDCommanderPortraitObjects2.length = 0;
gdjs.LeaderboardCode.GDCommsPanelObjects1.length = 0;
gdjs.LeaderboardCode.GDCommsPanelObjects2.length = 0;
gdjs.LeaderboardCode.GDCommanderNameTextObjects1.length = 0;
gdjs.LeaderboardCode.GDCommanderNameTextObjects2.length = 0;
gdjs.LeaderboardCode.GDCommsDialogueTextObjects1.length = 0;
gdjs.LeaderboardCode.GDCommsDialogueTextObjects2.length = 0;
gdjs.LeaderboardCode.GDbuttonBGObjects1.length = 0;
gdjs.LeaderboardCode.GDbuttonBGObjects2.length = 0;
gdjs.LeaderboardCode.GDpanelBGObjects1.length = 0;
gdjs.LeaderboardCode.GDpanelBGObjects2.length = 0;
gdjs.LeaderboardCode.GDDebrisParticleObjects1.length = 0;
gdjs.LeaderboardCode.GDDebrisParticleObjects2.length = 0;
gdjs.LeaderboardCode.GDLargeDebrisParticleObjects1.length = 0;
gdjs.LeaderboardCode.GDLargeDebrisParticleObjects2.length = 0;
gdjs.LeaderboardCode.GDAsteroidDebugObjects1.length = 0;
gdjs.LeaderboardCode.GDAsteroidDebugObjects2.length = 0;
gdjs.LeaderboardCode.GDMobiledebugObjects1.length = 0;
gdjs.LeaderboardCode.GDMobiledebugObjects2.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595BuyButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595BuyButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595RestoreButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595RestoreButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595BuyBGObjects1.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595BuyBGObjects2.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595RestoreBGObjects1.length = 0;
gdjs.LeaderboardCode.GDRBPC_9595RestoreBGObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595NebulaButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595NebulaButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AuroraButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AuroraButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595SolarButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595SolarButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595OriginalButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595OriginalButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AccountBGObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AccountBGObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AccountLabelObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595AccountLabelObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595BackButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595BackButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595GoldrushButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595GoldrushButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595DefenderButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595DefenderButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595SurvivorButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595SurvivorButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595NoneButtonObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595NoneButtonObjects2.length = 0;
gdjs.LeaderboardCode.GDRBG_9595HangarBackdropObjects1.length = 0;
gdjs.LeaderboardCode.GDRBG_9595HangarBackdropObjects2.length = 0;


return;

}

gdjs['LeaderboardCode'] = gdjs.LeaderboardCode;
