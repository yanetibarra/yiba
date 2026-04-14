import type Releasable from "luna/web/tsutil/releasable";
import type SubscriptionManager from "luna/web/tsutil/subscription_manager";
import type * as React from "react";
export type DrawerKey = string;
export type DrawerStepKey = string;
export type DrawerOpenedListener = (drawerKey: DrawerKey, previousDrawerKey: DrawerKey | null) => void;
export type DrawerClosedListener = (previousDrawerKey: DrawerKey) => void;
export type DrawerRenderFn = () => React.ReactNode;
interface DrawerService {
    registerDrawer(key: DrawerKey, render: () => React.ReactNode): void;
    unregisterDrawer(key: DrawerKey): void;
    registerDrawerAnchor(key: DrawerKey): void;
    unregisterDrawerAnchor(key: DrawerKey): void;
    showDrawer(key: DrawerKey, step?: DrawerStepKey): void;
    showStep(step: DrawerStepKey): void;
    currentStep(): SubscriptionManager<DrawerStepKey | null>;
    closeDrawer(): DrawerKey | null;
    currentlyOpenDrawer(): SubscriptionManager<DrawerKey | null>;
    render(key: DrawerKey): SubscriptionManager<DrawerRenderFn | null>;
    addDrawerOpenedListener(listener: DrawerOpenedListener): Releasable;
    addDrawerClosedListener(listener: DrawerClosedListener): Releasable;
    getApplicationSurfaceIds(): string[] | null;
    showIndependentDrawer(key: DrawerKey): void;
    closeIndependentDrawer(key: DrawerKey): void;
    isIndependentDrawerOpen(key: DrawerKey): SubscriptionManager<boolean>;
}
export type { DrawerService as default };
