import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import type BrowserHostService from "asana/web/services/browser_host/browser_host_service";
import type DesktopService from "asana/web/services/desktop/desktop_service";
import type DocumentService from "asana/web/services/document_service/document_service";
import type PerfTimingService from "asana/web/services/perf_timing_service";
import type WindowService from "asana/web/services/window/window_service";
import type PerfLogger from "luna/web/metrics/perf_logger";
type UiServiceSet = {
    browserHost: BrowserHostService;
    desktop: DesktopService;
    document: DocumentService;
    window: WindowService;
    perfLogger: PerfLogger;
    perfTiming: PerfTimingService;
} & CoreServiceSet;
export type { UiServiceSet as default };
