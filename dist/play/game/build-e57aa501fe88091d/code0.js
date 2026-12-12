gdjs.LoaderCode = {};
gdjs.LoaderCode.localVariables = [];
gdjs.LoaderCode.idToCallbackMap = new Map();
gdjs.LoaderCode.GDLoaderLogoObjects1= [];
gdjs.LoaderCode.GDLoaderLogoObjects2= [];
gdjs.LoaderCode.GDLoadBarObjects1= [];
gdjs.LoaderCode.GDLoadBarObjects2= [];
gdjs.LoaderCode.GDPlanetObjects1= [];
gdjs.LoaderCode.GDPlanetObjects2= [];
gdjs.LoaderCode.GDPlanetIntroObjects1= [];
gdjs.LoaderCode.GDPlanetIntroObjects2= [];
gdjs.LoaderCode.GDCommanderPortraitObjects1= [];
gdjs.LoaderCode.GDCommanderPortraitObjects2= [];
gdjs.LoaderCode.GDCommsPanelObjects1= [];
gdjs.LoaderCode.GDCommsPanelObjects2= [];
gdjs.LoaderCode.GDCommanderNameTextObjects1= [];
gdjs.LoaderCode.GDCommanderNameTextObjects2= [];
gdjs.LoaderCode.GDCommsDialogueTextObjects1= [];
gdjs.LoaderCode.GDCommsDialogueTextObjects2= [];
gdjs.LoaderCode.GDbuttonBGObjects1= [];
gdjs.LoaderCode.GDbuttonBGObjects2= [];
gdjs.LoaderCode.GDpanelBGObjects1= [];
gdjs.LoaderCode.GDpanelBGObjects2= [];
gdjs.LoaderCode.GDDebrisParticleObjects1= [];
gdjs.LoaderCode.GDDebrisParticleObjects2= [];
gdjs.LoaderCode.GDLargeDebrisParticleObjects1= [];
gdjs.LoaderCode.GDLargeDebrisParticleObjects2= [];
gdjs.LoaderCode.GDAsteroidDebugObjects1= [];
gdjs.LoaderCode.GDAsteroidDebugObjects2= [];
gdjs.LoaderCode.GDMobiledebugObjects1= [];
gdjs.LoaderCode.GDMobiledebugObjects2= [];
gdjs.LoaderCode.GDRBPC_9595BuyButtonObjects1= [];
gdjs.LoaderCode.GDRBPC_9595BuyButtonObjects2= [];
gdjs.LoaderCode.GDRBPC_9595RestoreButtonObjects1= [];
gdjs.LoaderCode.GDRBPC_9595RestoreButtonObjects2= [];
gdjs.LoaderCode.GDRBPC_9595BuyBGObjects1= [];
gdjs.LoaderCode.GDRBPC_9595BuyBGObjects2= [];
gdjs.LoaderCode.GDRBPC_9595RestoreBGObjects1= [];
gdjs.LoaderCode.GDRBPC_9595RestoreBGObjects2= [];
gdjs.LoaderCode.GDRBG_9595NebulaButtonObjects1= [];
gdjs.LoaderCode.GDRBG_9595NebulaButtonObjects2= [];
gdjs.LoaderCode.GDRBG_9595AuroraButtonObjects1= [];
gdjs.LoaderCode.GDRBG_9595AuroraButtonObjects2= [];
gdjs.LoaderCode.GDRBG_9595SolarButtonObjects1= [];
gdjs.LoaderCode.GDRBG_9595SolarButtonObjects2= [];
gdjs.LoaderCode.GDRBG_9595OriginalButtonObjects1= [];
gdjs.LoaderCode.GDRBG_9595OriginalButtonObjects2= [];
gdjs.LoaderCode.GDRBG_9595AccountBGObjects1= [];
gdjs.LoaderCode.GDRBG_9595AccountBGObjects2= [];
gdjs.LoaderCode.GDRBG_9595AccountLabelObjects1= [];
gdjs.LoaderCode.GDRBG_9595AccountLabelObjects2= [];
gdjs.LoaderCode.GDRBG_9595BackButtonObjects1= [];
gdjs.LoaderCode.GDRBG_9595BackButtonObjects2= [];
gdjs.LoaderCode.GDRBG_9595GoldrushButtonObjects1= [];
gdjs.LoaderCode.GDRBG_9595GoldrushButtonObjects2= [];
gdjs.LoaderCode.GDRBG_9595DefenderButtonObjects1= [];
gdjs.LoaderCode.GDRBG_9595DefenderButtonObjects2= [];
gdjs.LoaderCode.GDRBG_9595SurvivorButtonObjects1= [];
gdjs.LoaderCode.GDRBG_9595SurvivorButtonObjects2= [];
gdjs.LoaderCode.GDRBG_9595NoneButtonObjects1= [];
gdjs.LoaderCode.GDRBG_9595NoneButtonObjects2= [];
gdjs.LoaderCode.GDRBG_9595HangarBackdropObjects1= [];
gdjs.LoaderCode.GDRBG_9595HangarBackdropObjects2= [];


gdjs.LoaderCode.userFunc0x14edce0 = function GDJSInlineCode(runtimeScene) {
"use strict";
const loading = runtimeScene.getGame().getGameData().properties.loadingScreen;
loading.backgroundImageResourceName = 'orbit-loading.png';
loading.showProgressBar = true;
};
gdjs.LoaderCode.eventsList0 = function(runtimeScene) {

{


gdjs.LoaderCode.userFunc0x14edce0(runtimeScene);

}


};gdjs.LoaderCode.eventsList1 = function(runtimeScene) {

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
gdjs.copyArray(runtimeScene.getObjects("LoaderLogo"), gdjs.LoaderCode.GDLoaderLogoObjects1);
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "LoadProgress");
}
{gdjs.evtTools.runtimeScene.prioritizeLoadingOfScene(runtimeScene, "TitleScreen");
}
{for(var i = 0, len = gdjs.LoaderCode.GDLoaderLogoObjects1.length ;i < len;++i) {
    gdjs.LoaderCode.GDLoaderLogoObjects1[i].setY(166);
}
}

{ //Subevents
gdjs.LoaderCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "LoadProgress") >= 1.2;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LoadBar"), gdjs.LoaderCode.GDLoadBarObjects1);
gdjs.copyArray(runtimeScene.getObjects("LoaderLogo"), gdjs.LoaderCode.GDLoaderLogoObjects1);
{for(var i = 0, len = gdjs.LoaderCode.GDLoaderLogoObjects1.length ;i < len;++i) {
    gdjs.LoaderCode.GDLoaderLogoObjects1[i].getBehavior("Animation").setAnimationName("LoadingOrbit");
}
}
{for(var i = 0, len = gdjs.LoaderCode.GDLoaderLogoObjects1.length ;i < len;++i) {
    gdjs.LoaderCode.GDLoaderLogoObjects1[i].setWidth(1280);
}
}
{for(var i = 0, len = gdjs.LoaderCode.GDLoaderLogoObjects1.length ;i < len;++i) {
    gdjs.LoaderCode.GDLoaderLogoObjects1[i].setHeight(720);
}
}
{for(var i = 0, len = gdjs.LoaderCode.GDLoaderLogoObjects1.length ;i < len;++i) {
    gdjs.LoaderCode.GDLoaderLogoObjects1[i].setX(0);
}
}
{for(var i = 0, len = gdjs.LoaderCode.GDLoaderLogoObjects1.length ;i < len;++i) {
    gdjs.LoaderCode.GDLoaderLogoObjects1[i].setY(0);
}
}
{for(var i = 0, len = gdjs.LoaderCode.GDLoadBarObjects1.length ;i < len;++i) {
    gdjs.LoaderCode.GDLoadBarObjects1[i].setFillColor("27;55;70");
}
}
{for(var i = 0, len = gdjs.LoaderCode.GDLoadBarObjects1.length ;i < len;++i) {
    gdjs.LoaderCode.GDLoadBarObjects1[i].drawRectangle(476, 591, 804, 597);
}
}
{for(var i = 0, len = gdjs.LoaderCode.GDLoadBarObjects1.length ;i < len;++i) {
    gdjs.LoaderCode.GDLoadBarObjects1[i].setFillColor("102;233;240");
}
}
{for(var i = 0, len = gdjs.LoaderCode.GDLoadBarObjects1.length ;i < len;++i) {
    gdjs.LoaderCode.GDLoadBarObjects1[i].drawRectangle(476, 591, 476 + 328 * gdjs.evtTools.runtimeScene.getSceneLoadingProgress(runtimeScene, "TitleScreen"), 597);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "LoadProgress");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "LoadProgress") >= 1.9;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "TitleScreen", false);
}
}

}


};

gdjs.LoaderCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.LoaderCode.GDLoaderLogoObjects1.length = 0;
gdjs.LoaderCode.GDLoaderLogoObjects2.length = 0;
gdjs.LoaderCode.GDLoadBarObjects1.length = 0;
gdjs.LoaderCode.GDLoadBarObjects2.length = 0;
gdjs.LoaderCode.GDPlanetObjects1.length = 0;
gdjs.LoaderCode.GDPlanetObjects2.length = 0;
gdjs.LoaderCode.GDPlanetIntroObjects1.length = 0;
gdjs.LoaderCode.GDPlanetIntroObjects2.length = 0;
gdjs.LoaderCode.GDCommanderPortraitObjects1.length = 0;
gdjs.LoaderCode.GDCommanderPortraitObjects2.length = 0;
gdjs.LoaderCode.GDCommsPanelObjects1.length = 0;
gdjs.LoaderCode.GDCommsPanelObjects2.length = 0;
gdjs.LoaderCode.GDCommanderNameTextObjects1.length = 0;
gdjs.LoaderCode.GDCommanderNameTextObjects2.length = 0;
gdjs.LoaderCode.GDCommsDialogueTextObjects1.length = 0;
gdjs.LoaderCode.GDCommsDialogueTextObjects2.length = 0;
gdjs.LoaderCode.GDbuttonBGObjects1.length = 0;
gdjs.LoaderCode.GDbuttonBGObjects2.length = 0;
gdjs.LoaderCode.GDpanelBGObjects1.length = 0;
gdjs.LoaderCode.GDpanelBGObjects2.length = 0;
gdjs.LoaderCode.GDDebrisParticleObjects1.length = 0;
gdjs.LoaderCode.GDDebrisParticleObjects2.length = 0;
gdjs.LoaderCode.GDLargeDebrisParticleObjects1.length = 0;
gdjs.LoaderCode.GDLargeDebrisParticleObjects2.length = 0;
gdjs.LoaderCode.GDAsteroidDebugObjects1.length = 0;
gdjs.LoaderCode.GDAsteroidDebugObjects2.length = 0;
gdjs.LoaderCode.GDMobiledebugObjects1.length = 0;
gdjs.LoaderCode.GDMobiledebugObjects2.length = 0;
gdjs.LoaderCode.GDRBPC_9595BuyButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBPC_9595BuyButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBPC_9595RestoreButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBPC_9595RestoreButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBPC_9595BuyBGObjects1.length = 0;
gdjs.LoaderCode.GDRBPC_9595BuyBGObjects2.length = 0;
gdjs.LoaderCode.GDRBPC_9595RestoreBGObjects1.length = 0;
gdjs.LoaderCode.GDRBPC_9595RestoreBGObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595NebulaButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595NebulaButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595AuroraButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595AuroraButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595SolarButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595SolarButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595OriginalButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595OriginalButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595AccountBGObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595AccountBGObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595AccountLabelObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595AccountLabelObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595BackButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595BackButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595GoldrushButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595GoldrushButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595DefenderButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595DefenderButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595SurvivorButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595SurvivorButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595NoneButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595NoneButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595HangarBackdropObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595HangarBackdropObjects2.length = 0;

gdjs.LoaderCode.eventsList1(runtimeScene);
gdjs.LoaderCode.GDLoaderLogoObjects1.length = 0;
gdjs.LoaderCode.GDLoaderLogoObjects2.length = 0;
gdjs.LoaderCode.GDLoadBarObjects1.length = 0;
gdjs.LoaderCode.GDLoadBarObjects2.length = 0;
gdjs.LoaderCode.GDPlanetObjects1.length = 0;
gdjs.LoaderCode.GDPlanetObjects2.length = 0;
gdjs.LoaderCode.GDPlanetIntroObjects1.length = 0;
gdjs.LoaderCode.GDPlanetIntroObjects2.length = 0;
gdjs.LoaderCode.GDCommanderPortraitObjects1.length = 0;
gdjs.LoaderCode.GDCommanderPortraitObjects2.length = 0;
gdjs.LoaderCode.GDCommsPanelObjects1.length = 0;
gdjs.LoaderCode.GDCommsPanelObjects2.length = 0;
gdjs.LoaderCode.GDCommanderNameTextObjects1.length = 0;
gdjs.LoaderCode.GDCommanderNameTextObjects2.length = 0;
gdjs.LoaderCode.GDCommsDialogueTextObjects1.length = 0;
gdjs.LoaderCode.GDCommsDialogueTextObjects2.length = 0;
gdjs.LoaderCode.GDbuttonBGObjects1.length = 0;
gdjs.LoaderCode.GDbuttonBGObjects2.length = 0;
gdjs.LoaderCode.GDpanelBGObjects1.length = 0;
gdjs.LoaderCode.GDpanelBGObjects2.length = 0;
gdjs.LoaderCode.GDDebrisParticleObjects1.length = 0;
gdjs.LoaderCode.GDDebrisParticleObjects2.length = 0;
gdjs.LoaderCode.GDLargeDebrisParticleObjects1.length = 0;
gdjs.LoaderCode.GDLargeDebrisParticleObjects2.length = 0;
gdjs.LoaderCode.GDAsteroidDebugObjects1.length = 0;
gdjs.LoaderCode.GDAsteroidDebugObjects2.length = 0;
gdjs.LoaderCode.GDMobiledebugObjects1.length = 0;
gdjs.LoaderCode.GDMobiledebugObjects2.length = 0;
gdjs.LoaderCode.GDRBPC_9595BuyButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBPC_9595BuyButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBPC_9595RestoreButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBPC_9595RestoreButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBPC_9595BuyBGObjects1.length = 0;
gdjs.LoaderCode.GDRBPC_9595BuyBGObjects2.length = 0;
gdjs.LoaderCode.GDRBPC_9595RestoreBGObjects1.length = 0;
gdjs.LoaderCode.GDRBPC_9595RestoreBGObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595NebulaButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595NebulaButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595AuroraButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595AuroraButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595SolarButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595SolarButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595OriginalButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595OriginalButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595AccountBGObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595AccountBGObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595AccountLabelObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595AccountLabelObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595BackButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595BackButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595GoldrushButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595GoldrushButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595DefenderButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595DefenderButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595SurvivorButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595SurvivorButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595NoneButtonObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595NoneButtonObjects2.length = 0;
gdjs.LoaderCode.GDRBG_9595HangarBackdropObjects1.length = 0;
gdjs.LoaderCode.GDRBG_9595HangarBackdropObjects2.length = 0;


return;

}

gdjs['LoaderCode'] = gdjs.LoaderCode;
