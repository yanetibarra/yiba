import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { StaticCard } from "asana/web/ui/card/static_card";
import { DeprecatedEmptyState } from "asana/web/ui/empty_state/deprecated_empty_state";
import { ChevronDownIcon } from "asana/web/ui/icons/chevron_down_icon";
import { PencilIcon } from "asana/web/ui/icons/pencil_icon";
import { TemplateIcon } from "asana/web/ui/icons/template_icon";
import { TrashIcon } from "asana/web/ui/icons/trash_icon";
import { DeprecatedColorThemeAwareSpotIllustrations } from "asana/web/ui/illustrations/deprecated_spot_illustrations";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { DangerMenuItem } from "asana/web/ui/menus/menu_item/danger_menu_item";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { PremiumIconMenuItem } from "asana/web/ui/menus/menu_item/premium_icon_menu_item";
import { MenuAnchor } from "asana/web/ui/menus/util/menu_anchor";
import { MenuHeader } from "asana/web/ui/menus/util/menu_header";
import { DesignTokenThemeOverrideRegion } from "asana/web/ui/scss/tokens/theme_override_region/design_token_theme_override_region";
import { cx } from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({ name: "DesignTokenThemeOverrideRegion", category: "Sol design tokens" }, s => s.install(uiServiceSet), t => {
    const DesignTokenThemeOverrideRegionExamples: React.FC<{
        className?: string;
    }> = ({ className, }) => {
        return (<StaticCard className={cx("DesignTokenThemeOverrideRegionExamples", className)}>
                    <DeprecatedEmptyState heading="Sample" size="medium" illustrationElement={<DeprecatedColorThemeAwareSpotIllustrations.ShapesUmbrella services={t.services}/>} buttons={[
                <MenuAnchor key="menu" renderButton={buttonProps => (<PrimaryButton {...buttonProps} services={t.services} icon={<ChevronDownIcon />}>
                                        Check menu
                                    </PrimaryButton>)} renderMenu={menuProps => (<Menu onHide={menuProps.onHide} services={t.services}>
                                        <MenuHeader id="menuHeaderId" label="Style should match example" services={t.services}/>
                                        <MenuItem leftIcon={<PencilIcon />} services={t.services} parentFileName="design_token_theme_override_region_examples.tsx">
                                            Edit project details
                                        </MenuItem>
                                        <DangerMenuItem leftIcon={<TrashIcon />} services={t.services} parentFileName="design_token_theme_override_region_examples.tsx">
                                            Delete project
                                        </DangerMenuItem>
                                        <PremiumIconMenuItem leftIcon={<TemplateIcon />} services={t.services} parentFileName="design_token_theme_override_region_examples.tsx">
                                            Premium thing
                                        </PremiumIconMenuItem>
                                    </Menu>)} services={t.services}/>,
            ]} services={t.services}/>
                </StaticCard>);
    };
    example("always light", () => {
        return (<DesignTokenThemeOverrideRegion darkModeSetting="light" services={t.services}>
                    <DesignTokenThemeOverrideRegionExamples />
                </DesignTokenThemeOverrideRegion>);
    });
    example("always dark", () => {
        return (<DesignTokenThemeOverrideRegion darkModeSetting="dark" services={t.services}>
                    <DesignTokenThemeOverrideRegionExamples />
                </DesignTokenThemeOverrideRegion>);
    });
    example("always eggplant", () => {
        return (<DesignTokenThemeOverrideRegion darkModeSetting="dark" flags={["maroon"]} services={t.services}>
                    <DesignTokenThemeOverrideRegionExamples />
                </DesignTokenThemeOverrideRegion>);
    });
    example("sunlight flag", () => {
        return (<DesignTokenThemeOverrideRegion darkModeSetting="light" flags={["sunlight"]} services={t.services}>
                    <DesignTokenThemeOverrideRegionExamples />
                </DesignTokenThemeOverrideRegion>);
    });
});
