/**
 * Augments @types/react with additions from the asana2 monorepo patch:
 * patches/@types__react@18.2.0.patch
 */

import "react";

declare module "react" {
    interface FunctionComponent<P = {}> {
        featureName?: string;
        semanticName?: string;
        getLoggingFields?: (props: P, state?: unknown) => unknown;
    }

    interface ClassAttributes<T> {
        featureName?: string;
        semanticName?: string;
    }

    interface Attributes {
        featureName?: string;
        semanticName?: string;
    }

    // Added by the monorepo patch — forwardRef returns this instead of ForwardRefExoticComponent
    type ForwardRefComponent<T, P> = ForwardRefExoticComponent<PropsWithoutRef<P> & RefAttributes<T>>;
}
