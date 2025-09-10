import React, { useState } from 'react'

export default function MiniProject() {
    const [isLoggedIn, setisLoggedIn] = useState(false)
    return (
        <div>
            {isLoggedIn ? (
                <>
                    <h2>Welcome ,User!</h2>
                    <button onClick={() => setisLoggedIn(false)}>Logout</button>
                </>
            ) : (
                <>
                    <h2>Please Login</h2>
                    <button onClick={() => setisLoggedIn(true)}>Login</button>
                </>

            )};
        </div>
    )
}
