import React, { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";

const Auth = () => {
  const [user, setUser] = useState(null);

  if (!user) return <Login onLogin={setUser} />;

  return <Dashboard user={user} />;
};

export default Auth;



