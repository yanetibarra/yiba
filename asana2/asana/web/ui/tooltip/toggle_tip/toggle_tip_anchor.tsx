import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useDisclosureState } from "asana/web/ui/disclosure/disclosure_state";
import { FocusableContext } from "asana/web/ui/focusable_context/focusable_context";
import { PollingLayerAnchor } from "asana/web/ui/layer_core/polling_layer_anchor";
import { Align, Side } from "asana/web/ui/layer_core/position/constants";
import { TooltipAnchorContext } from "asana/web/ui/tooltip/tooltip_anchor_context/tooltip_anchor_context";
import { KeyCode } from "asana/web/util/event_helpers/index";
import React from "react";
export { Align, Side };
export interface ToggleTipAnchorProps {
    children: React.ReactElement<{}>;
    layer: React.ReactElement<{}>;
    onHide?: () => void;
    onShow?: () => void;
    services: UiServiceSet;
    side?: Side;
    align?: Align;
}
export const ToggleTipAnchor: React.FC<ToggleTipAnchorProps> = ({ children, layer, onHide, onShow, services, side, align, }) => {
    const anchorRef = React.useRef<HTMLElement>(null);
    const disclosureState = useDisclosureState();
    const domProps: React.HTMLAttributes<HTMLElement> = React.useMemo(() => ({
        onClick: () => {
            disclosureState.show();
            onShow?.();
        },
        onBlur: () => {
            disclosureState.hide();
            onHide?.();
        },
        onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
            if (event.keyCode === KeyCode.Escape) {
                event.preventDefault();
                disclosureState.hide();
                onHide?.();
            }
        },
    }), [disclosureState, onHide, onShow]);
    return (<>
            <PollingLayerAnchor isVisible={disclosureState.open} anchorRef={anchorRef} layerContents={layer} layerSide={side ?? Side.Above} layerAlign={align ?? Align.Middle} services={services}>
                <TooltipAnchorContext>
                    <FocusableContext providerComponentName="ToggleTipAnchor" domProps={domProps} focusableRef={anchorRef} services={services}>
                        {children}
                    </FocusableContext>
                </TooltipAnchorContext>
            </PollingLayerAnchor>
        </>);
};
ToggleTipAnchor.displayName = "ToggleTipAnchor";
