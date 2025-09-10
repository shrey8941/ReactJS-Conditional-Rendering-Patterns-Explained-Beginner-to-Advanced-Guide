import React, { useState } from 'react'

function Message({ hasNewMessage }) {
    return (
        <div>
            <h2>Inbox</h2>
            {hasNewMessage && <p>You have a new message</p>}
        </div>
    );
}

export default function Notification() {
    const [newMessage, setNewMessage] = useState(false);

    return (
        <div>
            <Message hasNewMessage={newMessage} />
            <button onClick={() => setNewMessage(!newMessage)}>
                Toggle Message
            </button>
        </div>
    );
}
