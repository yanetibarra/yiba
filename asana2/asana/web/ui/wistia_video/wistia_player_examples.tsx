import { WistiaPlayer } from "asana/web/ui/wistia_video/wistia_player";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "WistiaPlayer",
    category: "Sol misc",
}, s => s, t => {
    example("Player with blue player color", () => {
        return (<WistiaPlayer wistiaCode="k3ad3li0en" options={{ videoFoam: { minWidth: 320, maxWidth: 960 }, playerColor: "0000ff" }}/>);
    });
    example("Player stops after 5 seconds", () => {
        return (<WistiaPlayer wistiaCode="ppjf4cve19" options={{ videoFoam: { minWidth: 320, maxWidth: 960 } }} bindEvents={function (player: any) {
                player.bind("secondchange", (seconds: number) => {
                    if (seconds >= 5) {
                        player.pause();
                    }
                });
            }}/>);
    });
    example("Player with 400px width and red player color", () => {
        return (<WistiaPlayer wistiaCode="3p084ivgf8" options={{ videoFoam: { minWidth: 400, maxWidth: 400 }, playerColor: "ff0000" }}/>);
    });
    example("player that plays in popover", () => {
        return <WistiaPlayer wistiaCode="3p084ivgf8" playInPopover/>;
    });
});
