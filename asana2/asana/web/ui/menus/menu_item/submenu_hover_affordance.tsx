import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { BodyLayerRenderer } from "asana/web/ui/layer_core/internal/body_layer_renderer";
import React from "react";
type Coord = {
    x: number;
    y: number;
};
export interface SubmenuHoverAffordanceProps {
    isSubmenuExpanded: boolean;
    submenuRef: React.RefObject<HTMLDivElement>;
    services: UiServiceSet;
}
export const SubmenuHoverAffordance: React.FC<SubmenuHoverAffordanceProps> = ({ isSubmenuExpanded, submenuRef, services, }) => {
    const mousePositionRef: React.MutableRefObject<Coord | null> = React.useRef(null);
    const [mouseTriangleCorner, setMouseTriangleCorner] = React.useState<Coord | null>(null);
    const [mousePositionOnTriangle, setMousePositionOnTriangle] = React.useState<Coord | null>(null);
    React.useEffect(() => {
        const releasable = services.window.addEventListener("mousemove", event => {
            mousePositionRef.current = { x: event.clientX, y: event.clientY };
        });
        return () => {
            releasable.release();
        };
    }, [services]);
    React.useEffect(() => {
        if (isSubmenuExpanded) {
            if (mousePositionOnTriangle) {
                setMouseTriangleCorner(mousePositionOnTriangle);
            }
            else if (mousePositionRef.current) {
                setMouseTriangleCorner(mousePositionRef.current);
            }
            const releasable = services.chronometer.timeout(() => {
                setMouseTriangleCorner(null);
            }, 2000);
            return () => {
                releasable.release();
            };
        }
        else {
            return () => {
                setMousePositionOnTriangle(null);
            };
        }
    }, [isSubmenuExpanded, mousePositionOnTriangle, services]);
    if (!isSubmenuExpanded || !mouseTriangleCorner || !submenuRef.current) {
        return null;
    }
    const { top: subMenuTop, left: subMenuLeft, right: subMenuRight, } = submenuRef.current.getBoundingClientRect();
    const subMenuBottom = subMenuTop + submenuRef.current.offsetHeight;
    if (mouseTriangleCorner.x > subMenuLeft && mouseTriangleCorner.x < subMenuRight) {
        return null;
    }
    const menuLeftOrRight = subMenuLeft > mouseTriangleCorner.x ? subMenuLeft : subMenuRight;
    const hoverTrianglePoints = `${mouseTriangleCorner.x},${mouseTriangleCorner.y} ${menuLeftOrRight},${subMenuTop} ${menuLeftOrRight},${subMenuBottom}`;
    return (<BodyLayerRenderer layer={<svg className="SubmenuHoverAffordance-triangleSvg">
                    <polygon className="SubmenuHoverAffordance-trianglePolygon" points={hoverTrianglePoints} onMouseMove={event => {
                setMousePositionOnTriangle({
                    x: event.clientX,
                    y: event.clientY,
                });
            }}/>
                </svg>} services={services}/>);
};
SubmenuHoverAffordance.displayName = "SubmenuHoverAffordance";
