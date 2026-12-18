gdjs.Native_953D_95TestCode = {};
gdjs.Native_953D_95TestCode.localVariables = [];
gdjs.Native_953D_95TestCode.idToCallbackMap = new Map();
gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects1= [];
gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects2= [];
gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects3= [];
gdjs.Native_953D_95TestCode.GDPIP_9595Hospital_9595BedObjects1= [];
gdjs.Native_953D_95TestCode.GDPIP_9595Hospital_9595BedObjects2= [];
gdjs.Native_953D_95TestCode.GDPIP_9595Hospital_9595BedObjects3= [];
gdjs.Native_953D_95TestCode.GDMRI_9595MachineObjects1= [];
gdjs.Native_953D_95TestCode.GDMRI_9595MachineObjects2= [];
gdjs.Native_953D_95TestCode.GDMRI_9595MachineObjects3= [];
gdjs.Native_953D_95TestCode.GDTestItemObjects1= [];
gdjs.Native_953D_95TestCode.GDTestItemObjects2= [];
gdjs.Native_953D_95TestCode.GDTestItemObjects3= [];
gdjs.Native_953D_95TestCode.GDTestWallObjects1= [];
gdjs.Native_953D_95TestCode.GDTestWallObjects2= [];
gdjs.Native_953D_95TestCode.GDTestWallObjects3= [];


gdjs.Native_953D_95TestCode.mapOfGDgdjs_9546Native_9595953D_959595TestCode_9546GDPIP_95959595RobotObjects1Objects = Hashtable.newFrom({"PIP_Robot": gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects1});
gdjs.Native_953D_95TestCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PIP_Robot"), gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__Raycaster3D__RaycastFromCameraCursor.func(runtimeScene, gdjs.Native_953D_95TestCode.mapOfGDgdjs_9546Native_9595953D_959595TestCode_9546GDPIP_95959595RobotObjects1Objects, "", 3000, null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11010300);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).add(1);
}
}

}


};gdjs.Native_953D_95TestCode.mapOfGDgdjs_9546Native_9595953D_959595TestCode_9546GDTestItemObjects2Objects = Hashtable.newFrom({"TestItem": gdjs.Native_953D_95TestCode.GDTestItemObjects2});
gdjs.Native_953D_95TestCode.eventsList1 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TestItem"), gdjs.Native_953D_95TestCode.GDTestItemObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__Raycaster3D__RaycastFromCameraCursor.func(runtimeScene, gdjs.Native_953D_95TestCode.mapOfGDgdjs_9546Native_9595953D_959595TestCode_9546GDTestItemObjects2Objects, "", 3000, null);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11012012);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("TestItem"), gdjs.Native_953D_95TestCode.GDTestItemObjects1);
{for(var i = 0, len = gdjs.Native_953D_95TestCode.GDTestItemObjects1.length ;i < len;++i) {
    gdjs.Native_953D_95TestCode.GDTestItemObjects1[i].setCenterPositionInScene(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0),gdjs.evtTools.input.getCursorY(runtimeScene, "", 0));
}
}
}

}


};gdjs.Native_953D_95TestCode.mapOfGDgdjs_9546Native_9595953D_959595TestCode_9546GDTestItemObjects1Objects = Hashtable.newFrom({"TestItem": gdjs.Native_953D_95TestCode.GDTestItemObjects1});
gdjs.Native_953D_95TestCode.mapOfGDgdjs_9546Native_9595953D_959595TestCode_9546GDTestWallObjects1Objects = Hashtable.newFrom({"TestWall": gdjs.Native_953D_95TestCode.GDTestWallObjects1});
gdjs.Native_953D_95TestCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("TestItem"), gdjs.Native_953D_95TestCode.GDTestItemObjects1);
gdjs.copyArray(runtimeScene.getObjects("TestWall"), gdjs.Native_953D_95TestCode.GDTestWallObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Native_953D_95TestCode.mapOfGDgdjs_9546Native_9595953D_959595TestCode_9546GDTestItemObjects1Objects, gdjs.Native_953D_95TestCode.mapOfGDgdjs_9546Native_9595953D_959595TestCode_9546GDTestWallObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(11001308);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
}

}


};gdjs.Native_953D_95TestCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("PIP_Robot"), gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects1);
{for(var i = 0, len = gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects1.length ;i < len;++i) {
    gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


{


gdjs.Native_953D_95TestCode.eventsList0(runtimeScene);
}


{


gdjs.Native_953D_95TestCode.eventsList1(runtimeScene);
}


{


gdjs.Native_953D_95TestCode.eventsList2(runtimeScene);
}


};

gdjs.Native_953D_95TestCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects1.length = 0;
gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects2.length = 0;
gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects3.length = 0;
gdjs.Native_953D_95TestCode.GDPIP_9595Hospital_9595BedObjects1.length = 0;
gdjs.Native_953D_95TestCode.GDPIP_9595Hospital_9595BedObjects2.length = 0;
gdjs.Native_953D_95TestCode.GDPIP_9595Hospital_9595BedObjects3.length = 0;
gdjs.Native_953D_95TestCode.GDMRI_9595MachineObjects1.length = 0;
gdjs.Native_953D_95TestCode.GDMRI_9595MachineObjects2.length = 0;
gdjs.Native_953D_95TestCode.GDMRI_9595MachineObjects3.length = 0;
gdjs.Native_953D_95TestCode.GDTestItemObjects1.length = 0;
gdjs.Native_953D_95TestCode.GDTestItemObjects2.length = 0;
gdjs.Native_953D_95TestCode.GDTestItemObjects3.length = 0;
gdjs.Native_953D_95TestCode.GDTestWallObjects1.length = 0;
gdjs.Native_953D_95TestCode.GDTestWallObjects2.length = 0;
gdjs.Native_953D_95TestCode.GDTestWallObjects3.length = 0;

gdjs.Native_953D_95TestCode.eventsList3(runtimeScene);
gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects1.length = 0;
gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects2.length = 0;
gdjs.Native_953D_95TestCode.GDPIP_9595RobotObjects3.length = 0;
gdjs.Native_953D_95TestCode.GDPIP_9595Hospital_9595BedObjects1.length = 0;
gdjs.Native_953D_95TestCode.GDPIP_9595Hospital_9595BedObjects2.length = 0;
gdjs.Native_953D_95TestCode.GDPIP_9595Hospital_9595BedObjects3.length = 0;
gdjs.Native_953D_95TestCode.GDMRI_9595MachineObjects1.length = 0;
gdjs.Native_953D_95TestCode.GDMRI_9595MachineObjects2.length = 0;
gdjs.Native_953D_95TestCode.GDMRI_9595MachineObjects3.length = 0;
gdjs.Native_953D_95TestCode.GDTestItemObjects1.length = 0;
gdjs.Native_953D_95TestCode.GDTestItemObjects2.length = 0;
gdjs.Native_953D_95TestCode.GDTestItemObjects3.length = 0;
gdjs.Native_953D_95TestCode.GDTestWallObjects1.length = 0;
gdjs.Native_953D_95TestCode.GDTestWallObjects2.length = 0;
gdjs.Native_953D_95TestCode.GDTestWallObjects3.length = 0;


return;

}

gdjs['Native_953D_95TestCode'] = gdjs.Native_953D_95TestCode;
