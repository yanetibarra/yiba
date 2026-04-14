import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { DeprecatedIllustrationSize } from "asana/web/ui/illustrations/interfaces/illustration_sizes";
import { DeprecatedIllustration, type DeprecatedIllustrationProps, } from "asana/web/ui/illustrations/internal/deprecated_illustration";
import { ColorAssetInjector, type ColorAssetInjectorAsset, } from "asana/web/ui/scss/tokens/helpers/color_asset_injector";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface DeprecatedSceneIllustrationsProps extends Omit<DeprecatedIllustrationProps, "src" | "kind"> {
    className?: string;
    size?: DeprecatedIllustrationSize;
    alt?: string;
    "data-testid"?: string;
}
export type DeprecatedSceneIllustration = React.FC<DeprecatedSceneIllustrationsProps>;
export type DeprecatedSceneIllustrationsColorThemeAwareProps = DeprecatedSceneIllustrationsProps & {
    services: UiServiceSet;
};
export type DeprecatedSceneIllustrationsColorThemeAware = React.FC<DeprecatedSceneIllustrationsColorThemeAwareProps>;
const defineNonColorThemeAwareIllustration: (name: string, src: string) => DeprecatedSceneIllustration = (name: string, src: string) => {
    const displayName = `${name}DeprecatedSceneIllustration`;
    const DeprecatedSceneIllustration: DeprecatedSceneIllustration = ({ alt, className, size, "data-testid": dataTestId, ...domProps }) => (<DeprecatedIllustration {...domProps} className={withHighlightSol(className)} size={size} alt={alt} kind="scene" src={src} data-testid={dataTestId || displayName}/>);
    DeprecatedSceneIllustration.displayName = displayName;
    return DeprecatedSceneIllustration;
};
const defineColorThemeAwareIllustration: (name: string, asset: ColorAssetInjectorAsset<string>) => DeprecatedSceneIllustrationsColorThemeAware = (name: string, asset: ColorAssetInjectorAsset<string>) => {
    const displayName = `${name}DeprecatedSceneIllustrationsColorThemeAware`;
    const DeprecatedSceneIllustrationsColorThemeAware: DeprecatedSceneIllustrationsColorThemeAware = ({ alt, className, services, size, "data-testid": dataTestId }) => (<ColorAssetInjector asset={asset} render={src => (<DeprecatedIllustration className={withHighlightSol(className)} size={size} alt={alt} kind="scene" src={src} data-testid={dataTestId || displayName}/>)} services={services}/>);
    DeprecatedSceneIllustrationsColorThemeAware.displayName = displayName;
    return DeprecatedSceneIllustrationsColorThemeAware;
};
export const DeprecatedColorThemeAwareSceneIllustrations = {
    BundlesCustomizeEmptyState: defineColorThemeAwareIllustration("BundlesCustomizeEmptyState", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d3cf007c66873766032ad4ab552cfa726283961f/bundles_empty_customize_light.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2201cad0b888121ca3538c61324d39ba13dff856/bundles_empty_customize_dark.png",
    }) as DeprecatedSceneIllustrationsColorThemeAware,
    CustomFieldsListView: defineColorThemeAwareIllustration("CustomFieldListView", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4ab15e0b9c81a6c9f19e8510fe971e5896daca98/custom_fields_list_view_light.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/af23818f16423dec9361e32696c3789b571a6b1b/custom_fields_list_view_dark.svg",
    }) as DeprecatedSceneIllustrationsColorThemeAware,
    CustomizeMenuApps: defineColorThemeAwareIllustration("CustomizeMenuApps", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/52e7ff86ec9aa38e4af5a96c3f81b2e9a9251280/apps_illustration_light.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2f14ca2d949e03883e642199d98cabe56ff2aa33/apps_illustration_dark.png",
    }) as DeprecatedSceneIllustrationsColorThemeAware,
    CustomizeMenuTaskTemplates: defineColorThemeAwareIllustration("CustomizeMenuTaskTemplates", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7ec45d57d70d9486ce2e43d600b96aa1f68525a6/task_templates_illustration_light.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5c809bf37ba08556cbb2726025b095408520e72f/task_templates_illustration_dark.png",
    }) as DeprecatedSceneIllustrationsColorThemeAware,
    LockedDoor: defineColorThemeAwareIllustration("LockedDoor", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1e4685759c2b6c9b896ee2afe88f20a9c09fa449/LockedDoor.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b0401262f4042a786aec5cc7f55b3866d5ed3a90/locked_door.svg",
    }) as DeprecatedSceneIllustrationsColorThemeAware,
    Problem: defineColorThemeAwareIllustration("Problem", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/def0bc3840da1227fbea74c17f47ae558653ca30/Problem.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e363801aded5eb6958dbf355f7867c8bf1632b94/ProblemDark.svg",
    }) as DeprecatedSceneIllustrationsColorThemeAware,
} as const;
export const DeprecatedSceneIllustrations = {
    AsanaZoomLogoComputerPlants: defineNonColorThemeAwareIllustration("AsanaZoomLogoComputerPlants", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b8578a10c1329b8793c6a907e2c7980cc823cc1d/asana-zoom-logo-computer-plants.svg") as DeprecatedSceneIllustration,
    AsanaLogoComputerPlants: defineNonColorThemeAwareIllustration("AsanaLogoComputerPlants", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d1328893368b3c7aedcb3306dd8b30cf2c31c347/Asana-logo-computer-plants.svg") as DeprecatedSceneIllustration,
    ComputerWarningWithPeople: defineNonColorThemeAwareIllustration("ComputerWarningWithPeople", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5e1b8deb1d293fed1b10a14ae41b335d611002f0/computer_warning_with_people.svg") as DeprecatedSceneIllustration,
    LookingUnderCouch: defineNonColorThemeAwareIllustration("LookingUnderCouch", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9f8d5b2a42a727d4d17bd24ce168923cdde0015a/looking_under_couch.svg") as DeprecatedSceneIllustration,
    NotesOnABoard: defineNonColorThemeAwareIllustration("NotesOnABoard", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6802082f1242231a89b15074b03fd57c8e685653/notes_on_a_board.svg") as DeprecatedSceneIllustration,
    PeopleCelebrating: defineNonColorThemeAwareIllustration("PeopleCelebrating", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/99be55921651dcc82a69e3502803bfb19f95217f/people_celebrating.svg") as DeprecatedSceneIllustration,
    TelephoneOperatorWithTask: defineNonColorThemeAwareIllustration("TelephoneOperatorWithTask", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/146bd4357d08a9577a667f7cf8d7d9f12f83b2f3/telephone-operator-with-task.svg") as DeprecatedSceneIllustration,
    TwoPeopleConfetti: defineNonColorThemeAwareIllustration("TwoPeopleConfetti", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b7e539ee94e9f26d146a6b7bc7bbb1d848e80964/TwoPeopleConfetti.svg") as DeprecatedSceneIllustration,
    UnmatchedShapes: defineNonColorThemeAwareIllustration("UnmatchedShapes", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b6d0557fe8bc3c777673aafa6eaad8c56fd36b65/No-Search-Results_Final@2x.png") as DeprecatedSceneIllustration,
} as const;
export const DeprecatedSampleSceneIllustration: DeprecatedSceneIllustration = defineNonColorThemeAwareIllustration("Sample", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1e095023d51775d6aacbd2d3563e5c2f39fe1fca/scene_placeholder.svg");
