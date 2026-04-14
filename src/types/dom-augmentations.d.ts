/**
 * Augments DOM lib types with browser features not yet in @types.
 */

interface FocusOptions {
    // Newer browsers support this to force :focus-visible styling
    focusVisible?: boolean;
}
