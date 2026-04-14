import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LogBase } from "asana/web/ui/a11y/log_base";
import { HStack } from "asana/web/ui/stack/h_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as React from "react";
const MOCK_MESSAGES = [
    { id: 1, user: "Alice", text: "Hey everyone! How's it going?" },
    { id: 2, user: "Bob", text: "Pretty good! Just finishing up some work." },
    { id: 3, user: "Charlie", text: "Same here. Anyone want to grab lunch later?" },
    { id: 4, user: "Alice", text: "I'm in! Where should we go?" },
    { id: 5, user: "Bob", text: "How about that new place downtown?" },
    { id: 6, user: "Charlie", text: "Sounds great to me!" },
    { id: 7, user: "Alice", text: "Perfect, let's meet at noon." },
    { id: 8, user: "Bob", text: "See you then!" },
];
examplesSuite({
    name: "LogBase",
    category: "Sol live regions",
}, s => s.install(uiServiceSet), t => {
    const ChatLogExample: React.FC = () => {
        const [messages, setMessages] = React.useState(MOCK_MESSAGES.slice(0, 2));
        React.useEffect(() => {
            const interval = t.services.chronometer.interval(() => {
                setMessages(prev => {
                    const nextIndex = prev.length;
                    if (nextIndex >= MOCK_MESSAGES.length) {
                        return MOCK_MESSAGES.slice(0, 2);
                    }
                    return [...prev, MOCK_MESSAGES[nextIndex]];
                });
            }, 2000);
            return () => {
                interval.release();
            };
        }, []);
        return (<LogBase aria-label="Chat messages">
                    {messages.map(msg => (<div key={msg.id}>
                            <strong>{msg.user}:</strong> {msg.text}
                        </div>))}
                </LogBase>);
    };
    example("chat log with periodic updates", () => <ChatLogExample />);
    example("basic with aria-label", () => (<LogBase aria-label="Activity log">
                <div>Entry 1: User logged in</div>
                <div>Entry 2: User viewed dashboard</div>
                <div>Entry 3: User updated profile</div>
            </LogBase>));
    example("with aria-labelledby", () => (<HStack>
                <Heading id="error-log-heading" level="h3">
                    Error Log
                </Heading>
                <LogBase aria-labelledby="error-log-heading">
                    <div>[ERROR] Failed to connect to server</div>
                    <div>[WARN] Retry attempt 1 of 3</div>
                    <div>[INFO] Connection restored</div>
                </LogBase>
            </HStack>));
});
