import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { ButtonBase } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PageHeaderChipButtonProps {
    a11yHint: string;
    chip: React.ReactNode;
    className?: string;
    isExpanded?: boolean;
    onClick?: React.MouseEventHandler<ButtonElement>;
    services: UiServiceSet;
}
export const PageHeaderChipButton: React.ForwardRefComponent<ButtonElement, PageHeaderChipButtonProps> = pureComponent(React.forwardRef<ButtonElement, PageHeaderChipButtonProps>((props, ref) => {
    return (<ButtonBase className={withHighlightSol(cx("PageHeaderChipButton--breadcrumbsEnabled", { "PageHeaderChipButton--isExpanded": !!props.isExpanded }, "PageHeaderChipButton", props.className), { type: "core" })} onClick={props.onClick} services={props.services} ref={ref}>
                <ScreenReaderOnly>{props.a11yHint}</ScreenReaderOnly>
                {props.chip}
            </ButtonBase>);
}));
PageHeaderChipButton.displayName = "PageHeaderChipButton";
