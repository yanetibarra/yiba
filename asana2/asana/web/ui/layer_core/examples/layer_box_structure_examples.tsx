import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LayerBoxStructure, type LayerBoxStructureProps, } from "asana/web/ui/layer_core/layer_box_structure";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "LayerBoxStructure",
    category: "Sol layers",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<React.PropsWithChildren<LayerBoxStructureProps>>) {
        return <LayerBoxStructure {...props}/>;
    }
    example("basic", () => {
        return render({
            children: "Contents go here",
        });
    });
    example("with content", () => {
        return render({
            className: "LayerBoxStructureExamples-withContent",
            children: (<Typography color="default" size="large">
                        Contents go here
                    </Typography>),
        });
    });
});
