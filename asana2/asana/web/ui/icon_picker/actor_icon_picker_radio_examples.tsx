import { humanReadableNameForIcon, type PotIconType, validPotIconValues, } from "asana/web/pot_icons/pot_icons";
import { ProjectPersonalizationIcon } from "asana/web/sol/icons/project_personalization/project_personalization_icon";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ActorIconPickerRadio } from "asana/web/ui/icon_picker/actor_icon_picker_radio";
import { HStack } from "asana/web/ui/stack/h_stack";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ActorIconPickerRadio",
    category: "Sol icon pickers",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        const [selectedIcon, setSelectedIcon] = React.useState<PotIconType>("list");
        return (<HStack gap="spacing-4" wrap>
                    {validPotIconValues.map(icon => {
                const humanReadableName = humanReadableNameForIcon(icon, t.services.localization);
                const isSelected = selectedIcon === icon;
                return (<ActorIconPickerRadio key={icon} color="orange" isSelected={isSelected} services={t.services} name="DefaultExample" aria-label={humanReadableName} onChange={() => setSelectedIcon(icon)}>
                                <ProjectPersonalizationIcon iconType={icon} color={isSelected ? "orange" : "icon"} customizationIconDimension="24" services={t.services}/>
                            </ActorIconPickerRadio>);
            })}
                </HStack>);
    });
});
