import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ColorAssetInjector, type ColorAssetInjectorAsset, } from "asana/web/ui/scss/tokens/helpers/color_asset_injector";
export interface IrregularSizeImagesColorThemeAwareProps extends React.HTMLAttributes<HTMLImageElement> {
    className?: string;
    alt?: string;
    services: UiServiceSet;
}
export type IrregularSizeImagesColorThemeAware = React.FC<IrregularSizeImagesColorThemeAwareProps>;
const defineColorThemeAwareImage: (name: string, asset: ColorAssetInjectorAsset<string>) => IrregularSizeImagesColorThemeAware = (name: string, asset: ColorAssetInjectorAsset<string>) => {
    const displayName = `${name}IrregularSizeImagesColorThemeAware`;
    const IrregularSizeImagesColorThemeAware: IrregularSizeImagesColorThemeAware = ({ className, alt, services, ...domProps }) => (<ColorAssetInjector asset={asset} render={src => (<img {...domProps} className={className} src={src} alt={alt} data-testid={displayName}/>)} services={services}/>);
    IrregularSizeImagesColorThemeAware.displayName = displayName;
    return IrregularSizeImagesColorThemeAware;
};
export const ColorThemeAwareIrregularSizeImages = {
    AiStudioFormResponse: defineColorThemeAwareImage("AiStudioFormResponse", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1c03cfaca935d3c68b701ef688ba4a3c1aed24d6/FormResponse (LM).svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5ddbeb7f14eba20f7699675469f87a77cff5fe96/FormResponse (DM).svg",
    }) as IrregularSizeImagesColorThemeAware,
    AiStudioCheckTaskQuality: defineColorThemeAwareImage("AiStudioCheckTaskQuality", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/85c61cf210f2883b9a3661378d5c4f5d7a66a1c5/TaskQuality (LM).svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/23a3412efe5e0129f0608e9a9558f882d98dbe67/TaskQuality (DM).svg",
    }) as IrregularSizeImagesColorThemeAware,
    AiStudioCommentTranslator: defineColorThemeAwareImage("AiStudioCommentTranslator", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2c7b51cc56fc40c03523fb63215daebe77bfefd2/CommentTranslation (LM).svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4029d1de4891eb16189b95aff43778eb6adc6696/CommentTranslation (DM).svg",
    }) as IrregularSizeImagesColorThemeAware,
    AiStudioNaming: defineColorThemeAwareImage("AiStudioNaming", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/266614b8b0dee91a4a8ef43ca180ebb90b7735ba/AbstractUI-RenameIncomming (LM).svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/08129a0ca8d9d77263ee416201e60ffc8ef7df49/AbstractUI-RenameIncomming (DM).svg",
    }) as IrregularSizeImagesColorThemeAware,
    AiStudioBlockingTaskSummarizer: defineColorThemeAwareImage("AiStudioBlockingTaskSummarizer", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9532afea1ff9a76b0bae9e3ea7618a3a0e6bfc3f/SummarizeBlocking (LM).svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/88cc68949c4753221b69719fef619f764574d4b0/SummarizeBlocking (DM).svg",
    }) as IrregularSizeImagesColorThemeAware,
    AiStudioCheckDuplicates: defineColorThemeAwareImage("AiStudioCheckDuplicates", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/bd8a01b50158b7cc72d0193a354d3f440d64b225/FindDuplicates (LM).svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7850594ad3f03b1badafbc505d747b53a18cc69b/FindDuplicates (DM).svg",
    }) as IrregularSizeImagesColorThemeAware,
    AiStudioTaskResolutionSummarizer: defineColorThemeAwareImage("AiStudioTaskResolutionSummarizer", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4001aa4fc86d0a3fc703a29c7304844c14ef4717/SummarizeTaskResolution (LM).svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/f22169e0d5ff718f1ebe632586d00819c7b5860c/SummarizeTaskResolution (DM).svg",
    }) as IrregularSizeImagesColorThemeAware,
    AiStudioSummarizeAttachment: defineColorThemeAwareImage("AiStudioSummarizeAttachment", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6d3ebed8682b7c415e2dc7842e2f65e8b53d12e2/AbstractUI-SummarizeAttachments (LM).svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/abbb25a892786a77487bbfbe4c35930d3f16fef0/AbstractUI-SummarizeAttachments (DM).svg",
    }) as IrregularSizeImagesColorThemeAware,
    AiStudioRecommendNewDueDate: defineColorThemeAwareImage("AiStudioRecommendNewDueDate", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/212c75e56048bc1339f6ccc5348724234303323e/RecommendDueDate (LM).svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/108bf38863f19e3593394a60d02a54855e47f618/RecommendDueDate (DM).svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingAgentViews: defineColorThemeAwareImage("TicketingAgentViews", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/11266068d4d71613785f4365864b1fb048bd882c/AgentViews.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/350e05e89a7f78f73606ef098a951b940c4f1d1a/AgentViews.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingBreachBehavior: defineColorThemeAwareImage("TicketingBreachBehavior", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/da2e65dd753e813b0995f9d6d13da7dd7ac849c3/BreachBehavior.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4221fc3deef74ad1cfacbae3d808629385f7685a/BreachBehavior.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingCustomTaskType: defineColorThemeAwareImage("TicketingCustomTaskType", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6661a58983a47038125761fd04bf6c3812731a2d/CustomTaskType.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d72492dcc430e0507469bb90f62ae93834dc6db6/CustomTaskType.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingDashboard: defineColorThemeAwareImage("TicketingDashboard", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4cb0f9624e33a898964600039762fa2701f23db5/TicketingDashboard.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/82e4318546629225f5d353a966f42a90a16cbf4a/TicketingDashboard.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingFirstResponseSLA: defineColorThemeAwareImage("TicketingFirstResponseSLA", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/31a2e96d4d3fc266cde54368ab9c70b8dd4cfdc0/ResolutionSLA-1.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/87daaef95516d3f0b07020d3984d9803c67b4a32/ResolutionSLA-1.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingHeader: defineColorThemeAwareImage("TicketingHeader", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/60b2005e8119ed87ded93aa53a77272324e16ec7/TicketingHeader.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4daaeadd330975fad96c665acf93ed14c7b565e9/ticketing-header-dark.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingIntakeForm: defineColorThemeAwareImage("TicketingIntakeForm", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ce75fba113e63ecb1641564c594737551de19182/TicketingIntakeForm_LIGHT.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/84c7805ce144f92a2e75486956200b2dbde811dc/TicketingIntakeForm_DARK.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingPrivateCommunication: defineColorThemeAwareImage("TicketingPrivateCommunication", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9b9a4f6016a37f90c5f07c5c30fa5035c60a5a5b/PrivateCommunication.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/16c50b31c966ea67b5ea1a82bee4bf17083d1c85/PrivateCommunication.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingResolutionSLA: defineColorThemeAwareImage("TicketingResolutionSLA", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/68014d9c5b4079a4d5784ee5ac6bf0f3f2731bfe/ResolutionSLA.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b1648b178eca7d0cf2d4cb36a4a5222163f8bb63/ResolutionSLA.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingStartPauseResume: defineColorThemeAwareImage("TicketingStartPauseResume", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cfa677cf59acd70c71439fba8b3251e7058aa5ed/StartPauseResume.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5d9273bfe7c448b4ff6d26f00939540ec6dada87/StartPauseResume.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TicketingWorkSchedule: defineColorThemeAwareImage("TicketingWorkSchedule", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/14c98816a88a18d0baadde2c1a47ccbbf1bed6d8/WorkSchedule.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/58a3e88015f5ba2c39bc1427d41727521acdbe6a/WorkSchedule.svg",
    }) as IrregularSizeImagesColorThemeAware,
    ProjectDependencySettingMaintainBufferDownstream: defineColorThemeAwareImage("ProjectDependencySettingMaintainBufferDownstream", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/eb712b8ef7c468944b6f72caf2036d45a14eb2ce/project_dependency_setting_maintain_updated.gif",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/57c16eb55186703c794ef1c6af733cf50279f9a9/project_dependency_setting_maintain_dark.gif",
    }) as IrregularSizeImagesColorThemeAware,
    ProjectDependencySettingMaintainBufferAll: defineColorThemeAwareImage("ProjectDependencySettingMaintainBufferAll", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a8d3c3370dc53ffb9f86577f1152fa4d3e3ee8e2/project_dependency_setting_maintain_all_light_v4.gif",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1d8dc27a7b4a470a8739ea3655c98babf53e06a4/project_dependency_setting_maintain_all_dark_v4.gif",
    }) as IrregularSizeImagesColorThemeAware,
    ProjectDependencySettingConsumeBuffer: defineColorThemeAwareImage("ProjectDependencySettingConsumeBuffer", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/77ef8d379aba811649bd955e59e977aec10e8536/project_dependency_setting_consume_updated.gif",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/fb8ae655f89952913c7349139777bdcb5bc6337d/project_dependency_setting_consume_dark.gif",
    }) as IrregularSizeImagesColorThemeAware,
    ProjectDependencySettingNone: defineColorThemeAwareImage("ProjectDependencySettingNone", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c2cd89c6d9fd2571052203f4d5d148b54a4b48ce/project_dependency_setting_none_updated.gif",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/04c135c0844e663388ecb3cc783eb43ee101a3d8/project_dependency_setting_none_dark.gif",
    }) as IrregularSizeImagesColorThemeAware,
    LargePlaceholderPreview: defineColorThemeAwareImage("LargePlaceholderPreview", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7d5c10fe287220d2e23061a38bb12c93ec0d3784/large_placeholder_light_mode.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/02608d274ed59e64738e86af3f5e526edf93fd8a/large_placeholder_dark_mode.svg",
    }) as IrregularSizeImagesColorThemeAware,
    SmallPlaceholderPreview: defineColorThemeAwareImage("SmallPlaceholderPreview", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2f9c7bf49d4e7eb8673ffb57f8a4f3e775d367df/small_placeholder_light_mode.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3748259335af6e3837d8c7ce9f84e5e07ffab37a/small_placeholder_dark_mode.svg",
    }) as IrregularSizeImagesColorThemeAware,
    GoalsUpsell: defineColorThemeAwareImage("GoalsUpsell", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6732274ba13afcb173241280654a8e260f1544e1/GoalLightv2.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ab070512ea701367affa4fd14258cc5fadc2766d/GoalDarkv2.svg",
    }) as IrregularSizeImagesColorThemeAware,
    PortfoliosUpsell: defineColorThemeAwareImage("PortfoliosUpsell", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3f80b00cda565ef0d940a03672de5b1532a1a92a/portfolioLight.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/593def3a237f44d585c274cea277418c5ecb233c/portfolioDark.svg",
    }) as IrregularSizeImagesColorThemeAware,
    TimelineUpsell: defineColorThemeAwareImage("TimelineUpsell", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/91232f2f6c318c42cad83a447cf6361ecc00ee17/timelineLight.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/db131b313dde05847fcfce3b7deef338c09decdf/timelineDark.svg",
    }) as IrregularSizeImagesColorThemeAware,
    AutomationsUpsell: defineColorThemeAwareImage("AutomationsUpsell", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/af5dff354d6962749a81b652d9265c4206279b83/automationLight.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/905a4e6b9e1b661244a08a7d0b0acab59f4fd529/automationDark.svg",
    }) as IrregularSizeImagesColorThemeAware,
} as const;
export const IrregularSizeImages = {
    AutomationNuxToast: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d8367c5eb2e21a96ff35b480e575fe2b5a12196d/automation_nux.gif",
    CelebrationNarwhal: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/15057e64987bec86f53be169d3e4ae5944588607/celebrationCreatures-inProduct-narwhal.png",
    CelebrationPhoenix: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9ba976da5398d6555b3107591021a9ab6353aa61/celebrationCreatures-inProduct-phoenix.png",
    CelebrationUnicorn: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ad644344cc210609268ca0957d7d21dcad9b360c/celebrationCreatures-inProduct-unicorn.png",
    CelebrationYeti: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ba03e6c250899f31fc6ad36e7a467de4faa14492/celebrationCreatures-inProduct-yeti.png",
    CelebrationOtter: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/656434e5faacde2d2b93b9c248d70b0741e79339/celebrationCreatures-inProduct-otter.png",
    Crash: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/8bf440478e9495470f3ebe13c90e7ee00aee165d/crash.svg",
    DevelopersLogoLight: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/83d367fdd950814f02f3a2dfa3e118347bcdaabf/asana-developers-logo.svg",
    DevelopersLogoDark: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/42bd1c2a8d812dd45d3c841374a2c5af4daece75/asana-developers-logo-white.svg",
    NuxProjectBoards: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cbdb658422a5978c8942552a903686f836bf1da4/nux_project_boards.svg",
    NuxProjectCalendar: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ce32c12c0e85bac71b4557a786cc5d981f29def8/nux_project_calendar.svg",
    NuxProjectList: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/8101993eb31d0de88ea18fe53fc8e58a1b8988be/nux_project_list.svg",
    NuxProjectGantt: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d0ab8729afa03d2abc48346965ba9c40ed324a70/nux_project_gantt.svg",
    NuxProjectTimeline: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c42e794d4028b4a6da7bde7356849fe24e66a622/nux_project_timeline.svg",
    ProjectSetupHelperCalendarDueDate: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/122cfa6da45c42c52ff50aa9fdfa4ef0dd7842d1/calendar_change_due_date.svg",
    ProjectSetupHelperTimelineChangeDateRange: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/f998e620fb98e6f0d1dd77b21a26f374abb6f8f1/timeline_change_date_range.svg",
    ProjectSetupHelperTimelineToggleView: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1f838afd2831b540050785b040f74539badfd796/timeline_toggle_view.svg",
    ProjectSetupHelperTimelineTaskDependencies: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/70f132454c8294a6a2a744fd776b666658d0b650/timeline_task_dependencies.svg",
    OauthAppDefaultIcon: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/151c29ad1b929d0f520a9cc550c8014e30d557a1/icon-app-default.png",
    SharedCustomFieldsLibraryEmpty: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7396152e4e07b27d0fd11298fb83f54e8c16ddfc/field_library.svg",
    SimplifiedInboxStartState: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/aa96f2a6d9a51adb05349ff5dd8586db6aee3ee6/inbox-startstate.svg",
    SimplifiedInboxStartStateDark: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1de39b544c251fcc7107ced5c963b1e9af805a7d/inbox-startstate-darkmode.svg",
    LogoGrayscale: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2040a90acce384d60424e9f517babe10cf7f86c8/Asana-Logo-Horizontal-MediumGray.svg",
    WorkflowLight: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/be41cb59d371a006b64d2bfc2e728a2a1f77e130/workflow_illustration.svg",
    WorkflowDark: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/74ad827cbc51ca2f2ab697323450b129c0244e3f/workflow_illustration_dark.svg",
    PortfolioListView: {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2045994e22acc7c5e986662a49e53830e41c2316/LM_Portfolios_Sneak_Peek.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1cb68fead7d171e7a55c6df0b316e094a5661733/DM_Portfolios_Sneak_Peek.png",
    },
    ReportingSneakPeek: {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d9aea3f95e24bbcf7253111f78b5434fd6ec1bf7/LM_Reporting_Sneak_Peek.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cf77096fe4306f69b3a636d9d89e6f1e228ef863/DM_ReportingSneakPeek.png",
    },
    PrivacyFingerprint: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/27e67f215de17b454cd271959bce23f3d547cc28/PrivacyFingerprint.svg",
} as const;
