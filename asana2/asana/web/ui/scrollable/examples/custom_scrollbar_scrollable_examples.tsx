import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CustomScrollbarScrollable } from "asana/web/ui/scrollable/custom_scrollbar_scrollable";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
function p(text: string) {
    return <p style={{ margin: "1em 0px" }}>{text}</p>;
}
const loremIpsumParagraphs = [
    p("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean dolor nunc, lobortis vel placerat at, viverra sed felis. Suspendisse faucibus velit sit amet justo varius, at tristique ligula faucibus. Etiam enim est, mattis sit amet gravida sed, interdum ac enim. Aenean egestas sem posuere purus tempus congue. Ut vehicula nibh efficitur placerat lobortis. Pellentesque quis pellentesque arcu. Aliquam vehicula erat sit amet est dictum luctus. Vivamus felis justo, dictum nec nulla et, egestas molestie augue. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Sed eget condimentum elit. Vivamus eget tortor accumsan, aliquet lorem vel, sagittis mauris. Donec nec augue et mauris condimentum fringilla. Sed finibus molestie nunc, sed ultrices lorem mollis vitae. Phasellus in enim rhoncus orci euismod elementum et ut ligula. Phasellus rhoncus urna id lacinia fringilla."),
    p("Donec feugiat convallis sapien et viverra. Fusce sagittis dolor id lectus commodo, ac porta leo mollis. Quisque aliquet, nisi et consectetur venenatis, urna ex ultrices risus, non cursus tortor nunc in magna. Nunc vitae mauris quis nisi vehicula efficitur. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Cras aliquet, ligula nec pretium lacinia, urna ligula placerat quam, vitae sollicitudin leo tortor in eros. Sed at consectetur sem. Aenean sed condimentum mauris."),
    p("Integer justo nibh, eleifend non scelerisque sed, laoreet vitae dolor. Integer vel tellus a urna fringilla consectetur in consequat neque. Proin ultricies ante et erat vestibulum pharetra. Pellentesque vulputate ex id tellus gravida ultrices in eu dui. Quisque molestie suscipit vestibulum. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Donec elementum congue dui non consectetur. Mauris faucibus sapien iaculis convallis cursus. Ut semper, nisl volutpat dignissim eleifend, tellus orci placerat ex, id semper erat nibh ac lectus. Cras tincidunt, erat eget condimentum porttitor, orci elit facilisis orci, a congue odio ipsum sed odio. Sed venenatis lectus ipsum, a lobortis justo convallis eu. Phasellus quis diam eget massa aliquet tristique ut sit amet magna. Mauris dolor quam, auctor a enim accumsan, fringilla consectetur augue. Sed euismod egestas mauris ut molestie. Donec sit amet velit at dolor hendrerit pellentesque sit amet laoreet nibh. Integer rutrum mauris metus, sed commodo libero consectetur at."),
    p("Morbi laoreet arcu ac nibh euismod efficitur. Fusce vehicula pharetra dui, viverra semper tellus sollicitudin sit amet. Fusce varius eleifend justo ut rhoncus. Aenean rhoncus molestie arcu, sed dignissim justo ullamcorper vitae. Sed lacus nisi, aliquam a orci consectetur, gravida convallis erat. Cras auctor semper dapibus. In ornare dui eget metus vehicula, id rutrum augue ultrices. Suspendisse sed iaculis mi. Maecenas ac enim nec diam interdum egestas. Maecenas in arcu consequat, venenatis elit et, eleifend nibh. In et velit at eros molestie suscipit sit amet at massa. Nam lobortis scelerisque interdum. Vivamus luctus justo nulla, at consequat quam tincidunt vel. Praesent elementum sodales sem, nec elementum nulla pharetra id. Vivamus placerat semper orci tristique tincidunt. Aliquam erat volutpat."),
    p("Ut in orci felis. Mauris lacinia lobortis lacus, ac efficitur ligula rutrum vitae. Aenean fermentum luctus dictum. Duis egestas erat lorem, at faucibus lorem vehicula id. Vestibulum diam augue, bibendum eu porta vitae, molestie nec dolor. Quisque eget congue nulla. Pellentesque lacinia risus orci, aliquam auctor ex cursus et. Sed faucibus velit elit, sit amet ornare sem pellentesque mattis. Morbi magna nisi, blandit nec ultricies sodales, venenatis vel lacus. Mauris a mauris vulputate, faucibus eros et, vulputate quam. Integer eget varius lectus, nec ullamcorper erat. Curabitur non congue ante. Mauris mi lacus, luctus et magna in, viverra mattis tortor."),
];
examplesSuite({
    name: "CustomScrollbarScrollable",
    category: "Sol misc",
}, s => s.install(uiServiceSet), t => {
    example("On white background", () => {
        return (<div style={{
                display: "flex",
                width: "240px",
                height: "300px",
            }}>
                    <CustomScrollbarScrollable services={t.services}>
                        {...loremIpsumParagraphs}
                    </CustomScrollbarScrollable>
                </div>);
    });
    example("With sidebar styling", () => {
        return (<div className="Sidebar" style={{
                backgroundColor: "#222b37",
                color: "#9ca6af",
                display: "flex",
                width: "240px",
                height: "300px",
            }}>
                    <CustomScrollbarScrollable services={t.services}>
                        {...loremIpsumParagraphs}
                    </CustomScrollbarScrollable>
                </div>);
    });
});
