/**
 * Ambient module declarations for packages that lack bundled or @types declarations,
 * and for internal modules that are not present in this repo.
 *
 * Mirrors the stub approach used in the asana2 monorepo patches.
 */

// ── npm packages ─────────────────────────────────────────────────────────────

declare module "url-parse" {
    interface QueryStringifier {
        stringify(obj: object): string;
        parse(str: string): Record<string, string>;
    }

    // Instance type — generic T is the type of the `query` field.
    // Named `UrlParse` (same as the exported value) so that
    // `import UrlParse from "url-parse"; let url: UrlParse<string>` resolves correctly.
    interface UrlParse<T = string> {
        auth: string;
        hash: string;
        host: string;
        hostname: string;
        href: string;
        origin: string;
        password: string;
        pathname: string;
        port: string;
        protocol: string;
        query: T;
        search: string;
        slashes: boolean;
        username: string;
        set(part: string, value: string): this;
        toString(): string;
    }

    // Constructor / callable function type
    const UrlParse: {
        <T = string>(address: string, location?: string | object, parser?: boolean): UrlParse<T>;
        new <T = string>(address: string, location?: string | object, parser?: boolean): UrlParse<T>;
        qs: QueryStringifier;
    };

    export = UrlParse;
}

declare module "crypto-js" {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const CryptoJS: any;
    export = CryptoJS;
}

declare module "zustand" {
    export interface StoreApi<T> {
        getState(): T;
        getInitialState(): T;
        setState(
            partial: T | Partial<T> | ((state: T) => T | Partial<T>),
            replace?: boolean,
        ): void;
        subscribe(listener: (state: T, prevState: T) => void): () => void;
    }
}

declare module "react-transition-group" {
    export const Transition: any;
    export const CSSTransition: any;
    export const TransitionGroup: any;
    export const SwitchTransition: any;
}

declare module "react-transition-group/CSSTransition" {
    import { Component } from "react";
    export interface CSSTransitionProps {
        in?: boolean;
        timeout?: number | { enter?: number; exit?: number; appear?: number };
        classNames?: string | {
            appear?: string;
            appearActive?: string;
            appearDone?: string;
            enter?: string;
            enterActive?: string;
            enterDone?: string;
            exit?: string;
            exitActive?: string;
            exitDone?: string;
        };
        unmountOnExit?: boolean;
        mountOnEnter?: boolean;
        appear?: boolean;
        onEnter?: (node: HTMLElement, isAppearing: boolean) => void;
        onEntering?: (node: HTMLElement, isAppearing: boolean) => void;
        onEntered?: (node: HTMLElement, isAppearing: boolean) => void;
        onExit?: (node: HTMLElement) => void;
        onExiting?: (node: HTMLElement) => void;
        onExited?: (node: HTMLElement) => void;
        children?: React.ReactNode | ((state: string) => React.ReactNode);
        [key: string]: any;
    }
    export default class CSSTransition extends Component<CSSTransitionProps> {}
}

// Node built-ins used in some luna utilities (browser-compatible polyfills at runtime).
// Must be declared as named exports (not `export =`) so that `import * as Assert` works.
declare module "assert" {
    function ok(value: unknown, message?: string | Error): asserts value;
    function strictEqual<T>(actual: unknown, expected: T, message?: string | Error): asserts actual is T;
    function notStrictEqual(actual: unknown, expected: unknown, message?: string | Error): void;
    function deepEqual(actual: unknown, expected: unknown, message?: string | Error): void;
    function deepStrictEqual<T>(actual: unknown, expected: T, message?: string | Error): asserts actual is T;
    function fail(message?: string | Error): never;
    function throws(block: () => void, message?: string | Error): void;
    const strict: { ok: typeof ok; strictEqual: typeof strictEqual; deepStrictEqual: typeof deepStrictEqual };
    export { ok, strictEqual, notStrictEqual, deepEqual, deepStrictEqual, fail, throws, strict };
}

declare module "querystring" {
    export type ParsedUrlQueryInput = Record<
        string,
        string | number | boolean | null | undefined | ReadonlyArray<string | number | boolean | null | undefined>
    >;
    export type ParsedUrlQuery = Record<string, string | string[] | undefined>;
    export function stringify(obj: ParsedUrlQueryInput): string;
    export function parse(str: string): ParsedUrlQuery;
}

// ── Testing libraries (not used in production code paths) ────────────────────

declare module "enzyme" {
    // Declared as classes so that `instanceof Enzyme.ShallowWrapper` works and
    // so that `W extends Enzyme.ShallowWrapper` resolves to a concrete type
    // (not `any`), which lets TypeScript type callback params like `anchor: W`.
    export class ShallowWrapper<P = {}, S = {}> {
        find(selector: any): ShallowWrapper<any, any>;
        filterWhere(predicate: (wrapper: ShallowWrapper<any, any>) => boolean): ShallowWrapper<any, any>;
        props(): P;
        children(): ShallowWrapper<unknown, unknown>;
        [key: string]: any;
    }
    export class ReactWrapper<P = {}, S = {}> {
        find(selector: any): ReactWrapper<any, any>;
        filterWhere(predicate: (wrapper: ReactWrapper<any, any>) => boolean): ReactWrapper<any, any>;
        props(): P;
        children(): ReactWrapper<unknown, unknown>;
        [key: string]: any;
    }
    export function shallow(node: any, options?: any): ShallowWrapper;
    export function mount(node: any, options?: any): ReactWrapper;
    export function render(node: any, options?: any): any;
    export function configure(options: any): void;
}

declare module "sinon" {
    export interface SinonSpy {
        callCount: number;
        firstCall: { args: any[] };
        lastCall: { args: any[] };
        calledWith(...args: any[]): boolean;
        calledWithExactly(...args: any[]): boolean;
        calledOnce: boolean;
        reset(): void;
        (...args: any[]): any;
        [key: string]: any;
    }
    export interface SinonStub extends SinonSpy {
        returns(value: any): this;
        throws(value?: any): this;
        callsFake(fn: (...args: any[]) => any): this;
        get(fn: () => any): this;
    }
    export const match: {
        any: any;
        [key: string]: any;
    };
    export interface SinonSandbox {
        spy(obj?: any, method?: string): SinonSpy;
        stub<T = any, M extends keyof T = any>(obj?: T, method?: M): SinonStub;
        stubWithArgs(obj?: any, method?: any, ...args: any[]): SinonStub;
        restore(): void;
        reset(): void;
        [key: string]: any;
    }
    export function spy(obj?: any, method?: string): SinonSpy;
    export function stub(obj?: any, method?: string): SinonStub;
    export function createSandbox(): SinonSandbox;
    const sinon: {
        spy: typeof spy;
        stub: typeof stub;
        createSandbox: typeof createSandbox;
        [key: string]: any;
    };
    export default sinon;
}

// ── Internal modules not present in this repo ────────────────────────────────

declare module "asana/web/logging/specs/base_component/dropdown_spec" {
    export interface DropdownEvents {
        [key: string]: any;
    }
    export namespace SpecId {
        const DropdownEvents: string;
    }
}

declare module "asana/web/logging/specs/local_keyboard_shortcut/local_keyboard_shortcut_spec" {
    export interface LocalKeyboardShortcutEvent {
        [key: string]: any;
    }
    export namespace SpecId {
        const LocalKeyboardShortcutEvent: string;
    }
}

declare module "asana/web/test_mocks/toast_mock" {
    import type { ToastService } from "asana/web/services/toast_service";
    export interface ToastServiceMock extends ToastService {
        showToast: {
            callCount: number;
            firstCall: { args: any[] };
            lastCall: { args: any[] };
            calledWith(...args: any[]): boolean;
            calledWithExactly(...args: any[]): boolean;
            (...args: any[]): any;
        };
        dismissToastWithCustomId: {
            callCount: number;
            firstCall: { args: any[] };
            calledWith(...args: any[]): boolean;
            calledWithExactly(...args: any[]): boolean;
            (...args: any[]): any;
        };
    }
    export function create(): ToastServiceMock;
}

declare module "luna/web/testing/assert" {
    const assert: {
        ok(value: unknown, message?: string): asserts value;
        equal(actual: unknown, expected: unknown, message?: string): void;
        strictEqual(actual: unknown, expected: unknown, message?: string): void;
        deepEqual(actual: unknown, expected: unknown, message?: string): void;
        react: {
            isElementOfType(element: unknown, componentType: unknown): void;
            hasProps(element: unknown, expectedProps: object): void;
        };
    };
    export default assert;
}

declare module "luna/web/testing/examples/with_example_sandbox" {
    export interface ExampleSandboxWrapper {
        [key: string]: any;
    }
    export function withExampleSandbox(component: any): any;
}
