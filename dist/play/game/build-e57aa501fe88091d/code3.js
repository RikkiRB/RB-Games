gdjs.EnterNameCode = {};
gdjs.EnterNameCode.localVariables = [];
gdjs.EnterNameCode.idToCallbackMap = new Map();
gdjs.EnterNameCode.GDContinueButtonObjects1= [];
gdjs.EnterNameCode.GDContinueButtonObjects2= [];
gdjs.EnterNameCode.GDSubtitleTextObjects1= [];
gdjs.EnterNameCode.GDSubtitleTextObjects2= [];
gdjs.EnterNameCode.GDPlayerNameInputObjects1= [];
gdjs.EnterNameCode.GDPlayerNameInputObjects2= [];
gdjs.EnterNameCode.GDstarbgObjects1= [];
gdjs.EnterNameCode.GDstarbgObjects2= [];
gdjs.EnterNameCode.GDEnterNameTextObjects1= [];
gdjs.EnterNameCode.GDEnterNameTextObjects2= [];
gdjs.EnterNameCode.GDPlanetObjects1= [];
gdjs.EnterNameCode.GDPlanetObjects2= [];
gdjs.EnterNameCode.GDPlanetIntroObjects1= [];
gdjs.EnterNameCode.GDPlanetIntroObjects2= [];
gdjs.EnterNameCode.GDCommanderPortraitObjects1= [];
gdjs.EnterNameCode.GDCommanderPortraitObjects2= [];
gdjs.EnterNameCode.GDCommsPanelObjects1= [];
gdjs.EnterNameCode.GDCommsPanelObjects2= [];
gdjs.EnterNameCode.GDCommanderNameTextObjects1= [];
gdjs.EnterNameCode.GDCommanderNameTextObjects2= [];
gdjs.EnterNameCode.GDCommsDialogueTextObjects1= [];
gdjs.EnterNameCode.GDCommsDialogueTextObjects2= [];
gdjs.EnterNameCode.GDbuttonBGObjects1= [];
gdjs.EnterNameCode.GDbuttonBGObjects2= [];
gdjs.EnterNameCode.GDpanelBGObjects1= [];
gdjs.EnterNameCode.GDpanelBGObjects2= [];
gdjs.EnterNameCode.GDDebrisParticleObjects1= [];
gdjs.EnterNameCode.GDDebrisParticleObjects2= [];
gdjs.EnterNameCode.GDLargeDebrisParticleObjects1= [];
gdjs.EnterNameCode.GDLargeDebrisParticleObjects2= [];
gdjs.EnterNameCode.GDAsteroidDebugObjects1= [];
gdjs.EnterNameCode.GDAsteroidDebugObjects2= [];
gdjs.EnterNameCode.GDMobiledebugObjects1= [];
gdjs.EnterNameCode.GDMobiledebugObjects2= [];
gdjs.EnterNameCode.GDRBPC_9595BuyButtonObjects1= [];
gdjs.EnterNameCode.GDRBPC_9595BuyButtonObjects2= [];
gdjs.EnterNameCode.GDRBPC_9595RestoreButtonObjects1= [];
gdjs.EnterNameCode.GDRBPC_9595RestoreButtonObjects2= [];
gdjs.EnterNameCode.GDRBPC_9595BuyBGObjects1= [];
gdjs.EnterNameCode.GDRBPC_9595BuyBGObjects2= [];
gdjs.EnterNameCode.GDRBPC_9595RestoreBGObjects1= [];
gdjs.EnterNameCode.GDRBPC_9595RestoreBGObjects2= [];
gdjs.EnterNameCode.GDRBG_9595NebulaButtonObjects1= [];
gdjs.EnterNameCode.GDRBG_9595NebulaButtonObjects2= [];
gdjs.EnterNameCode.GDRBG_9595AuroraButtonObjects1= [];
gdjs.EnterNameCode.GDRBG_9595AuroraButtonObjects2= [];
gdjs.EnterNameCode.GDRBG_9595SolarButtonObjects1= [];
gdjs.EnterNameCode.GDRBG_9595SolarButtonObjects2= [];
gdjs.EnterNameCode.GDRBG_9595OriginalButtonObjects1= [];
gdjs.EnterNameCode.GDRBG_9595OriginalButtonObjects2= [];
gdjs.EnterNameCode.GDRBG_9595AccountBGObjects1= [];
gdjs.EnterNameCode.GDRBG_9595AccountBGObjects2= [];
gdjs.EnterNameCode.GDRBG_9595AccountLabelObjects1= [];
gdjs.EnterNameCode.GDRBG_9595AccountLabelObjects2= [];
gdjs.EnterNameCode.GDRBG_9595BackButtonObjects1= [];
gdjs.EnterNameCode.GDRBG_9595BackButtonObjects2= [];
gdjs.EnterNameCode.GDRBG_9595GoldrushButtonObjects1= [];
gdjs.EnterNameCode.GDRBG_9595GoldrushButtonObjects2= [];
gdjs.EnterNameCode.GDRBG_9595DefenderButtonObjects1= [];
gdjs.EnterNameCode.GDRBG_9595DefenderButtonObjects2= [];
gdjs.EnterNameCode.GDRBG_9595SurvivorButtonObjects1= [];
gdjs.EnterNameCode.GDRBG_9595SurvivorButtonObjects2= [];
gdjs.EnterNameCode.GDRBG_9595NoneButtonObjects1= [];
gdjs.EnterNameCode.GDRBG_9595NoneButtonObjects2= [];
gdjs.EnterNameCode.GDRBG_9595HangarBackdropObjects1= [];
gdjs.EnterNameCode.GDRBG_9595HangarBackdropObjects2= [];


gdjs.EnterNameCode.mapOfGDgdjs_9546EnterNameCode_9546GDContinueButtonObjects1Objects = Hashtable.newFrom({"ContinueButton": gdjs.EnterNameCode.GDContinueButtonObjects1});
gdjs.EnterNameCode.userFunc0x14edce0 = function GDJSInlineCode(runtimeScene) {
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
gdjs.EnterNameCode.eventsList0 = function(runtimeScene) {

{


gdjs.EnterNameCode.userFunc0x14edce0(runtimeScene);

}


};gdjs.EnterNameCode.eventsList1 = function(runtimeScene) {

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
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.systemInfo.hasTouchScreen(runtimeScene);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SubtitleText"), gdjs.EnterNameCode.GDSubtitleTextObjects1);
{for(var i = 0, len = gdjs.EnterNameCode.GDSubtitleTextObjects1.length ;i < len;++i) {
    gdjs.EnterNameCode.GDSubtitleTextObjects1[i].getBehavior("Text").setText("TOUCH & HOLD — AIM • BOOST • FIRE" + gdjs.evtTools.string.newLine() + "RELEASE — COAST" + gdjs.evtTools.string.newLine());
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SubtitleText"), gdjs.EnterNameCode.GDSubtitleTextObjects1);
{for(var i = 0, len = gdjs.EnterNameCode.GDSubtitleTextObjects1.length ;i < len;++i) {
    gdjs.EnterNameCode.GDSubtitleTextObjects1[i].getBehavior("Text").setText("AIM — Mouse" + gdjs.evtTools.string.newLine() + "THRUST — W / ↑" + gdjs.evtTools.string.newLine() + "BRAKE — S / ↓" + gdjs.evtTools.string.newLine() + "FIRE — Left Click" + gdjs.evtTools.string.newLine());
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ContinueButton"), gdjs.EnterNameCode.GDContinueButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.EnterNameCode.mapOfGDgdjs_9546EnterNameCode_9546GDContinueButtonObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PlayerNameInput"), gdjs.EnterNameCode.GDPlayerNameInputObjects1);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(39).setString((( gdjs.EnterNameCode.GDPlayerNameInputObjects1.length === 0 ) ? "" :gdjs.EnterNameCode.GDPlayerNameInputObjects1[0].getText()));
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("starbg"), gdjs.EnterNameCode.GDstarbgObjects1);
{for(var i = 0, len = gdjs.EnterNameCode.GDstarbgObjects1.length ;i < len;++i) {
    gdjs.EnterNameCode.GDstarbgObjects1[i].setYOffset(gdjs.EnterNameCode.GDstarbgObjects1[i].getYOffset() + (1));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ContinueButton"), gdjs.EnterNameCode.GDContinueButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EnterNameCode.GDContinueButtonObjects1.length;i<l;++i) {
    if ( gdjs.EnterNameCode.GDContinueButtonObjects1[i].getBehavior("ButtonFSM").IsHovered(null) ) {
        isConditionTrue_0 = true;
        gdjs.EnterNameCode.GDContinueButtonObjects1[k] = gdjs.EnterNameCode.GDContinueButtonObjects1[i];
        ++k;
    }
}
gdjs.EnterNameCode.GDContinueButtonObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(21323748);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Bleep_07.aac", false, 12 * runtimeScene.getGame().getVariables().getFromIndex(42).getAsNumber(), 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ContinueButton"), gdjs.EnterNameCode.GDContinueButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EnterNameCode.GDContinueButtonObjects1.length;i<l;++i) {
    if ( gdjs.EnterNameCode.GDContinueButtonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EnterNameCode.GDContinueButtonObjects1[k] = gdjs.EnterNameCode.GDContinueButtonObjects1[i];
        ++k;
    }
}
gdjs.EnterNameCode.GDContinueButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Click_03.aac", false, 45 * runtimeScene.getGame().getVariables().getFromIndex(42).getAsNumber(), 1);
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
gdjs.EnterNameCode.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.EnterNameCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.EnterNameCode.GDContinueButtonObjects1.length = 0;
gdjs.EnterNameCode.GDContinueButtonObjects2.length = 0;
gdjs.EnterNameCode.GDSubtitleTextObjects1.length = 0;
gdjs.EnterNameCode.GDSubtitleTextObjects2.length = 0;
gdjs.EnterNameCode.GDPlayerNameInputObjects1.length = 0;
gdjs.EnterNameCode.GDPlayerNameInputObjects2.length = 0;
gdjs.EnterNameCode.GDstarbgObjects1.length = 0;
gdjs.EnterNameCode.GDstarbgObjects2.length = 0;
gdjs.EnterNameCode.GDEnterNameTextObjects1.length = 0;
gdjs.EnterNameCode.GDEnterNameTextObjects2.length = 0;
gdjs.EnterNameCode.GDPlanetObjects1.length = 0;
gdjs.EnterNameCode.GDPlanetObjects2.length = 0;
gdjs.EnterNameCode.GDPlanetIntroObjects1.length = 0;
gdjs.EnterNameCode.GDPlanetIntroObjects2.length = 0;
gdjs.EnterNameCode.GDCommanderPortraitObjects1.length = 0;
gdjs.EnterNameCode.GDCommanderPortraitObjects2.length = 0;
gdjs.EnterNameCode.GDCommsPanelObjects1.length = 0;
gdjs.EnterNameCode.GDCommsPanelObjects2.length = 0;
gdjs.EnterNameCode.GDCommanderNameTextObjects1.length = 0;
gdjs.EnterNameCode.GDCommanderNameTextObjects2.length = 0;
gdjs.EnterNameCode.GDCommsDialogueTextObjects1.length = 0;
gdjs.EnterNameCode.GDCommsDialogueTextObjects2.length = 0;
gdjs.EnterNameCode.GDbuttonBGObjects1.length = 0;
gdjs.EnterNameCode.GDbuttonBGObjects2.length = 0;
gdjs.EnterNameCode.GDpanelBGObjects1.length = 0;
gdjs.EnterNameCode.GDpanelBGObjects2.length = 0;
gdjs.EnterNameCode.GDDebrisParticleObjects1.length = 0;
gdjs.EnterNameCode.GDDebrisParticleObjects2.length = 0;
gdjs.EnterNameCode.GDLargeDebrisParticleObjects1.length = 0;
gdjs.EnterNameCode.GDLargeDebrisParticleObjects2.length = 0;
gdjs.EnterNameCode.GDAsteroidDebugObjects1.length = 0;
gdjs.EnterNameCode.GDAsteroidDebugObjects2.length = 0;
gdjs.EnterNameCode.GDMobiledebugObjects1.length = 0;
gdjs.EnterNameCode.GDMobiledebugObjects2.length = 0;
gdjs.EnterNameCode.GDRBPC_9595BuyButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBPC_9595BuyButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBPC_9595RestoreButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBPC_9595RestoreButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBPC_9595BuyBGObjects1.length = 0;
gdjs.EnterNameCode.GDRBPC_9595BuyBGObjects2.length = 0;
gdjs.EnterNameCode.GDRBPC_9595RestoreBGObjects1.length = 0;
gdjs.EnterNameCode.GDRBPC_9595RestoreBGObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595NebulaButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595NebulaButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595AuroraButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595AuroraButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595SolarButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595SolarButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595OriginalButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595OriginalButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595AccountBGObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595AccountBGObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595AccountLabelObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595AccountLabelObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595BackButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595BackButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595GoldrushButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595GoldrushButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595DefenderButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595DefenderButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595SurvivorButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595SurvivorButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595NoneButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595NoneButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595HangarBackdropObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595HangarBackdropObjects2.length = 0;

gdjs.EnterNameCode.eventsList1(runtimeScene);
gdjs.EnterNameCode.GDContinueButtonObjects1.length = 0;
gdjs.EnterNameCode.GDContinueButtonObjects2.length = 0;
gdjs.EnterNameCode.GDSubtitleTextObjects1.length = 0;
gdjs.EnterNameCode.GDSubtitleTextObjects2.length = 0;
gdjs.EnterNameCode.GDPlayerNameInputObjects1.length = 0;
gdjs.EnterNameCode.GDPlayerNameInputObjects2.length = 0;
gdjs.EnterNameCode.GDstarbgObjects1.length = 0;
gdjs.EnterNameCode.GDstarbgObjects2.length = 0;
gdjs.EnterNameCode.GDEnterNameTextObjects1.length = 0;
gdjs.EnterNameCode.GDEnterNameTextObjects2.length = 0;
gdjs.EnterNameCode.GDPlanetObjects1.length = 0;
gdjs.EnterNameCode.GDPlanetObjects2.length = 0;
gdjs.EnterNameCode.GDPlanetIntroObjects1.length = 0;
gdjs.EnterNameCode.GDPlanetIntroObjects2.length = 0;
gdjs.EnterNameCode.GDCommanderPortraitObjects1.length = 0;
gdjs.EnterNameCode.GDCommanderPortraitObjects2.length = 0;
gdjs.EnterNameCode.GDCommsPanelObjects1.length = 0;
gdjs.EnterNameCode.GDCommsPanelObjects2.length = 0;
gdjs.EnterNameCode.GDCommanderNameTextObjects1.length = 0;
gdjs.EnterNameCode.GDCommanderNameTextObjects2.length = 0;
gdjs.EnterNameCode.GDCommsDialogueTextObjects1.length = 0;
gdjs.EnterNameCode.GDCommsDialogueTextObjects2.length = 0;
gdjs.EnterNameCode.GDbuttonBGObjects1.length = 0;
gdjs.EnterNameCode.GDbuttonBGObjects2.length = 0;
gdjs.EnterNameCode.GDpanelBGObjects1.length = 0;
gdjs.EnterNameCode.GDpanelBGObjects2.length = 0;
gdjs.EnterNameCode.GDDebrisParticleObjects1.length = 0;
gdjs.EnterNameCode.GDDebrisParticleObjects2.length = 0;
gdjs.EnterNameCode.GDLargeDebrisParticleObjects1.length = 0;
gdjs.EnterNameCode.GDLargeDebrisParticleObjects2.length = 0;
gdjs.EnterNameCode.GDAsteroidDebugObjects1.length = 0;
gdjs.EnterNameCode.GDAsteroidDebugObjects2.length = 0;
gdjs.EnterNameCode.GDMobiledebugObjects1.length = 0;
gdjs.EnterNameCode.GDMobiledebugObjects2.length = 0;
gdjs.EnterNameCode.GDRBPC_9595BuyButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBPC_9595BuyButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBPC_9595RestoreButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBPC_9595RestoreButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBPC_9595BuyBGObjects1.length = 0;
gdjs.EnterNameCode.GDRBPC_9595BuyBGObjects2.length = 0;
gdjs.EnterNameCode.GDRBPC_9595RestoreBGObjects1.length = 0;
gdjs.EnterNameCode.GDRBPC_9595RestoreBGObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595NebulaButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595NebulaButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595AuroraButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595AuroraButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595SolarButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595SolarButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595OriginalButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595OriginalButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595AccountBGObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595AccountBGObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595AccountLabelObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595AccountLabelObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595BackButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595BackButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595GoldrushButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595GoldrushButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595DefenderButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595DefenderButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595SurvivorButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595SurvivorButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595NoneButtonObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595NoneButtonObjects2.length = 0;
gdjs.EnterNameCode.GDRBG_9595HangarBackdropObjects1.length = 0;
gdjs.EnterNameCode.GDRBG_9595HangarBackdropObjects2.length = 0;


return;

}

gdjs['EnterNameCode'] = gdjs.EnterNameCode;
