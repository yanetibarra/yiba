import type { LunaUiEventWithLocation } from "asana/web/services/logging/logging_service";
import type * as PromiseState from "luna/web/tsutil/promise_state";
export type LoadDynamicImportParams<T> = RequiredLoadDynamicImportParams<T> & {
    onCompletion?: (result: PromiseState.Settled<T>) => void;
};
export type RequiredLoadDynamicImportParams<T> = {
    chunkName: string;
    logEvent: LunaUiEventWithLocation;
    dynamicImport: () => Promise<T>;
};
export type PartialLoadDynamicImportParams<T> = {
    logEvent: LunaUiEventWithLocation;
    dynamicImport: () => Promise<T>;
};
interface DynamicImportsService {
    loadDynamicImport: <T>(params: LoadDynamicImportParams<T>) => void;
    getMaybeCachedDynamicImport: <T>(chunkName: string, partialLoadDynamicImportParams?: PartialLoadDynamicImportParams<T>) => PromiseState.Any<T> | null;
    onDynamicImportsCompleted: () => Promise<void>;
}
export type { DynamicImportsService as default };
