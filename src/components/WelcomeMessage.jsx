import { useState } from "react";

function WelcomeMessage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
    return (
      <>
        <h1>Welcome back 👋</h1>
        <button onClick={() => setIsLoggedIn(false)}>Logout</button>
      </>
    );
  }

  return (
    <>
      <h1>Please login</h1>
      <button onClick={() => setIsLoggedIn(true)}>Login</button>
    </>
  );
}

export default WelcomeMessage;
