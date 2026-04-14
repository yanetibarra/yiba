import { defineCompoundIcon, type CompoundIconType, } from "asana/web/ui/icons/compound/compound_icon";
export const StopCompoundIcon: CompoundIconType = defineCompoundIcon({
    className: "StopCompoundIcon",
    largePaths: {
        innerPath: "M20,22H12c-1.105,0-2-.895-2-2v-8c0-1.105,.895-2,2-2h8c1.105,0,2,.895,2,2v8c0,1.105-.895,2-2,2Z",
        outerPath: "M31,16c0,8.284-6.716,15-15,15S1,24.284,1,16,7.716,1,16,1s15,6.716,15,15Z",
    },
    smallPaths: {
        innerPath: "M15.5,16.5h-7c-.552,0-1-.448-1-1v-7c0-.552,.448-1,1-1h7c.552,0,1,.448,1,1v7c0,.552-.448,1-1,1Z",
        outerPath: "M23,12c0,6.075-4.925,11-11,11S1,18.075,1,12,5.925,1,12,1s11,4.925,11,11Z",
    },
});
