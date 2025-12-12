import React from "react";
import { 
  auth, 
  googleProvider, 
  githubProvider, 
  microsoftProvider, 
  yahooProvider 
} from "./firebase";
import { signInWithPopup, fetchSignInMethodsForEmail, linkWithCredential } from "firebase/auth";

const Login = ({ onLogin }) => {

  const providerNames = {
    "google.com": "Google",
    "github.com": "GitHub",
    "microsoft.com": "Microsoft",
    "yahoo.com": "Yahoo"
  };

  const login = async (provider) => {
    try {
      const result = await signInWithPopup(auth, provider);
      onLogin(result.user);

    } catch (error) {
      if (error.code === "auth/account-exists-with-different-credential") {
        const pendingCred = error.credential;
        const email = error.customData?.email || error.email || pendingCred?.email;

        if (pendingCred && pendingCred.providerId === "google.com") {
          const googleUser = await signInWithPopup(auth, googleProvider);
          await linkWithCredential(googleUser.user, pendingCred);
          alert(`Your Google account has been linked successfully!`);
          onLogin(googleUser.user);

        } else {
          alert(
            `This email is already registered with another provider.\n` +
            `Please log in with the provider you originally used first, then link this account manually.`
          );
        }

      } else {
        alert("Login error: " + error.message);
        console.error(error);
      }
    }
  };

  const btnStyle = {
    display: "block",
    width: "230px",
    margin: "10px auto",
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    cursor: "pointer"
  };

  return (
    <div style={{ textAlign: "center", marginTop: 60 }}>
      <h2>OAuth Login</h2>

      <button style={btnStyle} onClick={() => login(googleProvider)}>Login with Google</button>
      <button style={btnStyle} onClick={() => login(githubProvider)}>Login with GitHub</button>
      <button style={btnStyle} onClick={() => login(microsoftProvider)}>Login with Microsoft</button>
      <button style={btnStyle} onClick={() => login(yahooProvider)}>Login with Yahoo</button>
    </div>
  );
};

export default Login;












