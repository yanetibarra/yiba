import { humanReadableNameForIcon, PotIcons, validPotIconValues, type PotIconType, } from "asana/web/pot_icons/pot_icons";
import { ProjectPersonalizationIcon } from "asana/web/sol/icons/project_personalization/project_personalization_icon";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ActorIconPickerRadio } from "asana/web/ui/icon_picker/actor_icon_picker_radio";
import { IconPicker, type IconPickerProps } from "asana/web/ui/icon_picker/icon_picker";
import { IconPickerRadio } from "asana/web/ui/icon_picker/icon_picker_radio";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "IconPicker",
    category: "Sol icon pickers",
}, s => s.install(uiServiceSet), t => {
    const ExampleComponent = (overrideProps?: Partial<IconPickerProps>) => {
        const [selectedIcon, setSelectedIcon] = React.useState<PotIconType>(PotIcons.List);
        const radioName = useUniqueId();
        return (<IconPicker subjectName="Timeline Project" services={t.services} {...overrideProps}>
                    {validPotIconValues.map(icon => {
                const humanReadableName = humanReadableNameForIcon(icon, t.services.localization);
                const isSelected = icon === selectedIcon;
                return (<IconPickerRadio key={icon} name={radioName} color="orange" isSelected={isSelected} aria-label={humanReadableName} services={t.services} onChange={() => setSelectedIcon(icon)}>
                                <ProjectPersonalizationIcon iconType={icon} color={isSelected ? "orange" : "icon"} customizationIconDimension="24" services={t.services}/>
                            </IconPickerRadio>);
            })}
                </IconPicker>);
    };
    example("default", () => {
        return <ExampleComponent />;
    });
    example("with visible header", () => {
        return <ExampleComponent shouldShowHeader/>;
    });
    example("with different icon cells", () => {
        const [selectedIcon, setSelectedIcon] = React.useState<PotIconType>(PotIcons.List);
        const radioName = useUniqueId();
        return (<IconPicker subjectName="Timeline Project" services={t.services}>
                    {validPotIconValues.map(icon => {
                const humanReadableName = humanReadableNameForIcon(icon, t.services.localization);
                const isSelected = icon === selectedIcon;
                return (<ActorIconPickerRadio key={icon} name={radioName} color="orange" isSelected={isSelected} aria-label={humanReadableName} services={t.services} onChange={() => setSelectedIcon(icon)}>
                                <ProjectPersonalizationIcon iconType={icon} color={isSelected ? "orange" : "icon"} customizationIconDimension="24" services={t.services}/>
                            </ActorIconPickerRadio>);
            })}
                </IconPicker>);
    });
});
