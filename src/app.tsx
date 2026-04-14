import cx from "asana/web/ui/util/class_names";
import { useState, useEffect } from "react";
import "./app.scss";
import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import * as ErrorNotificationMock from "asana/web/test_mocks/error_notification_mock/error_notification_mock";
import {
    uiServiceSet,
    type UiServiceSetMock,
} from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { WindowServiceImpl } from "asana/web/services_impl/window_service_impl";
import { PageHeader } from "asana/web/ui/page_headers/container/page_header";
import { PageHeaderNonEditableTitle } from "asana/web/ui/page_headers/title/page_header_non_editable_title";
import { EmptyState } from "asana/web/ui/empty_state/empty_state";
import { EmptyCanvasStorytellingIllustration } from "asana/web/ui/illustrations/story_telling/assets/empty_canvas_storytelling_illustration/empty_canvas_storytelling_illustration";
import { DesignTokenThemeSelectors } from "asana/web/ui/scss/tokens/design_token_theme_selectors";

export type NavTheme = "lightGray" | "lightDark" | "dark";

const services: UiServiceSetMock = {
    ...uiServiceSet({}).services,
    errorNotification: ErrorNotificationMock.create(),
    window: WindowServiceImpl.createFromGlobals(ErrorNotificationMock.create()),
};

export default function App() {
    const [navTheme, setNavTheme] = useState<NavTheme>(() => {
        const stored = localStorage.getItem("navTheme");
        return (stored === "lightGray" || stored === "lightDark" || stored === "dark") ? stored : "dark";
    });
    const [sidebarExpanded, setSidebarExpanded] = useState(() => {
        return localStorage.getItem("sidebarExpanded") !== "false";
    });
    const [activeNavItem, setActiveNavItem] = useState("Home");

    return (
        <div className="App">
            <DesignTokenThemeSelectors
                colorFriendlyModeSetting="none"
                darkModeSetting={navTheme === "dark" ? "dark" : "light"}
                services={services}
                flags={{
                    grayNav: navTheme === "lightGray",
                }}
            />
            <Topbar
                services={services}
                navTheme={navTheme}
                onSetNavTheme={(theme) => { setNavTheme(theme); localStorage.setItem("navTheme", theme); }}
                onToggleSidebar={() => setSidebarExpanded(v => { const next = !v; localStorage.setItem("sidebarExpanded", String(next)); return next; })}
            />
            <div className="App-body">
                <Sidebar services={services} isExpanded={sidebarExpanded} navTheme={navTheme} activeNavItem={activeNavItem} onNavItemChange={setActiveNavItem} />
                <main className="App-main">
                    <PageHeader
                        title={<PageHeaderNonEditableTitle services={services} title={activeNavItem} />}
                        services={services}
                    />
                    <div className="App-emptyState">
                        <EmptyState
                            services={services}
                            StorytellingIllustrationComponent={EmptyCanvasStorytellingIllustration}
                            heading="Your content goes here"
                            subHeading="Your content should replace this empty state."
                        />
                    </div>
                </main>
            </div>
        </div>
    );
}
