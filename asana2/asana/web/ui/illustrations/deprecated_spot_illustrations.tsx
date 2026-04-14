import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { DeprecatedIllustrationSize } from "asana/web/ui/illustrations/interfaces/illustration_sizes";
import { DeprecatedIllustration, type DeprecatedIllustrationProps, } from "asana/web/ui/illustrations/internal/deprecated_illustration";
import { ColorAssetInjector, type ColorAssetInjectorAsset, } from "asana/web/ui/scss/tokens/helpers/color_asset_injector";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface DeprecatedSpotIllustrationsProps extends Omit<DeprecatedIllustrationProps, "src" | "kind"> {
    className?: string;
    size?: DeprecatedIllustrationSize;
    alt?: string;
    "data-testid"?: string;
}
export type DeprecatedSpotIllustration = React.FC<DeprecatedSpotIllustrationsProps>;
export type DeprecatedSpotIllustrationsColorThemeAwareProps = DeprecatedSpotIllustrationsProps & {
    services: UiServiceSet;
};
export type DeprecatedSpotIllustrationsColorThemeAware = React.FC<DeprecatedSpotIllustrationsColorThemeAwareProps>;
const defineNonColorThemeAwareIllustration: (name: string, src: string) => DeprecatedSpotIllustration = (name: string, src: string) => {
    const displayName = `${name}DeprecatedSpotIllustration`;
    const DeprecatedSpotIllustration: DeprecatedSpotIllustration = ({ alt, className, size, "data-testid": dataTestId, ...domProps }) => (<DeprecatedIllustration {...domProps} className={withHighlightSol(className)} size={size} alt={alt} kind="spot" src={src} data-testid={dataTestId || displayName}/>);
    DeprecatedSpotIllustration.displayName = displayName;
    return DeprecatedSpotIllustration;
};
const defineColorThemeAwareIllustration: (name: string, asset: ColorAssetInjectorAsset<string>) => DeprecatedSpotIllustrationsColorThemeAware = (name: string, asset: ColorAssetInjectorAsset<string>) => {
    const displayName = `${name}DeprecatedSpotIllustrationsColorThemeAware`;
    const DeprecatedSpotIllustrationsColorThemeAware: DeprecatedSpotIllustrationsColorThemeAware = ({ alt, className, services, size, "data-testid": dataTestId, ...domProps }) => (<ColorAssetInjector asset={asset} render={src => (<DeprecatedIllustration {...domProps} className={withHighlightSol(className)} size={size} alt={alt} kind="spot" src={src} data-testid={dataTestId || displayName}/>)} services={services}/>);
    DeprecatedSpotIllustrationsColorThemeAware.displayName = displayName;
    return DeprecatedSpotIllustrationsColorThemeAware;
};
export const DeprecatedColorThemeAwareSpotIllustrations = {
    ClipboardTaskListPurple: defineColorThemeAwareIllustration("ClipboardTaskListPurple", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/71ff5070fe58f042585940388c22837c9fcb3f95/clipboard_task_list_purple.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a5b6318f66aa1e1ef209ffe7a99c5d651845d665/clipboard_task_list_purple_dark_mode.svg",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
    FormWithGreenBubble: defineColorThemeAwareIllustration("FormRequired", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/44ff3db8cf6af74aedf3370dc378aa7c04f35e35/form_with_green_bubble_default.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ac03a55dea73acec5560cab61a8053da5b85b6fa/form_with_green_bubble_darkmode.svg",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
    OrangeFlag: defineColorThemeAwareIllustration("OrangeFlag", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1455112d5be189b4cb41fe4fc5698305913d150d/get-started.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/73ce0f8a62cafdeb0606cd8a62343dea90441f66/get-started-dark-mode.svg",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
    OrganizationStructure: defineColorThemeAwareIllustration("OrganizationStructure", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5eb7634427a5d2b6186f7f71785d7541e018a0d5/organization_structure.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/eec973d84ee9922e06efd37775ea0dd9e9391271/organization_structure_dark_mode.svg",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
    PeoplePurple: defineColorThemeAwareIllustration("PeoplePurple", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cf8a495cdde973ffc1c723ad875de203da5dd842/people_purple.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9cbcc622e9e84efab378625c23846326d9a7cf50/people_purple_dark_mode.svg",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
    ShapesOrbit: defineColorThemeAwareIllustration("ShapesOrbit", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/f7dde3658f3ef436c0570d5cdcb40bb908d57e31/Integrations.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d76d619e31a53a7e66738de5c3ebcea3957ecec4/Integrations-dm.png",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
    ShapesUmbrella: defineColorThemeAwareIllustration("ShapesUmbrella", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/38107d72ece3df2dc6e558e450706b1c55c79106/Trust.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/fe259013db5aa37f742d65260f6155e37ff98e34/Trust-dm.png",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
    Success: defineColorThemeAwareIllustration("Success", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2406e1c971e0d7b60e94e202a648f0e0d8722aeb/Success_lm.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1250bb6769f587f31f2a5ed1a4977f29253205c1/Success_dm.svg",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
    Target: defineColorThemeAwareIllustration("Target", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/521f81a5d7d3338f1bddc4df013d31441d734693/Target.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5a89fdd9e32d9e8e4e82da58f0028f39e10c0b6e/Target-dm.png",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
    TimelineRed: defineColorThemeAwareIllustration("TimelineRed", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7418dbdb26e627c898cd6c2bb43ffe590da32a1b/timeline_red.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/678aab346ed19e6255f1fa2e8312f6be598583c0/timeline_red_dark_mode.svg",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
    JoinAsana: defineColorThemeAwareIllustration("JoinAsana", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/eb0e24806254d3b12d41a8b2ab0d986b237b23c6/JoinAsana_default_3x.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/af9a3be4385d9ae33a6e55435eac9b547579ff3a/JoinAsana_dark_3x.png",
    }) as DeprecatedSpotIllustrationsColorThemeAware,
} as const;
export const DeprecatedSpotIllustrations = {
    Attachment: defineNonColorThemeAwareIllustration("Attachment", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1481d27df17776a253739858683cce7cdc6f4731/attachment.svg") as DeprecatedSpotIllustration,
    AvatarGroupPeople: defineNonColorThemeAwareIllustration("AvatarGroupPeople", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/39a98a7b5f683b7ce99cea27c37ff2e3de655f35/avatar_group_people.svg") as DeprecatedSpotIllustration,
    BlueManHeadshot: defineNonColorThemeAwareIllustration("BlueManHeadshot", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/309e03f254e4fc7122db4d6e4e0cc1853a98c177/bluemanheadshot.svg") as DeprecatedSpotIllustration,
    BubblesWithExclamationMarkYellow: defineNonColorThemeAwareIllustration("BubblesWithExclamationMarkYellow", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/08fb22021ad2ab3a1765de8fed059dde1e962e2e/bubbles_with_exclamation_mark_yellow.svg") as DeprecatedSpotIllustration,
    Calendar: defineNonColorThemeAwareIllustration("Calendar", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4d4eb690e4fe1c6a431112cc2198a4eba6c5ce4c/calendar.svg") as DeprecatedSpotIllustration,
    ComputerWithShield: defineNonColorThemeAwareIllustration("ComputerWithShield", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/009727ed3700170672944a523d7aac116f46aa90/computer_with_shield.svg") as DeprecatedSpotIllustration,
    DonutGraph: defineNonColorThemeAwareIllustration("DonutGraph", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0e084760bf4f03c33c66c52207c9600e225b246e/donut_graph.svg") as DeprecatedSpotIllustration,
    Download: defineNonColorThemeAwareIllustration("Download", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/690c8a37b6beeaec8f10eafee0ad96d7f4601068/download.svg") as DeprecatedSpotIllustration,
    ErrorComputer: defineNonColorThemeAwareIllustration("ErrorComputer", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c3d1224db5945fef7cf201d13f8cadbe7f487008/Error-computer.svg") as DeprecatedSpotIllustration,
    FormRequired: defineNonColorThemeAwareIllustration("FormRequired", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/eb0a8113f915df8df93d8271232ca99690b4aeee/form-required.svg") as DeprecatedSpotIllustration,
    FormGeneric: defineNonColorThemeAwareIllustration("FormGeneric", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/985d5e5c899258edf36e77815061f8322e0f6ea7/Form-generic.svg") as DeprecatedSpotIllustration,
    FormVarious: defineNonColorThemeAwareIllustration("FormVarious", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/aae7f3075350b33074dd1b79ec582230c30ae115/form_various.svg") as DeprecatedSpotIllustration,
    GoldGraph: defineNonColorThemeAwareIllustration("GoldGraph", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/89b038ca656f5403bf0ed594fb1e1cb9bc8448b9/gold_graph.svg") as DeprecatedSpotIllustration,
    GoldGraphWithArrow: defineNonColorThemeAwareIllustration("GoldGraphWithArrow", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7e4ece182c4c53abc311e8006eec949c7de130de/Gold-Graph.svg") as DeprecatedSpotIllustration,
    GoldMountainsWithFlags: defineNonColorThemeAwareIllustration("GoldGraphWithArrow", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d7464893396577d18b232e2849377a284632d7f8/Company-Goal.svg") as DeprecatedSpotIllustration,
    GoldShootingTarget: defineNonColorThemeAwareIllustration("ShootingTarget", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0ef893e280838f11093e1d3c997fe878f30324aa/Team-Target.svg") as DeprecatedSpotIllustration,
    LightBulb: defineNonColorThemeAwareIllustration("LightBulb", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ef5a06248b33fa7dc02a7b027f8b0dbeaa1e9334/light_bulb.svg") as DeprecatedSpotIllustration,
    Lock: defineNonColorThemeAwareIllustration("Lock", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5b2551ff934682c0ce786fd71bc5385ab6f44b11/lock.svg") as DeprecatedSpotIllustration,
    MagnifyingGlass: defineNonColorThemeAwareIllustration("magnifying_glass", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/da747a285e78abf3de4f9f18f17a546739ff850f/magnifying_glass.svg") as DeprecatedSpotIllustration,
    MobilePhone: defineNonColorThemeAwareIllustration("MobilePhone", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/981a6b7788780c6d335978c12530728be1ce0e46/Mobile-phone.svg") as DeprecatedSpotIllustration,
    MyTasks: defineNonColorThemeAwareIllustration("MyTasks", " https://d3ki9tyy5l5ruj.cloudfront.net/obj/b9480458f489ba366873646a3279855d4d2a56fb/my_tasks.svg") as DeprecatedSpotIllustration,
    NarwhalJumpingThroughRings: defineNonColorThemeAwareIllustration("NarwhalJumpingThroughRings", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/59cbc686bd33758a1af66bc52089336a5cb6ab78/sticker_achievement.apng") as DeprecatedSpotIllustration,
    NetworkRestrictionLock: defineNonColorThemeAwareIllustration("NetworkRestrictionLock", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e6a0e10ed42bd3dcbcb16cfc3ae37557da0fefd3/network_restriction_lock.svg") as DeprecatedSpotIllustration,
    OtterHuggingThreeBalls: defineNonColorThemeAwareIllustration("OtterHuggingThreeBalls", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/14f68e4a677f720136c28cc67b7688159ade9bbe/sticker_understanding.apng") as DeprecatedSpotIllustration,
    PaperPlane: defineNonColorThemeAwareIllustration("PaperPlane", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/f27867412e790b30cc00bae242826c76158a88a1/paper_plane.svg") as DeprecatedSpotIllustration,
    PartyPopper: defineNonColorThemeAwareIllustration("PartyPopper", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/97f24d7e3c70192b8afd3119a500eeba21afb76e/Party_popper.svg") as DeprecatedSpotIllustration,
    RectangleBubbleBlue: defineNonColorThemeAwareIllustration("RectangleBubbleBlue", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ac398c48c72b605565b6a38a7d939d4fd8cbddbc/rectangle_bubble_blue.svg") as DeprecatedSpotIllustration,
    RectangleBubblePink: defineNonColorThemeAwareIllustration("RectangleBubblePink", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d05447257d39c51c355b6e4fe9016e7a8f3f68ac/rectangle_bubble_pink.svg") as DeprecatedSpotIllustration,
    Safe: defineNonColorThemeAwareIllustration("Safe", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4340ed7027efbfcd03b6267930138a84841feb3e/Safe.svg") as DeprecatedSpotIllustration,
    Success: defineNonColorThemeAwareIllustration("Success", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/93d148691488f0deec597545ccd561e5e001ddaa/success.png") as DeprecatedSpotIllustration,
    TaskCells: defineNonColorThemeAwareIllustration("TaskCells", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3ee08cd81c982ce91175f269c7ad068009e5bda3/task cells.svg") as DeprecatedSpotIllustration,
    TaskReorder: defineNonColorThemeAwareIllustration("TaskReorder", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/f983ab76eeabde25c5f0640c54562fa71049d3d0/task_reorder.svg") as DeprecatedSpotIllustration,
    Timeline: defineNonColorThemeAwareIllustration("Timeline", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c467b0b00d613306115cccea4c44fc6f88ab3671/Timeline.svg") as DeprecatedSpotIllustration,
    Trophy: defineNonColorThemeAwareIllustration("Trophy", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/743e3109ed1604d84d675bf3670706e58c3f385d/trophy.svg") as DeprecatedSpotIllustration,
    TwoColumnTasks: defineNonColorThemeAwareIllustration("TwoColumnTasks", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/f1536e0aca07517f5f976c0b38568ba50ec22bfe/two_column_tasks.svg") as DeprecatedSpotIllustration,
    ShootingTarget: defineNonColorThemeAwareIllustration("ShootingTarget", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/98e78878c97c4d398e6265b92028d97dfb33043c/shooting_target.svg") as DeprecatedSpotIllustration,
    UpwardTrendArrow: defineNonColorThemeAwareIllustration("UpwardTrendArrow", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5a6e8d4a0fc705145206333310e51a65374cb1cd/upward_trend_arrow.svg") as DeprecatedSpotIllustration,
    Workload: defineNonColorThemeAwareIllustration("Workload", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/17cfa40b8b8c96ec4af39bd69e25be7da82a7a45/Workload.svg") as DeprecatedSpotIllustration,
    WorkstationAccessories: defineNonColorThemeAwareIllustration("WorkstationAccessories", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/8220f0d7ec4c01e9dbdd39e30bff560c8d806bc8/Illustration_Spot_WorkstationAccessories.png") as DeprecatedSpotIllustration,
    YellowBarChart: defineNonColorThemeAwareIllustration("YellowBarChart", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/640594e286262f54e0dce4fb6f3f0bfce89b8e67/yellow_bar_chart.svg") as DeprecatedSpotIllustration,
    YetiRidingSnowboard: defineNonColorThemeAwareIllustration("YetiRidingSnowboard", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cf31d166dd5ccd3bd4d3b3ceee064d6c6e4f3b3e/sticker_velocity.apng") as DeprecatedSpotIllustration,
} as const;
export const SampleDeprecatedSpotIllustration: DeprecatedSpotIllustration = defineNonColorThemeAwareIllustration("Sample", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/efbbe427c2c02a1bb2f608324b277df556b8d841/spot_placeholder.svg");
