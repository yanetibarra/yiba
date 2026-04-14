const MIN_BOTTOM_THRESHOLD = 100;
const MAX_BOTTOM_THRESHOLD = 5000;
export const maybeTriggerOnScrollToBottom: (attr: {
    distanceToBottom: number;
    distanceViewed: number;
    onScrollToBottom?: () => any;
}) => void = ({ distanceToBottom, distanceViewed, onScrollToBottom }) => {
    const SHOULD_TRIGGER_ON_SCROLL_TO_BOTTOM = distanceToBottom <=
        Math.min(Math.max(MIN_BOTTOM_THRESHOLD, distanceViewed / 4), MAX_BOTTOM_THRESHOLD);
    if (SHOULD_TRIGGER_ON_SCROLL_TO_BOTTOM) {
        if (onScrollToBottom) {
            onScrollToBottom();
        }
    }
};
