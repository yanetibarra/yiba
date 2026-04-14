import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export interface ScreenReaderDescriptionProps {
    description?: string;
    render: (descriptionId?: string) => React.ReactNode;
    services: UiServiceSet;
}
export const ScreenReaderDescription: React.FC<ScreenReaderDescriptionProps> = ({ description, render, }) => {
    const descriptionId = UniqueId.useUniqueId();
    if (!description) {
        return <>{render()}</>;
    }
    return (<>
            <span className="ScreenReaderDescription-hiddenText" id={descriptionId}>
                {description}
            </span>
            {render(descriptionId)}
        </>);
};
ScreenReaderDescription.displayName = "ScreenReaderDescription";
