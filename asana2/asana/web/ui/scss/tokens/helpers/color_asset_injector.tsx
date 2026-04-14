import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { type ColorTokenInjectorInternalColorTokenDefinition, useComputedColorTokens, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import * as Maybe from "luna/web/tsutil/maybe";
import type * as React from "react";
export type ColorAssetInjectorAsset<S> = ColorTokenInjectorInternalColorTokenDefinition<S>;
export interface ColorAssetInjectorProps<S> {
    asset: NonNullable<ColorAssetInjectorAsset<S>>;
    services: UiServiceSet;
}
export const useColorAsset = <S,>({ asset, services }: ColorAssetInjectorProps<S>): S | null => {
    return useComputedColorTokens({
        tokenDefinitions: Immutable.Map({ asset }),
        services,
    })?.get("asset")!;
};
export interface ColorAssetInjectorRenderProp<S> {
    render: (computedAsset: S) => React.ReactElement | null;
}
export const ColorAssetInjector = <S,>({ asset, render, services, }: ColorAssetInjectorProps<S> & ColorAssetInjectorRenderProp<S>): React.ReactElement | null => {
    const computedAsset = useColorAsset({ asset, services });
    return Maybe.isSome(computedAsset) ? render(computedAsset) : null;
};
(ColorAssetInjector as any).displayName = "ColorAssetInjector";
