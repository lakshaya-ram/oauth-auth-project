import React, { useEffect, useState } from "react";
import { auth } from "./firebase"; // ← correct import
import { signOut } from "firebase/auth";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      if (u) setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        window.location.href = "/";
      })
      .catch((error) => console.error(error));
  };

  if (!user) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading...</h2>;

  return (
    <div style={styles.container}>
      <h1 style={{ marginBottom: "20px" }}>Dashboard</h1>
      <img
        src={user.photoURL || "https://via.placeholder.com/100"}
        alt="Profile"
        style={styles.profileImage}
      />
      <h2>{user.displayName || "No Name"}</h2>
      <p><b>Email:</b> {user.email}</p>
      <p><b>UID:</b> {user.uid}</p>
      <p><b>Provider:</b> {user.providerData[0]?.providerId}</p>
      <button style={styles.button} onClick={handleLogout}>Logout</button>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", padding: "40px", fontFamily: "Arial" },
  profileImage: { width: "120px", height: "120px", borderRadius: "50%", marginBottom: "15px" },
  button: { marginTop: "25px", padding: "12px 25px", fontSize: "16px", cursor: "pointer", backgroundColor: "#ff4d4d", color: "white", border: "none", borderRadius: "5px" }
};

export default Dashboard;



