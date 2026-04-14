import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ThemeableIconButton } from "asana/web/ui/buttons/presentation/themeable_icon_button";
import { MoreIcon } from "asana/web/ui/icons/more_icon";
import { StarIcon } from "asana/web/ui/icons/star_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ThemeableIconButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    suite("With Regular Icons", () => {
        example("Regular", () => (<ThemeableIconButton className="ThemeableIconButtonExamples-vanillaIconTheme" aria-label="Subtask icon, Regular" services={t.services} aria-expanded={false} isDisabled={false} icon={<StarIcon />}/>));
        [false, true].forEach(isDisabled => {
            [false, true].forEach(isExpanded => {
                if (!isExpanded && !isDisabled) {
                    return;
                }
                const expandedLabel = isExpanded ? "Expanded " : "";
                const disabledLabel = isDisabled ? "Disabled" : "";
                const description = isExpanded || isDisabled ? `${expandedLabel}${disabledLabel}` : " ";
                example(description, () => (<ThemeableIconButton className="ThemeableIconButtonExamples-vanillaIconTheme" aria-label={`Subtask icon, ${isExpanded ? "Expanded" : "Disabled"}`} services={t.services} aria-expanded={isExpanded} isDisabled={isDisabled} icon={<StarIcon />}/>));
            });
        });
        example("MoreIcon with background, border toggled on hover", () => {
            const icon = <MoreIcon />;
            return (<ThemeableIconButton className="ThemeableIconButtonExamples-moreButton" aria-label="Subtask icon, Regular" services={t.services} aria-expanded={false} isDisabled={false} icon={icon}/>);
        });
    });
});
