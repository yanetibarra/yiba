import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { InaccessibleHoverAnchor, DEFAULT_DELAY_SHOW_MS, } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import { Side, Align } from "asana/web/ui/layer_core/layer_anchor";
import { cx } from "asana/web/ui/util/class_names";
import React from "react";
export type BarSectionConfig = {
    value: number;
    ariaLabel: string;
    hoverContents?: React.ReactNode;
    className?: string;
};
export interface MultiSectionProgressBarProps {
    barSections: BarSectionConfig[];
    markerLocationInPercentage?: number;
    services: UiServiceSet;
}
export const MultiSectionProgressBar: React.FC<MultiSectionProgressBarProps> = ({ barSections, markerLocationInPercentage, services, }) => {
    const filteredBarSections = barSections.filter(section => section.value > 0);
    const totalValue = filteredBarSections.reduce((acc, section) => acc + section.value, 0);
    if (totalValue === 0) {
        return (<div className={cx("MultiSectionProgressBar-emptyState", "MultiSectionProgressBar-borderRadius--leftMostSection", "MultiSectionProgressBar-borderRadius--rightMostSection")}/>);
    }
    return (<div className="MultiSectionProgressBar-wrapper" role="progressbar">
            {filteredBarSections.map((section, index) => {
            const widthPercentage = (section.value / totalValue) * 100;
            return (<InaccessibleHoverAnchor key={`tooltip-${index}`} anchorRef={null} delayShowMs={DEFAULT_DELAY_SHOW_MS} layer={section.hoverContents} align={Align.Middle} side={Side.Above} services={services}>
                        <div className={cx("MultiSectionProgressBar-section", section.className, {
                    "MultiSectionProgressBar-borderRadius--leftMostSection": index === 0,
                    "MultiSectionProgressBar-borderRadius--rightMostSection": index === filteredBarSections.length - 1,
                })} data-testid="multi-section-progress-bar-section" style={{
                    width: `${widthPercentage}%`,
                }} aria-label={section.ariaLabel}/>
                    </InaccessibleHoverAnchor>);
        })}
            {markerLocationInPercentage !== undefined && markerLocationInPercentage !== 0 && (<div className="MultiSectionProgressBar-marker" style={{
                left: `${markerLocationInPercentage}%`,
            }}/>)}
        </div>);
};
MultiSectionProgressBar.displayName = "MultiSectionProgressBar";
