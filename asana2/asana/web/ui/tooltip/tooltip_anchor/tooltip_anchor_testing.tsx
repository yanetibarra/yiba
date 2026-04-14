import type { TooltipAnchorProps } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import * as TooltipAnchorModule from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import React from "react";
import type * as Sinon from "sinon";
namespace TooltipAnchorTesting {
    export const installTooltipAnchorFake = (sandbox: Sinon.SinonSandbox): void => {
        const tooltipAnchorProps = (props: TooltipAnchorProps) => {
            return (<div>
                    {props.children}
                    {props.layer}
                </div>);
        };
        sandbox.stub<any, any>(TooltipAnchorModule, "TooltipAnchor").get(() => tooltipAnchorProps);
    };
}
export { TooltipAnchorTesting };
