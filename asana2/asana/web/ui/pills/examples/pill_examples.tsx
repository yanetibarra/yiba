import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { type PillProps, Pill } from "asana/web/ui/pills/pill";
import type { PillPresentationProps } from "asana/web/ui/pills/presentation/pill_presentation";
import { ContainerDisplay } from "luna/web/testing/examples/example_component_registry";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "Pill",
    category: "Sol pills",
    containerDisplay: ContainerDisplay.FlexRow,
}, s => s.install(uiServiceSet), t => {
    function render(props: Omit<React.PropsWithChildren<PillProps>, "services">, services: UiServiceSet) {
        return <Pill {...props} services={services}/>;
    }
    example("default", () => {
        return render({
            color: ColorHelpers.colorStyles.None,
            children: "A normal pill",
        }, t.services);
    });
    const sizes: PillPresentationProps["size"][] = ["small", "medium"];
    sizes.forEach(size => {
        example(`Size: ${size}`, () => {
            return render({
                color: ColorHelpers.colorStyles.None,
                children: "A normal pill",
                size,
            }, t.services);
        });
    });
    Object.values(ColorHelpers.colorStyles).forEach(color => {
        example(`Customization colors: ${color}`, () => {
            return render({
                color,
                children: <span key={color}>{`${color} pill`}</span>,
            }, t.services);
        });
    });
});
