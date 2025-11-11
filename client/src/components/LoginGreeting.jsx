import React from "react";

const LoginGreeting = ({ isLoggedIn, firstName }) => {
  return (
    <div className="text-xl font-bold">
      {isLoggedIn ? (
        <h2>Welcome, {firstName}!</h2>
      ) : (
        <h2>Hello Guest, Please Login!</h2>
      )}
    </div>
  );
};

export default LoginGreeting;
