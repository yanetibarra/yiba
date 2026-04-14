import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as Immutable from "immutable";
import React from "react";
export interface BodyClassNameSideEffectOptions {
    services: UiServiceSet;
    bodyClassNames: Record<string, boolean>;
}
export interface BodyClassNameSideEffectProps extends BodyClassNameSideEffectOptions {
}
export const useBodyClassNameSideEffect = (options: BodyClassNameSideEffectOptions): void => {
    const { bodyClassNames, services } = options;
    const classNamesToAdd = Immutable.Set(Object.keys(bodyClassNames).filter(key => bodyClassNames[key]));
    React.useEffect(() => {
        classNamesToAdd.forEach(className => {
            services.document.body()?.classList.add(className);
        });
        return () => {
            classNamesToAdd.forEach(className => {
                services.document.body()?.classList.remove(className);
            });
        };
    }, [classNamesToAdd, services.document]);
};
export const BodyClassNameSideEffect: React.FC<BodyClassNameSideEffectProps> = ({ bodyClassNames, services, }) => {
    useBodyClassNameSideEffect({ bodyClassNames, services });
    return null;
};
BodyClassNameSideEffect.displayName = "BodyClassNameSideEffect";
