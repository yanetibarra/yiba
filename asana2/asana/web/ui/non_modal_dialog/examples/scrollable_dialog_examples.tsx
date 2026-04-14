import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ScrollableDialog } from "asana/web/ui/non_modal_dialog/scrollable_dialog";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ScrollableDialog",
    category: "Sol non-modal dialogs",
}, s => s.install(uiServiceSet), t => {
    example("with short content", () => {
        return (<ScrollableDialog ariaLabel="Trains are really unpredictable" onHide={Functions.noop} services={t.services}>
                    Trains are really unpredictable
                </ScrollableDialog>);
    });
    example("with long content", () => {
        return (<ScrollableDialog ariaLabel="Magnetism" onHide={Functions.noop} services={t.services}>
                    <VStack gap="spacing-8">
                        <Paragraph>
                            Magnetism is the class of physical attributes that occur through a
                            magnetic field, which allows objects to attract or repel each other.
                            Because both electric currents and magnetic moments of elementary
                            particles give rise to a magnetic field, magnetism is one of two aspects
                            of electromagnetism.
                        </Paragraph>

                        <Paragraph>
                            The most familiar effects occur in ferromagnetic materials, which are
                            strongly attracted by magnetic fields and can be magnetized to become
                            permanent magnets, producing magnetic fields themselves. Demagnetizing a
                            magnet is also possible. Only a few substances are ferromagnetic; the
                            most common ones are iron, cobalt, nickel, and their alloys.
                        </Paragraph>

                        <Paragraph>
                            All substances exhibit some type of magnetism. Magnetic materials are
                            classified according to their bulk susceptibility.[1] Ferromagnetism is
                            responsible for most of the effects of magnetism encountered in everyday
                            life, but there are actually several types of magnetism. Paramagnetic
                            substances, such as aluminium and oxygen, are weakly attracted to an
                            applied magnetic field; diamagnetic substances, such as copper and
                            carbon, are weakly repelled; while antiferromagnetic materials, such as
                            chromium, have a more complex relationship with a magnetic field.[vague]
                            The force of a magnet on paramagnetic, diamagnetic, and
                            antiferromagnetic materials is usually too weak to be felt and can be
                            detected only by laboratory instruments, so in everyday life, these
                            substances are often described as non-magnetic.
                        </Paragraph>
                    </VStack>
                </ScrollableDialog>);
    });
});
