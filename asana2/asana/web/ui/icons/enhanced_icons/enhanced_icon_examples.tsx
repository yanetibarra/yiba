import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { defineEnhancedIcon, type EnhancedIconColor, type EnhancedIconPathDictionary, type EnhancedIconProps, type EnhancedIconSize, } from "asana/web/ui/icons/enhanced_icons/enhanced_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "EnhancedIcon",
    category: "Sol icons",
    ownership: "Sol",
    status: "Stable",
    a11yStatus: "Accessible",
}, s => s.install(uiServiceSet), t => {
    const enhancedIconColors: EnhancedIconColor[] = [
        "default",
        "purple",
        "blue",
        "green",
        "yellow",
        "orange",
        "disabled",
        "ai",
    ];
    const enhancedIconSizes: EnhancedIconSize[] = ["small", "medium", "large"];
    const APPS_ENHANCED_ICON_PATHS: EnhancedIconPathDictionary = {
        small: {
            weakPaths: [
                "M12.0833 17H8.58325C6.51218 17 4.83325 18.6789 4.83325 20.75V24.25C4.83325 26.3211 6.51218 28 8.58325 28H12.0833C14.1543 28 15.8333 26.3211 15.8333 24.25V20.75C15.8333 18.6789 14.1543 17 12.0833 17Z",
            ],
            strongPaths: [
                "M12.0293 4H8.63628C6.53828 4 4.83228 5.706 4.83228 7.804V11.197C4.83228 13.295 6.53828 15.001 8.63628 15.001H12.0293C14.3763 15.001 15.8333 13.544 15.8333 11.197V7.804C15.8333 5.706 14.1273 4 12.0293 4ZM14.3333 11.196C14.3333 12.247 13.9343 13.5 12.0293 13.5H8.63628C7.36528 13.5 6.33228 12.467 6.33228 11.196V7.803C6.33228 6.532 7.36528 5.499 8.63628 5.499H12.0293C13.3003 5.499 14.3333 6.532 14.3333 7.803V11.196Z",
                "M25.0833 4H21.5833C19.5122 4 17.8333 5.67893 17.8333 7.75V11.25C17.8333 13.3211 19.5122 15 21.5833 15H25.0833C27.1543 15 28.8333 13.3211 28.8333 11.25V7.75C28.8333 5.67893 27.1543 4 25.0833 4Z",
                "M28.0833 21H24.8333V17.75C24.8333 17.197 24.3863 16.75 23.8333 16.75C23.2803 16.75 22.8333 17.197 22.8333 17.75V21H19.5833C19.0303 21 18.5833 21.447 18.5833 22C18.5833 22.553 19.0303 23 19.5833 23H22.8333V26.25C22.8333 26.803 23.2803 27.25 23.8333 27.25C24.3863 27.25 24.8333 26.803 24.8333 26.25V23H28.0833C28.6363 23 29.0833 22.553 29.0833 22C29.0833 21.447 28.6363 21 28.0833 21Z",
            ],
        },
        medium: {
            weakPaths: [
                "M17 26H11C8.23858 26 6 28.2386 6 31V37C6 39.7614 8.23858 42 11 42H17C19.7614 42 22 39.7614 22 37V31C22 28.2386 19.7614 26 17 26Z",
            ],
            strongPaths: [
                "M17 6H11C8.243 6 6 8.243 6 11V17C6 19.757 8.243 22 11 22H17C19.757 22 22 19.757 22 17V11C22 8.243 19.757 6 17 6ZM20 17C20 18.654 18.654 20 17 20H11C9.346 20 8 18.654 8 17V11C8 9.346 9.346 8 11 8H17C18.654 8 20 9.346 20 11V17Z",
                "M37 6H31C28.2386 6 26 8.23858 26 11V17C26 19.7614 28.2386 22 31 22H37C39.7614 22 42 19.7614 42 17V11C42 8.23858 39.7614 6 37 6Z",
                "M41 32.75H35.25V27C35.25 26.31 34.69 25.75 34 25.75C33.31 25.75 32.75 26.31 32.75 27V32.75H27C26.31 32.75 25.75 33.31 25.75 34C25.75 34.69 26.31 35.25 27 35.25H32.75V41C32.75 41.69 33.31 42.25 34 42.25C34.69 42.25 35.25 41.69 35.25 41V35.25H41C41.69 35.25 42.25 34.69 42.25 34C42.25 33.31 41.69 32.75 41 32.75Z",
            ],
        },
        large: {
            weakPaths: [
                "M23 34H15C11.134 34 8 37.134 8 41V49C8 52.866 11.134 56 15 56H23C26.866 56 30 52.866 30 49V41C30 37.134 26.866 34 23 34Z",
            ],
            strongPaths: [
                "M22.685 8.00002H15.316C11.282 8.00002 8.00098 11.281 8.00098 15.315V22.684C8.00098 26.718 11.282 29.999 15.316 29.999H22.572C27.154 29.999 30.001 27.152 30.001 22.57V15.314C30.001 11.28 26.72 7.99902 22.686 7.99902L22.685 8.00002ZM28 22.571C28 24.598 27.295 28 22.571 28H15.315C12.384 28 9.99998 25.615 9.99998 22.685V15.316C9.99998 12.385 12.385 10.001 15.315 10.001H22.684C25.615 10.001 27.999 12.386 27.999 15.316V22.572L28 22.571Z",
                "M49 8H41C37.134 8 34 11.134 34 15V23C34 26.866 37.134 30 41 30H49C52.866 30 56 26.866 56 23V15C56 11.134 52.866 8 49 8Z",
                "M53.5 43H46V35.5C46 34.672 45.328 34 44.5 34C43.672 34 43 34.672 43 35.5V43H35.5C34.672 43 34 43.672 34 44.5C34 45.328 34.672 46 35.5 46H43V53.5C43 54.328 43.672 55 44.5 55C45.328 55 46 54.328 46 53.5V46H53.5C54.328 46 55 45.328 55 44.5C55 43.672 54.328 43 53.5 43Z",
            ],
        },
    };
    const AppsEnhancedIcon: React.FC<EnhancedIconProps> = defineEnhancedIcon(APPS_ENHANCED_ICON_PATHS, "AppsEnhancedIcon");
    enhancedIconSizes.forEach(size => {
        suite(`EnhancedIcon, ${size}`, () => {
            enhancedIconColors.forEach(color => {
                example(`AppsEnhancedIcon, ${color}`, () => {
                    return <AppsEnhancedIcon services={t.services} color={color} size={size}/>;
                });
            });
        });
    });
});
