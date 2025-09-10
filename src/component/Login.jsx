import React from 'react'

export default function Login() {
    const isLoggedIn = false;
  return (
    <div>
        {isLoggedIn ? <h2>Welcome User</h2> : <h2>Login</h2>}
    </div>
  )
}

// if(isLoggedIn){
// <h2>Welcome User</h2>
// }else{
// <h2>Login</h2>
// }