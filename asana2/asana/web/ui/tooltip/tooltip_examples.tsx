import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as LayerPositionContext from "asana/web/ui/layer_core/context/layer_position_context";
import { Side, Align } from "asana/web/ui/layer_core/layer_anchor";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import * as TooltipTesting from "asana/web/ui/tooltip/tooltip_testing";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "Tooltip",
    category: "Sol tooltips",
}, s => s.install(uiServiceSet), t => {
    TooltipTesting.aligns.forEach(layerAlign => {
        example(`side = Above, align = ${Align[layerAlign]}`, () => {
            return React.createElement(LayerPositionContext.LayerPositionContext.Provider, { value: { layerAlign, layerSide: LayerPositionContext.Side.Above } }, <Tooltip services={t.services}>Tooltip message</Tooltip>);
        });
    });
    TooltipTesting.sides.forEach(layerSide => {
        example(`short message, side = ${Side[layerSide]}, align = Middle`, () => {
            return React.createElement(LayerPositionContext.LayerPositionContext.Provider, { value: { layerAlign: Align.Middle, layerSide } }, <Tooltip services={t.services}>Tooltip message</Tooltip>);
        });
    });
});
