import { type InaccessibleHoverAnchorProps, InaccessibleHoverAnchor, } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import * as HoverAnchorModule from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import type { ExampleSandboxWrapper } from "luna/web/testing/examples/with_example_sandbox";
import React from "react";
import * as Sinon from "sinon";
namespace InaccessibleHoverAnchorTesting {
    export const installHoverAnchorFake = (sandbox: Sinon.SinonSandbox): void => {
        const hoverAnchorFake = (props: InaccessibleHoverAnchorProps) => {
            return (<div>
                    {props.children}
                    {props.layer}
                </div>);
        };
        sandbox
            .stub<any, any>(HoverAnchorModule, "InaccessibleHoverAnchor")
            .get(() => hoverAnchorFake);
    };
    export function makeHoverAnchorsAlwaysVisible(sandbox: ExampleSandboxWrapper): Sinon.SinonStub {
        const hoverAnchorFake = (props: InaccessibleHoverAnchorProps) => {
            return <InaccessibleHoverAnchor {...props} overrideIsVisible/>;
        };
        return sandbox
            .stubWithArgs(HoverAnchorModule, "InaccessibleHoverAnchor", Sinon.match.any)
            .get(() => hoverAnchorFake);
    }
}
export { InaccessibleHoverAnchorTesting };
