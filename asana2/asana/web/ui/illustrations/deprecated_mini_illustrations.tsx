import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { MiniIllustrationSize } from "asana/web/ui/illustrations/interfaces/illustration_sizes";
import { DeprecatedMiniIllustration as InternalDeprecatedMiniIllustration } from "asana/web/ui/illustrations/internal/deprecated_mini_illustration";
import { ColorAssetInjector, type ColorAssetInjectorAsset, } from "asana/web/ui/scss/tokens/helpers/color_asset_injector";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export type DeprecatedMiniIllustrationsProps = {
    className?: string;
    size?: MiniIllustrationSize;
    alt?: string;
};
export type DeprecatedMiniIllustration = React.FC<DeprecatedMiniIllustrationsProps>;
export type DeprecatedMiniIllustrationsColorThemeAwareProps = DeprecatedMiniIllustrationsProps & {
    services: UiServiceSet;
};
export type DeprecatedMiniIllustrationsColorThemeAware = React.FC<DeprecatedMiniIllustrationsColorThemeAwareProps>;
const defineNonColorThemeAwareIllustration: (name: string, src: string) => DeprecatedMiniIllustration = (name: string, src: string) => {
    const displayName = `${name}DeprecatedMiniIllustration`;
    const DeprecatedMiniIllustration: DeprecatedMiniIllustration = ({ alt, className, size }) => (<InternalDeprecatedMiniIllustration className={withHighlightSol(className, { type: "deprecated" })} size={size} alt={alt} src={src} data-testid={displayName}/>);
    DeprecatedMiniIllustration.displayName = displayName;
    return DeprecatedMiniIllustration;
};
const defineColorThemeAwareIllustration: (name: string, asset: ColorAssetInjectorAsset<string>) => DeprecatedMiniIllustrationsColorThemeAware = (name: string, asset: ColorAssetInjectorAsset<string>) => {
    const displayName = `${name}DeprecatedMiniIllustrationColorThemeAware`;
    const DeprecatedMiniIllustrationColorThemeAware: DeprecatedMiniIllustrationsColorThemeAware = ({ alt, className, services, size, }) => (<ColorAssetInjector asset={asset} render={src => (<InternalDeprecatedMiniIllustration className={withHighlightSol(className, { type: "deprecated" })} size={size} alt={alt} src={src} data-testid={displayName}/>)} services={services}/>);
    DeprecatedMiniIllustrationColorThemeAware.displayName = displayName;
    return DeprecatedMiniIllustrationColorThemeAware;
};
export const DeprecatedColorThemeAwareMiniIllustrations = {
    AddTasksIcon: defineColorThemeAwareIllustration("AddTasksIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7ee9486ba089e9f8a3b2054252fc737e25b05631/Add tasks icon.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3129b735389b86a35911f682d3e59fed5e30c687/Dark add tasks icon.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    CostIcon: defineColorThemeAwareIllustration("CostIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4c9984489720561fb1f48f44b249a3ad8e0fafba/Preset-Icon-Cost.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e494891dc7bc56965bf5e0b92b5bd546e3802c04/Preset-Icon-Cost-dm (1).svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    EffortIcon: defineColorThemeAwareIllustration("EffortIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0f2dc1b47fbb4d08acd0ce883b7cdd82ee4fc56c/Preset-Icon-Effort.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0f42de2af87b9f3ae1c2cc4c0f8fdd621fe485fc/Preset-Icon-Effort-dm.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    EmailIcon: defineColorThemeAwareIllustration("EmailIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0d26c8e9daa44e7b673a4f47b0e2a5eb822d081f/email_light.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0615fc42851965c5c41c881b7d211520ff84296d/email_dark.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    FormulaDivideIcon: defineColorThemeAwareIllustration("FormulaDivideIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9c6b01ee881d2befd5d0e8c2d964ad7cf6d723e8/Formula-Divide-Icon-lm.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/aac7991953da67224bc64e36a92db62e2bc6d630/Formula-Divide-Icon-dm.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    FormulaMinusIcon: defineColorThemeAwareIllustration("FormulaMinusIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5fe5b85825e5e4b04f86398aee16cfd92910efc4/Formula-Minus-Icon-lm.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3c653e8e308dafc0e2358fce4c4110fe4adba2e0/Formula-Minus-Icon-dm.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    FormulaMultiplyIcon: defineColorThemeAwareIllustration("FormulaMultiplyIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/64accca380bde56b2aac7acc87dd6454e59663fc/Formula-Multiply-Icon-lm.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/95f0780e154a9f43f6f9a714cb31762aabd7952c/Formula-Multiply-Icon-dm.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    FormulaPlusIcon: defineColorThemeAwareIllustration("FormulaPlusIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/f4ed0a0e5ab0b5640921f0aaaac3d819f06a9719/Formula-Plus-Icon-lm.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ce0429a6f00fc9c71ccafb3db36491b440f8ddf7/Formula-Plus-Icon-dm.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    OverviewIcon: defineColorThemeAwareIllustration("OverviewIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/679f1cd8e49e2991a6bf74b511518a477b9ce7ac/Overview icon.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cef5fc64340adc41aa8400c66186cc26c0a02732/Dark Overview icon.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    PriorityIcon: defineColorThemeAwareIllustration("PriorityIcon", {
        defaultValue: "https:////d3ki9tyy5l5ruj.cloudfront.net/obj/a2b3dff353d90ad680fb8b4ac12badf36a1d9ea2/Preset-Icon-Priority.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0f9bc0e30a4ef1be697da63f3424aa0619a26cf3/Preset-Icon-Priority-dm.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    ShareProjectIcon: defineColorThemeAwareIllustration("ShareProjectIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4257c35cade030e3f6ec1ad4d70bb1148d54c315/Share icon.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/241bf07581c9eff5657370fa903b823c8f121fb1/Dark share icon.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    WorkflowIcon: defineColorThemeAwareIllustration("WorkflowIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/db740ac785e615f35df26717e4cb873ebf192b13/Workflow icon.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/75a6ff2363e8efd7e6856d10afbaaa4034b3a1bd/Dark Workflow icon.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
    SmallPilotIcon: defineColorThemeAwareIllustration("SmallPilotIcon", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/60c784ef8fd66c001bc56cf31b88ae8f2c35fed2/tiny.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/89f406ad792a09cd035134497bf4517dc8f2b2a2/tiny_dark.svg",
    }) as DeprecatedMiniIllustrationsColorThemeAware,
} as const;
export const DeprecatedMiniIllustrations = {
    BuildProject: defineNonColorThemeAwareIllustration("BuildProject", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a409dc1131a81c242ea8f3f8c0aa10dd4870f6c7/build_project.png") as DeprecatedMiniIllustration,
    BundlesIcon: defineNonColorThemeAwareIllustration("Bundle", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4e3aefbfd6cb609ab6def575a7d6348dce4de3c9/mini_illustration_bundle.svg") as DeprecatedMiniIllustration,
    CalendarTwo: defineNonColorThemeAwareIllustration("CalendarTwo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/487171b253faba8e8405dde8eb83b71d4c57db45/illustration-mini-calendar.png") as DeprecatedMiniIllustration,
    Comment: defineNonColorThemeAwareIllustration("Comment", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e97f21d21e56def3594ece38ecdfb94cab9b8c99/illustration-mini-comment.png") as DeprecatedMiniIllustration,
    SubtleTimeline: defineNonColorThemeAwareIllustration("SubtleTimeline", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/fe1cf50de4537694051592d96cdae769a86714b4/campaign-management.svg") as DeprecatedMiniIllustration,
    SubtleGantt: defineNonColorThemeAwareIllustration("SubtleGantt", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/14ee5edea5500d33909acbec0b7b8d64c14e0cbb/ganttIcon.svg") as DeprecatedMiniIllustration,
    Chat: defineNonColorThemeAwareIllustration("Chat", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/dd047ea07754f2e332884dcb12d05e03a1186578/chat.png") as DeprecatedMiniIllustration,
    CreateDashboard: defineNonColorThemeAwareIllustration("CreateDashboard", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/62cec75732f2922bdcd82d7ba9b9c3b2e3aa8da7/create_dashboard.png") as DeprecatedMiniIllustration,
    ConfettiThreeSparkles: defineNonColorThemeAwareIllustration("ConfettiThreeSparkles", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cdb2f584eaeb4c30db73293ee898266adabbfde0/confetti_three_sparkles.svg") as DeprecatedMiniIllustration,
    ConfettiThreeSparklesGray: defineNonColorThemeAwareIllustration("ConfettiThreeSparklesGray", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/14fe0f8b17884bab0988256b1f3094447c611dd9/Confetti_grey.svg") as DeprecatedMiniIllustration,
    CustomizeColorfulSquares: defineNonColorThemeAwareIllustration("CustomizeColorfulSquares", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ce625ef5536516f31458c34d0c9d41457cae8470/customize_12.svg") as DeprecatedMiniIllustration,
    CustomizeHome: defineNonColorThemeAwareIllustration("CustomizeHome", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/042b48c2e5bd4e402780c20eabc8fb60e6609d92/CustomizeHome.png") as DeprecatedMiniIllustration,
    CustomFields: defineNonColorThemeAwareIllustration("CustomFields", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c32a0100a1a1af949feb41b6e66574935822e3a0/Custom_fields.svg") as DeprecatedMiniIllustration,
    CustomFieldsTwo: defineNonColorThemeAwareIllustration("CustomFieldsTwo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/8ccd284ca7a297d8bc86dbbb25d5677f6ef297ed/illustration-mini-customFields.png") as DeprecatedMiniIllustration,
    CustomFieldsIcon: defineNonColorThemeAwareIllustration("CustomFieldsIcon", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/57642b1b3354b006ba1cd3af12b526c5f004523e/custom_fields_icon.svg") as DeprecatedMiniIllustration,
    CustomFieldsGray: defineNonColorThemeAwareIllustration("CustomFieldsGray", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/eb0a7a3ffb88f1cf3bdeb89bc171e667166b7267/Custom_fields_grey.svg") as DeprecatedMiniIllustration,
    Inbox: defineNonColorThemeAwareIllustration("Inbox", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/74fa97c0ad7c73347e8c44e146d704134cc743d8/creative-requests.svg") as DeprecatedMiniIllustration,
    InstallMobile: defineNonColorThemeAwareIllustration("InstallMobile", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/59792e69404e8f825222f4852204c357bc2a6b04/install_mobile.png") as DeprecatedMiniIllustration,
    InstallDesktop: defineNonColorThemeAwareIllustration("InstallDesktop", " https://d3ki9tyy5l5ruj.cloudfront.net/obj/5a02fb6e8666554f07c63696890380d34eee5df1/install_desktop.png") as DeprecatedMiniIllustration,
    DateCustomFieldIcon: defineNonColorThemeAwareIllustration("DateCustomFieldIcon", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7e7386e0f1faf4d84c97b62ebed44329cde9de63/EI_Date.svg") as DeprecatedMiniIllustration,
    SubtleBoard: defineNonColorThemeAwareIllustration("SubtleBoard", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6f20d4c75b2534fb88827332be011a51ef8e44ea/SubtleBoard.svg") as DeprecatedMiniIllustration,
    SubtleCalendar: defineNonColorThemeAwareIllustration("SubtleCalendar", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/afd9581a12196328d27ca449daabf0c756435497/editorial-calendar.svg") as DeprecatedMiniIllustration,
    Forms: defineNonColorThemeAwareIllustration("Forms", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6c25358c5a4b7c8617da96f85956d5b02cf6f982/illustration-mini-forms.png") as DeprecatedMiniIllustration,
    FormGeneric: defineNonColorThemeAwareIllustration("FormGeneric", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5c3f5d648fdd0f6e02bac3b376d3fe3cb48638cf/Form_generic.svg") as DeprecatedMiniIllustration,
    FormGenericGray: defineNonColorThemeAwareIllustration("FormGenericGray", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d21006ffcb0db2c0eb8a41ff5e3a9a9663e2e32b/Form_generic_grey.svg") as DeprecatedMiniIllustration,
    FormsIcon: defineNonColorThemeAwareIllustration("FormsIcon", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/bc5bb8851f6c7461a00ec39d2f4e071a392adffd/forms_icon.svg") as DeprecatedMiniIllustration,
    Goals: defineNonColorThemeAwareIllustration("Goals", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b908ac46a02a810001cdf9989720c2341939546b/illustration-mini-goals-2.png") as DeprecatedMiniIllustration,
    Invite: defineNonColorThemeAwareIllustration("Invite", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d48e5b451834e43305b43f47148aa1a8c2ee2b86/illustration-mini-invite.png") as DeprecatedMiniIllustration,
    Learn: defineNonColorThemeAwareIllustration("Learn", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/bb7c8ca93564fbedd331ad32f52e19dae79e589a/learn.png") as DeprecatedMiniIllustration,
    LightningBolt: defineNonColorThemeAwareIllustration("LightningBolt", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5ea8263089a16daf5e6c09b013a274454bb801ac/Lightning_bolt.svg") as DeprecatedMiniIllustration,
    LightningBoltGray: defineNonColorThemeAwareIllustration("LightningBoltGray", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a90f2bc15567a6dca2dbc2609c8a0d1c047cb212/Lightning_bolt_grey.svg") as DeprecatedMiniIllustration,
    MyTasks: defineNonColorThemeAwareIllustration("MyTasks", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/25c786440d3f91e7d2536b6add8ae6d781b15a7f/my-tasks.svg") as DeprecatedMiniIllustration,
    Portfolio: defineNonColorThemeAwareIllustration("Portfolio", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4645c5aeb5eb06edae14f437eaa5a54b6c021ff3/portfolio.png") as DeprecatedMiniIllustration,
    Profile: defineNonColorThemeAwareIllustration("Profile", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/886b89d66b95edc550d9774ba65c816468fdb5d1/profile.png") as DeprecatedMiniIllustration,
    PeopleCustomFieldIcon: defineNonColorThemeAwareIllustration("PeopleCustomFieldIcon", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/98d9174d02590c113bd53d0f835d3d33a45a8fbb/EI_People.svg") as DeprecatedMiniIllustration,
    Rules: defineNonColorThemeAwareIllustration("Rules", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6e299d90c2cc7b8c9dc745ab135fc478e7c5217d/illustration-mini-rules.png") as DeprecatedMiniIllustration,
    Questions: defineNonColorThemeAwareIllustration("Questions", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7dd11a102a4bbd1e6387a4c5130204f140d91440/questions.png") as DeprecatedMiniIllustration,
    SectionsWithArrowIcon: defineNonColorThemeAwareIllustration("SectionsWithArrowIcon", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6de69a6c564a940eb278e678c2976dbae5d987bf/Sections_MiniIllustration.svg") as DeprecatedMiniIllustration,
    SingleSelectCustomFieldIcon: defineNonColorThemeAwareIllustration("SingleSelectCustomFieldIcon", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/dc8f53413d93f2266562aa9170bfeb7a9b09321b/EI_Single-Select.svg") as DeprecatedMiniIllustration,
    Status: defineNonColorThemeAwareIllustration("Status", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c4d7a92fb847bd2f1f741e7db2deaaf3e8917e56/illustration-mini-status.png") as DeprecatedMiniIllustration,
    TemplateTasksIcon: defineNonColorThemeAwareIllustration("TemplateTasksIcon", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e6f9202071e77376c2d9714ae835204e038c8e21/task_templates_icon.svg") as DeprecatedMiniIllustration,
    Timeline: defineNonColorThemeAwareIllustration("Timeline", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2913b37d9eb398cbe5db29c2c5ad9185a632848b/Timeline.svg") as DeprecatedMiniIllustration,
    TimelineTwo: defineNonColorThemeAwareIllustration("TimelineTwo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/fa310aa1b3f33e95049ebd48a74ab81d42636689/illustration-mini-timeline.png") as DeprecatedMiniIllustration,
    TimelineGray: defineNonColorThemeAwareIllustration("TimelineGray", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e0849146537fcb8bf0670b72cea572b4d775541b/Timeline_grey.svg") as DeprecatedMiniIllustration,
    Video: defineNonColorThemeAwareIllustration("Video", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/f0b8440ab0e9419116fdc5f6d10731dac2a8b4c0/video.png") as DeprecatedMiniIllustration,
    YellowBadgeEmpty: defineNonColorThemeAwareIllustration("YellowBadgeEmpty", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/151cfb889b74955cd3941c1a34c849265af9e34b/Yellow badge empty.svg") as DeprecatedMiniIllustration,
} as const;
export const SampleMiniIllustration: DeprecatedMiniIllustration = defineNonColorThemeAwareIllustration("Placeholder", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e4899eee83053703e07a50549871c1393d2b4801/mini_placeholder.svg");
