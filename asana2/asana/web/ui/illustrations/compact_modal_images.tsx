import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { type BaseCompactModalImageProps, BaseCompactModalImage, } from "asana/web/ui/illustrations/internal/base_compact_modal_image";
import { ColorAssetInjector, type ColorAssetInjectorAsset, } from "asana/web/ui/scss/tokens/helpers/color_asset_injector";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface CompactModalImagesProps extends Omit<BaseCompactModalImageProps, "src"> {
    className?: string;
    alt?: string;
}
export type CompactModalImage = React.FC<CompactModalImagesProps>;
export type CompactModalImagesColorThemeAwareProps = CompactModalImagesProps & {
    services: UiServiceSet;
};
export type CompactModalImagesColorThemeAware = React.FC<CompactModalImagesColorThemeAwareProps>;
const defineNonColorThemeAwareIllustration: (name: string, src: string) => CompactModalImage = (name: string, src: string) => {
    const displayName = `${name}CompactModalImage`;
    const CompactModalImage: CompactModalImage = ({ alt, className, ...domProps }) => (<BaseCompactModalImage {...domProps} className={withHighlightSol(className)} alt={alt} src={src} data-testid={displayName}/>);
    CompactModalImage.displayName = displayName;
    return CompactModalImage;
};
const defineColorThemeAwareIllustration: (name: string, asset: ColorAssetInjectorAsset<string>) => CompactModalImagesColorThemeAware = (name: string, asset: ColorAssetInjectorAsset<string>) => {
    const displayName = `${name}CompactModalImagesColorThemeAware`;
    const CompactModalImagesColorThemeAware: CompactModalImagesColorThemeAware = ({ alt, className, services, ...domProps }) => (<ColorAssetInjector asset={asset} render={src => (<BaseCompactModalImage {...domProps} className={withHighlightSol(className)} alt={alt} src={src} data-testid={displayName}/>)} services={services}/>);
    CompactModalImagesColorThemeAware.displayName = displayName;
    return CompactModalImagesColorThemeAware;
};
export const ColorThemeAwareCompactModalImages = {
    DocumentWithTasks: defineColorThemeAwareIllustration("DocumentWithTasks", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/332fbb804c2ddbe2132ff7239db212cb244c7274/document_with_tasks.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3e409896e906a9f95908afd052c1712174dd4902/document_with_tasks_dark.png",
    }) as CompactModalImagesColorThemeAware,
    ProactiveAI: defineColorThemeAwareIllustration("ProactiveAI", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/30bab66e6fce389c48fa46a47a61d1bb6f69a3f5/ProactiveAI-light-v2.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/15034fd5452b0cdb0fa2f116e4266e30e6e9d6dc/ProactiveAI-dark-v2.png",
    }) as CompactModalImagesColorThemeAware,
    MyTasksFirstExperience: defineColorThemeAwareIllustration("MyTasksFirstExperience", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9781f13e3cf724125172ed8a1ca0f54ff3df428d/CompactModalImage-mytaskslight.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/71034ad0bb7801ac13d92fc5d49d700b10784346/CompactModalImage-mytasksdark.png",
    }) as CompactModalImagesColorThemeAware,
    CustomOnboarding: defineColorThemeAwareIllustration("CustomOnboardingThemeAware", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4907ff5c64308cce5b4d269d7327cbda252d8d03/custom_onboarding_light_mode.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/252aa94ce1f8d8a380fbbc5fca5e63e47b9cf278/custom_onboarding_dark_mode.svg",
    }) as CompactModalImagesColorThemeAware,
    GoalsUpsell: defineColorThemeAwareIllustration("GoalsUpsell", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cd4778e1a904ee4ae88428dde8947c915b25ef4a/goals_upsell_lm.png",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1c18e79f05963bc944ca6c5a6de2d827cce02370/goals_upsell_dm.png",
    }) as CompactModalImagesColorThemeAware,
    ProjectTemplatesUpsell: defineColorThemeAwareIllustration("ProjectTemplatesUpsell", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9b63d648aa054cfe9d88e5321bdf071d0c0588ed/ProjectTemplatesUpsellLight.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/bcc681cad08bbcafbad61c3ac0172f851848a7fa/ProjectTemplatesUpsellDark.svg",
    }) as CompactModalImagesColorThemeAware,
    ProjectTemplatesAnnouncement: defineColorThemeAwareIllustration("ProjectTemplatesAnnouncement", {
        defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d95f531c80b4e6aebc14db91894f475cc4615879/ProjectTemplatesAnnouncementLight.svg",
        darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3500b7e8db5d7a71bc400ad208cf2caa5e257f42/ProjectTemplatesAnnouncementDark.svg",
    }) as CompactModalImagesColorThemeAware,
} as const;
export const CompactModalImages = {
    HowToCreateATemplate: defineNonColorThemeAwareIllustration("HowToCreateATemplate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9312d0fbab49c92968546a25f03d9ed6362a0c4d/how_to_create_a_template.png") as CompactModalImage,
    HowToCreateATemplateDark: defineNonColorThemeAwareIllustration("HowToCreateATemplateDark", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/88df17d91325488a233352be16ed7222eea070be/how_to_create_a_template_dark.png") as CompactModalImage,
    ThreeStackedListViewProjects: defineNonColorThemeAwareIllustration("ThreeStackedListViewProjects", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/730cd4869806b858b26cb0f761a47e4a7a48a0f9/three_stacked_list_view_projects.png") as CompactModalImage,
    ThreeStackedListViewProjectsDark: defineNonColorThemeAwareIllustration("ThreeStackedListViewProjects", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7bfcd2dd8d440e726f4f51c83de72e6f237403fa/three_stacked_list_view_projects_dark.png") as CompactModalImage,
    CustomOnboarding: defineNonColorThemeAwareIllustration("CustomOnboarding", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/295f3388aadab573d475601d31c851b7cb05d6d9/occmodal.png") as CompactModalImage,
    CustomBrandingTopbar: defineNonColorThemeAwareIllustration("CustomBrandingTopbar", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/61eb7ebaff3c192388b04758897687322961f38d/custom_branding_topbar_720.png") as CompactModalImage,
    CustomBrandingDarkMode: defineNonColorThemeAwareIllustration("CustomBrandingDarkMode", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7bdfe6a673a345613ef3b91a17b64e52fdb41a86/brandsuitedarkmode.png") as CompactModalImage,
    UserCsvImportUpsell: defineNonColorThemeAwareIllustration("UserCsvImportUpsell", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b1b2973422f3bd0542e352a50ad447f897e9fae9/CSV_Upsell.png") as CompactModalImage,
} as const;
export const SampleCompactModalImage: CompactModalImagesColorThemeAware = defineColorThemeAwareIllustration("Sample", {
    defaultValue: "https://d3ki9tyy5l5ruj.cloudfront.net/design/obj/b164415cacf60b0f098f236a4b1886c0245eebd0/dsys_placeholder_lm.png",
    darkValue: "https://d3ki9tyy5l5ruj.cloudfront.net/design/obj/a079c8dd11b3b9d20b262516c96d476d3affde41/dsys_placeholder_dm.png",
});
