import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { IconButtonThemeablePresentation } from "asana/web/ui/buttons/presentation/icon_button_themeable_presentation";
import { MoreIcon } from "asana/web/ui/icons/more_icon";
import { SubtaskIcon } from "asana/web/ui/icons/subtask_icon";
import { SubtaskMiniIcon } from "asana/web/ui/icons/subtask_mini_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "IconButtonThemeablePresentation",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    suite("With Mini Icons", () => {
        example("Regular", () => (<IconButtonThemeablePresentation className="IconButtonThemeablePresentationExamples-vanillaIconTheme" aria-label="Subtask icon, Regular" aria-expanded={false} isExpanded={false} isDisabled={false} icon={<SubtaskMiniIcon />} services={t.services}/>));
        [false, true].forEach(isDisabled => {
            [false, true].forEach(isExpanded => {
                if (!isExpanded && !isDisabled) {
                    return;
                }
                const expandedLabel = isExpanded ? "Expanded " : "";
                const disabledLabel = isDisabled ? "Disabled" : "";
                const description = isExpanded || isDisabled ? `${expandedLabel}${disabledLabel}` : " ";
                example(description, () => (<IconButtonThemeablePresentation className="IconButtonThemeablePresentationExamples-vanillaIconTheme" aria-label={`Subtask icon, ${isExpanded ? "Expanded" : "Disabled"}`} isExpanded={isExpanded} aria-expanded={isExpanded} isDisabled={isDisabled} icon={<SubtaskMiniIcon />} services={t.services}/>));
            });
        });
    });
    suite("With Regular Icons", () => {
        example("Regular", () => (<IconButtonThemeablePresentation className="IconButtonThemeablePresentationExamples-vanillaIconTheme" aria-label="Subtask icon, Regular" isExpanded={false} aria-expanded={false} isDisabled={false} icon={<SubtaskIcon />} services={t.services}/>));
        [false, true].forEach(isDisabled => {
            [false, true].forEach(isExpanded => {
                if (!isExpanded && !isDisabled) {
                    return;
                }
                const expandedLabel = isExpanded ? "Expanded " : "";
                const disabledLabel = isDisabled ? "Disabled" : "";
                const description = isExpanded || isDisabled ? `${expandedLabel}${disabledLabel}` : " ";
                example(description, () => (<IconButtonThemeablePresentation className="IconButtonThemeablePresentationExamples-vanillaIconTheme" aria-label={`Subtask icon, ${isExpanded ? "Expanded" : "Disabled"}`} aria-expanded={isExpanded} isExpanded={isExpanded} isDisabled={isDisabled} icon={<SubtaskIcon />} services={t.services}/>));
            });
        });
        example("MoreIcon with background, border toggled on hover", () => {
            const icon = <MoreIcon />;
            return (<IconButtonThemeablePresentation className="IconButtonThemeablePresentationExamples-moreButton" aria-label="Subtask icon, Regular" aria-expanded={false} isExpanded={false} isDisabled={false} icon={icon} services={t.services}/>);
        });
    });
    suite("Sizes", () => {
        (["small", "medium", "large", "xlarge"] as const).forEach(size => {
            example(`${size}`, () => {
                return (<IconButtonThemeablePresentation className="IconButtonThemeablePresentationExamples-vanillaIconTheme" aria-label="Subtask icon, Regular" icon={<SubtaskIcon />} size={size} services={t.services}/>);
            });
        });
    });
});
