import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { StorytellingIllustration, type StorytellingIllustrationProps, } from "asana/web/ui/illustrations/story_telling/internal/storytelling_illustration";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "StorytellingIllustration",
    category: "Sol illustrations - system",
    ownership: "Sol",
    status: "Stable",
    a11yStatus: "Accessible",
}, s => s.install(uiServiceSet), t => {
    const AIMagicStorytellingIllustration: React.FC<StorytellingIllustrationProps> = props => {
        return (<StorytellingIllustration displayName="AIMagicStorytellingIllustration" {...props}>
                    <path d="M36 173.2H164.7C168 173.2 170.7 175.9 170.7 179.2V188H30V179.2C30 175.9 32.7 173.2 36 173.2Z" fill="#FFEAEC" stroke="#690031"/>
                    <path d="M1 188H199" stroke="#2CFF36"/>
                    <path d="M99.9 164.8C142.4 164.8 176.8 130.4 176.8 87.9C176.8 45.4 142.4 11 99.9 11C57.4 11 23 45.4 23 87.9C23 130.4 57.4 164.8 99.9 164.8Z" fill="white" stroke="#690031"/>
                    <path d="M60.4 32.9C57.4 35.1 54.6 37.5 52 40.1C39.2 52.9 31.4 70.5 31.4 89.9" stroke="#690031"/>
                    <path d="M101.9 19.4C96.4 19.4 91 20 85.9 21.2C81.3 22.3 77 23.8 72.8 25.7" stroke="#690031"/>
                    <path d="M108.4 129.3V129C108.4 125.4 107 122 104.5 119.5C102 117 98.6 115.6 95 115.6H94.7V111H95C98.6 111 102 109.6 104.5 107.1C107 104.6 108.4 101.2 108.4 97.6V97.3H113V97.6C113 101.2 114.4 104.6 116.9 107.1C119.4 109.6 122.8 111 126.4 111H126.7V115.6H126.4C122.8 115.6 119.4 117 116.9 119.5C114.4 122 113 125.4 113 129V129.3H108.4ZM76.3 103.2V102.9C76.3 97.1 74.7 92.7 71.6 89.6C68.5 86.5 64 85 58.3 85H58V79.1H58.3C69.9 79.1 76.3 72.7 76.3 61.1V60.8H82.2V61.1C82.2 72.7 88.6 79.1 100.2 79.1H100.5V85H100.2C88.6 85 82.2 91.4 82.2 103V103.3H76.3V103.2ZM118.9 77V76.7C118.9 73.1 117.5 69.7 115 67.2C112.5 64.7 109.1 63.3 105.5 63.3H105.2V58.7H105.5C109.1 58.7 112.5 57.3 115 54.8C117.5 52.3 118.9 48.9 118.9 45.3V45H123.5V45.3C123.5 48.9 124.9 52.3 127.4 54.8C129.9 57.3 133.3 58.7 136.9 58.7H137.2V63.3H136.9C133.3 63.3 129.9 64.7 127.4 67.2C124.9 69.7 123.5 73.1 123.5 76.7V77H118.9Z" fill="#FF584A" stroke="#690031"/>
                    <path d="M51 158.4H150C153.3 158.4 156 161.1 156 164.4V173.2H45V164.4C45 161.1 47.7 158.4 51 158.4Z" fill="#FFEAEC" stroke="#690031"/>
                </StorytellingIllustration>);
    };
    example(`AIMagicStorytellingIllustration, width: sizing-160`, () => {
        return <AIMagicStorytellingIllustration width="sizing-160" services={t.services}/>;
    });
    example(`AIMagicStorytellingIllustration, width: sizing-200`, () => {
        return <AIMagicStorytellingIllustration width="sizing-200" services={t.services}/>;
    });
});
