export {}
/// <reference path="../.astro/types.d.ts" />
/// <reference path="./types/svg.d.ts" />
/// <reference types="astro/client" />

declare global {
    interface Window {
        fontSize: () => number
    }
}
